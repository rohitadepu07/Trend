import { PRODUCTS } from '../constants';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const getLocalData = (key: string, defaultValue: any) => {
  const data = localStorage.getItem(key);
  if (!data) {
    localStorage.setItem(key, JSON.stringify(defaultValue));
    return defaultValue;
  }
  return JSON.parse(data);
};

const setLocalData = (key: string, data: any) => {
  localStorage.setItem(key, JSON.stringify(data));
};

export const api = {
  // Products
  getProducts: async () => {
    await delay(300);
    const version = localStorage.getItem('db_version');
    if (version !== 'v23-product-names') {
      localStorage.setItem('db_version', 'v23-product-names');
      setLocalData('mock_products', PRODUCTS);
      return PRODUCTS;
    }
    return getLocalData('mock_products', PRODUCTS);
  },

  addProduct: async (productData: any) => {
    await delay(300);
    const products = getLocalData('mock_products', PRODUCTS);
    const newProduct = { ...productData, id: 'prod-' + Date.now(), createdAt: new Date().toISOString() };
    setLocalData('mock_products', [...products, newProduct]);
    return newProduct;
  },

  createProduct: async (productData: any) => {
    return api.addProduct(productData);
  },

  updateProduct: async (id: string, data: any) => {
    await delay(300);
    let products = getLocalData('mock_products', PRODUCTS);
    products = products.map((p: any) => p.id === id ? { ...p, ...data } : p);
    setLocalData('mock_products', products);
    return { id, ...data };
  },

  deleteProduct: async (id: string) => {
    await delay(300);
    let products = getLocalData('mock_products', PRODUCTS);
    products = products.filter((p: any) => p.id !== id);
    setLocalData('mock_products', products);
    return { id };
  },

  // Orders
  createOrder: async (orderData: any) => {
    await delay(300);
    const orders = getLocalData('mock_orders', []);
    const newOrder = {
      ...orderData,
      id: 'ord-' + Date.now().toString().slice(-6),
      status: "Processing",
      createdAt: new Date().toISOString()
    };
    setLocalData('mock_orders', [newOrder, ...orders]);
    return newOrder;
  },

  getOrders: async () => {
    await delay(300);
    return getLocalData('mock_orders', []);
  },

  getUserOrders: async (userId: string) => {
    await delay(300);
    const orders = getLocalData('mock_orders', []);
    return orders.filter((o: any) => o.userId === userId);
  },

  updateOrder: async (id: string, status: string) => {
    await delay(300);
    let orders = getLocalData('mock_orders', []);
    orders = orders.map((o: any) => o.id === id ? { ...o, status } : o);
    setLocalData('mock_orders', orders);
    return { id, status };
  },

  updateOrderStatus: async (id: string, status: string) => {
    return api.updateOrder(id, status);
  },

  // User Profile
  getUserProfile: async (userId: string) => {
    await delay(300);
    const users = getLocalData('mock_users', []);
    return users.find((u: any) => u.uid === userId) || null;
  },

  updateProfile: async (userId: string, data: any) => {
    await delay(300);
    let users = getLocalData('mock_users', []);
    users = users.map((u: any) => u.uid === userId ? { ...u, ...data } : u);
    setLocalData('mock_users', users);
    return data;
  },

  updateUserProfile: async (userId: string, data: any) => {
    return api.updateProfile(userId, data);
  },

  createUserProfile: async (userId: string, data: any) => {
    await delay(300);
    const users = getLocalData('mock_users', []);
    const newUser = { ...data, uid: userId, createdAt: new Date().toISOString() };
    setLocalData('mock_users', [...users, newUser]);
    return newUser;
  }
};
