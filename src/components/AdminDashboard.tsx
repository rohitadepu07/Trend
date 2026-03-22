import React, { useState, useEffect } from "react";
import { X, Plus, Package, ShoppingBag, TrendingUp, Edit3, Trash2, CheckCircle, Truck, Clock } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { api } from "../services/api";
import { Product } from "../constants";

interface AdminDashboardProps {
  user: any;
  onClose: () => void;
}

export const AdminDashboard = ({ user, onClose }: AdminDashboardProps) => {
  const [activeTab, setActiveTab] = useState<"inventory" | "orders">("inventory");
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [isEditingProduct, setIsEditingProduct] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    description: "",
    category: "T-Shirts",
    stock: "",
    colors: "[]",
    sizes: "[]",
    imageURL: ""
  });
  const [editForm, setEditForm] = useState({
    name: "",
    price: "",
    description: "",
    category: "",
    stock: "",
    imageURL: ""
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const [p, o] = await Promise.all([api.getProducts(), api.getOrders()]);
    setProducts(p as any);
    setOrders(o);
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const productData = {
      ...newProduct,
      price: parseFloat(newProduct.price),
      stock: parseInt(newProduct.stock),
      colors: JSON.parse(newProduct.colors),
      sizes: JSON.parse(newProduct.sizes)
    };

    await api.createProduct(productData);
    setIsAddingProduct(false);
    setNewProduct({
      name: "",
      price: "",
      description: "",
      category: "T-Shirts",
      stock: "",
      colors: "[]",
      sizes: "[]",
      imageURL: ""
    });
    fetchData();
  };

  const handleEditClick = (product: Product) => {
    setEditingProduct(product);
    setEditForm({
      name: product.name,
      price: product.price.toString(),
      description: product.description,
      category: product.category,
      stock: product.stock.toString(),
      imageURL: product.imageURL
    });
    setIsEditingProduct(true);
  };

  const handleUpdateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    const updatedData = {
      ...editForm,
      price: parseFloat(editForm.price),
      stock: parseInt(editForm.stock),
    };

    await api.updateProduct(editingProduct.id, updatedData);
    setIsEditingProduct(false);
    setEditingProduct(null);
    fetchData();
  };

  const handleDeleteProduct = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      await api.deleteProduct(id);
      fetchData();
    }
  };

  const handleUpdateOrderStatus = async (id: string, status: string) => {
    await api.updateOrderStatus(id, status);
    fetchData();
  };

  return (
    <div className="fixed inset-0 z-40 pt-24 bg-bg overflow-y-auto pb-12">
      <div className="max-w-7xl mx-auto p-6 space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h1 className="text-3xl font-black uppercase tracking-tight italic">Merchant Dashboard</h1>
            <p className="text-xs text-ink/40 font-bold uppercase tracking-widest">Manage your inventory and orders</p>
          </div>
          <button onClick={onClose} className="w-12 h-12 bg-bg tactile-raised rounded-full flex items-center justify-center text-ink hover:text-primary transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-bg p-6 rounded-[2rem] tactile-raised flex items-center gap-6">
            <div className="w-14 h-14 bg-bg tactile-pressed rounded-2xl flex items-center justify-center text-primary">
              <Package size={28} />
            </div>
            <div>
              <p className="text-xs font-black uppercase tracking-widest text-ink/40">Total Products</p>
              <p className="text-2xl font-black">{products.length}</p>
            </div>
          </div>
          <div className="bg-bg p-6 rounded-[2rem] tactile-raised flex items-center gap-6">
            <div className="w-14 h-14 bg-bg tactile-pressed rounded-2xl flex items-center justify-center text-secondary">
              <ShoppingBag size={28} />
            </div>
            <div>
              <p className="text-xs font-black uppercase tracking-widest text-ink/40">Total Orders</p>
              <p className="text-2xl font-black">{orders.length}</p>
            </div>
          </div>
          <div className="bg-bg p-6 rounded-[2rem] tactile-raised flex items-center gap-6">
            <div className="w-14 h-14 bg-bg tactile-pressed rounded-2xl flex items-center justify-center text-green-500">
              <TrendingUp size={28} />
            </div>
            <div>
              <p className="text-xs font-black uppercase tracking-widest text-ink/40">Total Revenue</p>
              <p className="text-2xl font-black">₹{orders.reduce((acc, o) => acc + o.total, 0)}</p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-4">
          <button 
            onClick={() => setActiveTab("inventory")}
            className={`px-8 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === "inventory" ? 'bg-primary text-white tactile-pressed' : 'bg-bg text-ink tactile-raised'}`}
          >
            Inventory
          </button>
          <button 
            onClick={() => setActiveTab("orders")}
            className={`px-8 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === "orders" ? 'bg-primary text-white tactile-pressed' : 'bg-bg text-ink tactile-raised'}`}
          >
            Orders
          </button>
        </div>

        {/* Inventory View */}
        {activeTab === "inventory" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-black uppercase tracking-tight">Product List</h2>
              <button 
                onClick={() => setIsAddingProduct(true)}
                className="bg-bg text-primary px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest tactile-raised active:tactile-pressed transition-all flex items-center gap-2"
              >
                <Plus size={16} /> Add Product
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {products.map(product => (
                <div key={product.id} className="bg-bg p-4 rounded-3xl tactile-raised flex items-center gap-6">
                  <div className="w-20 h-20 bg-bg tactile-pressed p-1 rounded-2xl overflow-hidden">
                    <img src={product.imageURL} className="w-full h-full object-cover rounded-xl" referrerPolicy="no-referrer" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-black uppercase tracking-tighter text-ink">{product.name}</h3>
                    <p className="text-[10px] text-ink/40 font-bold uppercase">{product.category}</p>
                  </div>
                  <div className="text-right space-y-1">
                    <p className="text-sm font-black text-ink">₹{product.price * 80}</p>
                    <p className={`text-[10px] font-black uppercase ${product.stock < 5 ? 'text-red-500' : 'text-green-600'}`}>
                      Stock: {product.stock}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => handleEditClick(product)}
                      className="w-10 h-10 bg-bg tactile-raised rounded-xl flex items-center justify-center text-ink/40 hover:text-primary transition-colors"
                    >
                      <Edit3 size={16} />
                    </button>
                    <button 
                      onClick={() => handleDeleteProduct(product.id)}
                      className="w-10 h-10 bg-bg tactile-raised rounded-xl flex items-center justify-center text-ink/40 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Orders View */}
        {activeTab === "orders" && (
          <div className="space-y-6">
            <h2 className="text-xl font-black uppercase tracking-tight">Recent Orders</h2>
            <div className="grid grid-cols-1 gap-6">
              {orders.map(order => (
                <div key={order.id} className="bg-bg p-6 rounded-[2.5rem] tactile-raised space-y-6">
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <p className="text-[10px] font-black uppercase tracking-widest text-ink/40">Order ID</p>
                      <p className="text-sm font-black text-ink">{order.id}</p>
                    </div>
                    <div className="text-right space-y-1">
                      <p className="text-[10px] font-black uppercase tracking-widest text-ink/40">Status</p>
                      <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                        order.status === 'Delivered' ? 'bg-green-100 text-green-700' : 
                        order.status === 'Shipped' ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {order.status}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {order.items.map((item: any) => (
                      <div key={item.id} className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-bg tactile-pressed p-1 rounded-xl overflow-hidden">
                          <img src={item.imageURL} className="w-full h-full object-cover rounded-lg" referrerPolicy="no-referrer" />
                        </div>
                        <div className="flex-1">
                          <p className="text-xs font-black uppercase tracking-tighter text-ink">{item.name}</p>
                          <p className="text-[10px] text-ink/40 font-bold uppercase">Qty: {item.quantity}</p>
                        </div>
                        <p className="text-xs font-black text-ink">₹{item.price * item.quantity * 80}</p>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-ink/10">
                    <div className="flex gap-2">
                      <button 
                        onClick={() => handleUpdateOrderStatus(order.id, "Shipped")}
                        className="bg-bg text-blue-600 px-4 py-2 rounded-xl text-[10px] font-black uppercase tactile-raised active:tactile-pressed transition-all flex items-center gap-2"
                      >
                        <Truck size={14} /> Mark Shipped
                      </button>
                      <button 
                        onClick={() => handleUpdateOrderStatus(order.id, "Delivered")}
                        className="bg-bg text-green-600 px-4 py-2 rounded-xl text-[10px] font-black uppercase tactile-raised active:tactile-pressed transition-all flex items-center gap-2"
                      >
                        <CheckCircle size={14} /> Mark Delivered
                      </button>
                    </div>
                    <p className="text-lg font-black text-ink">Total: ₹{order.total}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Add Product Modal */}
      <AnimatePresence>
        {isAddingProduct && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAddingProduct(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-2xl bg-bg p-8 rounded-[3rem] tactile-raised overflow-y-auto max-h-[90vh]"
            >
              <h2 className="text-2xl font-black uppercase tracking-tight italic mb-8">Add New Product</h2>
              <form onSubmit={handleAddProduct} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-ink/40 ml-4">Product Name</label>
                    <input 
                      type="text" 
                      value={newProduct.name}
                      onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                      className="w-full bg-bg text-ink py-3 px-6 rounded-2xl tactile-pressed focus:outline-none text-sm"
                      placeholder="e.g. Heavyweight Tee"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-ink/40 ml-4">Price ($)</label>
                    <input 
                      type="number" 
                      value={newProduct.price}
                      onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
                      className="w-full bg-bg text-ink py-3 px-6 rounded-2xl tactile-pressed focus:outline-none text-sm"
                      placeholder="45"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-ink/40 ml-4">Stock Quantity</label>
                    <input 
                      type="number" 
                      value={newProduct.stock}
                      onChange={(e) => setNewProduct({...newProduct, stock: e.target.value})}
                      className="w-full bg-bg text-ink py-3 px-6 rounded-2xl tactile-pressed focus:outline-none text-sm"
                      placeholder="10"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-ink/40 ml-4">Category</label>
                    <select 
                      value={newProduct.category}
                      onChange={(e) => setNewProduct({...newProduct, category: e.target.value})}
                      className="w-full bg-bg text-ink py-3 px-6 rounded-2xl tactile-pressed focus:outline-none text-sm"
                    >
                      <option>T-Shirts</option>
                      <option>Shirts</option>
                      <option>Hoodies</option>
                      <option>Jackets</option>
                      <option>Pants</option>
                      <option>Shorts</option>
                      <option>Accessories</option>
                      <option>Footwear</option>
                      <option>Sweaters</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-ink/40 ml-4">Description</label>
                    <textarea 
                      value={newProduct.description}
                      onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                      className="w-full bg-bg text-ink py-3 px-6 rounded-2xl tactile-pressed focus:outline-none text-sm h-32"
                      placeholder="Product details..."
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-ink/40 ml-4">Product Image URL</label>
                    <input 
                      type="text" 
                      value={newProduct.imageURL}
                      onChange={(e) => setNewProduct({...newProduct, imageURL: e.target.value})}
                      className="w-full bg-bg text-ink py-3 px-6 rounded-2xl tactile-pressed focus:outline-none text-sm"
                      placeholder="https://images.unsplash.com/..."
                      required
                    />
                  </div>
                </div>
                <div className="md:col-span-2 pt-4">
                  <button 
                    type="submit"
                    className="w-full bg-primary text-white py-4 rounded-2xl font-black uppercase tracking-widest text-sm tactile-raised active:tactile-pressed transition-all"
                  >
                    Create Product
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      {/* Edit Product Modal */}
      <AnimatePresence>
        {isEditingProduct && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsEditingProduct(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-2xl bg-bg p-8 rounded-[3rem] tactile-raised overflow-y-auto max-h-[90vh]"
            >
              <h2 className="text-2xl font-black uppercase tracking-tight italic mb-8">Edit Product</h2>
              <form onSubmit={handleUpdateProduct} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-ink/40 ml-4">Product Name</label>
                    <input 
                      type="text" 
                      value={editForm.name}
                      onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                      className="w-full bg-bg text-ink py-3 px-6 rounded-2xl tactile-pressed focus:outline-none text-sm"
                      placeholder="e.g. Heavyweight Tee"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-ink/40 ml-4">Price ($)</label>
                    <input 
                      type="number" 
                      value={editForm.price}
                      onChange={(e) => setEditForm({...editForm, price: e.target.value})}
                      className="w-full bg-bg text-ink py-3 px-6 rounded-2xl tactile-pressed focus:outline-none text-sm"
                      placeholder="45"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-ink/40 ml-4">Stock Quantity</label>
                    <input 
                      type="number" 
                      value={editForm.stock}
                      onChange={(e) => setEditForm({...editForm, stock: e.target.value})}
                      className="w-full bg-bg text-ink py-3 px-6 rounded-2xl tactile-pressed focus:outline-none text-sm"
                      placeholder="10"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-ink/40 ml-4">Category</label>
                    <select 
                      value={editForm.category}
                      onChange={(e) => setEditForm({...editForm, category: e.target.value})}
                      className="w-full bg-bg text-ink py-3 px-6 rounded-2xl tactile-pressed focus:outline-none text-sm"
                    >
                      <option>T-Shirts</option>
                      <option>Shirts</option>
                      <option>Hoodies</option>
                      <option>Jackets</option>
                      <option>Pants</option>
                      <option>Shorts</option>
                      <option>Accessories</option>
                      <option>Footwear</option>
                      <option>Sweaters</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-ink/40 ml-4">Product Image URL</label>
                    <input 
                      type="text" 
                      value={editForm.imageURL}
                      onChange={(e) => setEditForm({...editForm, imageURL: e.target.value})}
                      className="w-full bg-bg text-ink py-3 px-6 rounded-2xl tactile-pressed focus:outline-none text-sm"
                      placeholder="https://images.unsplash.com/..."
                      required
                    />
                  </div>
                </div>
                <div className="md:col-span-2 pt-4">
                  <button 
                    type="submit"
                    className="w-full bg-primary text-white py-4 rounded-2xl font-black uppercase tracking-widest text-sm tactile-raised active:tactile-pressed transition-all"
                  >
                    Update Product
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
