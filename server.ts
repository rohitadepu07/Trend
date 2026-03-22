import express, { Request, Response, NextFunction } from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import fs from "fs";
import multer from "multer";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import cors from "cors";

// Extend Request interface
interface AuthRequest extends Request {
  user?: any;
}

const JWT_SECRET = process.env.JWT_SECRET || "trendplus-secret-key";
const PORT = 3000;

// Data paths
const DATA_DIR = path.join(process.cwd(), "data");
const PRODUCTS_FILE = path.join(DATA_DIR, "products.json");
const USERS_FILE = path.join(DATA_DIR, "users.json");
const ORDERS_FILE = path.join(DATA_DIR, "orders.json");
const UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");

// Ensure directories exist
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR);
if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR, { recursive: true });

// Helper to read/write JSON
const readJSON = (file: string) => {
  if (!fs.existsSync(file)) return [];
  return JSON.parse(fs.readFileSync(file, "utf8"));
};

const writeJSON = (file: string, data: any) => {
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
};

// Multer config
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOADS_DIR),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`),
});
const upload = multer({ storage });

async function startServer() {
  const app = express();
  app.use(express.json());
  app.use(cors());

  // Auth Middleware
  const authenticate = (req: AuthRequest, res: Response, next: NextFunction) => {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ error: "Unauthorized" });
    try {
      req.user = jwt.verify(token, JWT_SECRET);
      next();
    } catch (err) {
      res.status(401).json({ error: "Invalid token" });
    }
  };

  const isAdmin = (req: AuthRequest, res: Response, next: NextFunction) => {
    if (req.user?.role !== "admin") return res.status(403).json({ error: "Forbidden" });
    next();
  };

  // --- API Routes ---

  // Auth
  app.post("/api/auth/register", async (req, res) => {
    const { email, password, name, role = "customer" } = req.body;
    const users = readJSON(USERS_FILE);
    if (users.find((u: any) => u.email === email)) return res.status(400).json({ error: "User exists" });
    
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = { id: Date.now().toString(), email, password: hashedPassword, name, role };
    users.push(newUser);
    writeJSON(USERS_FILE, users);
    
    const token = jwt.sign({ id: newUser.id, email, role }, JWT_SECRET);
    res.json({ token, user: { id: newUser.id, email, name, role } });
  });

  app.post("/api/auth/login", async (req, res) => {
    const { email, password } = req.body;
    const users = readJSON(USERS_FILE);
    const user = users.find((u: any) => u.email === email);
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ error: "Invalid credentials" });
    }
    const token = jwt.sign({ id: user.id, email, role: user.role }, JWT_SECRET);
    res.json({ token, user: { id: user.id, email, name: user.name, role: user.role } });
  });

  // Products
  app.get("/api/products", (req: Request, res: Response) => {
    res.json(readJSON(PRODUCTS_FILE));
  });

  app.post("/api/products", authenticate, isAdmin, upload.single("image"), (req: AuthRequest, res: Response) => {
    const products = readJSON(PRODUCTS_FILE);
    const newProduct = {
      ...req.body,
      id: Date.now().toString(),
      price: parseFloat(req.body.price),
      stock: parseInt(req.body.stock),
      colors: JSON.parse(req.body.colors || "[]"),
      sizes: JSON.parse(req.body.sizes || "[]"),
      reviews: [],
      imageURL: req.file ? `/uploads/${req.file.filename}` : req.body.imageURL,
    };
    products.push(newProduct);
    writeJSON(PRODUCTS_FILE, products);
    res.json(newProduct);
  });

  app.put("/api/products/:id", authenticate, isAdmin, (req: AuthRequest, res: Response) => {
    const products = readJSON(PRODUCTS_FILE);
    const index = products.findIndex((p: any) => p.id === req.params.id);
    if (index === -1) return res.status(404).json({ error: "Not found" });
    
    products[index] = { ...products[index], ...req.body };
    writeJSON(PRODUCTS_FILE, products);
    res.json(products[index]);
  });

  app.delete("/api/products/:id", authenticate, isAdmin, (req: AuthRequest, res: Response) => {
    const products = readJSON(PRODUCTS_FILE);
    const filtered = products.filter((p: any) => p.id !== req.params.id);
    writeJSON(PRODUCTS_FILE, filtered);
    res.json({ success: true });
  });

  // User Profile
  app.put("/api/user/profile", authenticate, async (req: AuthRequest, res: Response) => {
    const { name, password, deliveryLocation } = req.body;
    const users = readJSON(USERS_FILE);
    const index = users.findIndex((u: any) => u.id === req.user.id);
    if (index === -1) return res.status(404).json({ error: "User not found" });

    if (name) users[index].name = name;
    if (deliveryLocation) users[index].deliveryLocation = deliveryLocation;
    if (password) {
      users[index].password = await bcrypt.hash(password, 10);
    }

    writeJSON(USERS_FILE, users);
    const { password: _, ...userWithoutPassword } = users[index];
    res.json(userWithoutPassword);
  });

  app.post("/api/user/profile/photo", authenticate, upload.single("photo"), (req: AuthRequest, res: Response) => {
    const users = readJSON(USERS_FILE);
    const index = users.findIndex((u: any) => u.id === req.user.id);
    if (index === -1) return res.status(404).json({ error: "User not found" });

    if (req.file) {
      users[index].photoURL = `/uploads/${req.file.filename}`;
      writeJSON(USERS_FILE, users);
      res.json({ photoURL: users[index].photoURL });
    } else {
      res.status(400).json({ error: "No photo uploaded" });
    }
  });

  // Orders
  app.post("/api/orders", authenticate, (req: AuthRequest, res: Response) => {
    const orders = readJSON(ORDERS_FILE);
    const products = readJSON(PRODUCTS_FILE);
    const { items, total } = req.body;

    // Update stock
    items.forEach((item: any) => {
      const p = products.find((prod: any) => prod.id === item.id);
      if (p) p.stock = Math.max(0, p.stock - item.quantity);
    });
    writeJSON(PRODUCTS_FILE, products);

    const newOrder = {
      id: `ORD-${Date.now()}`,
      userId: req.user.id,
      items,
      total,
      status: "Processing",
      date: new Date().toISOString(),
    };
    orders.push(newOrder);
    writeJSON(ORDERS_FILE, orders);
    res.json(newOrder);
  });

  app.get("/api/orders", authenticate, (req: AuthRequest, res: Response) => {
    const orders = readJSON(ORDERS_FILE);
    if (req.user.role === "admin") return res.json(orders);
    res.json(orders.filter((o: any) => o.userId === req.user.id));
  });

  app.patch("/api/orders/:id", authenticate, isAdmin, (req: AuthRequest, res: Response) => {
    const orders = readJSON(ORDERS_FILE);
    const index = orders.findIndex((o: any) => o.id === req.params.id);
    if (index === -1) return res.status(404).json({ error: "Not found" });
    orders[index].status = req.body.status;
    writeJSON(ORDERS_FILE, orders);
    res.json(orders[index]);
  });

  // Vite middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
