import React, { useState, useEffect } from "react";
import { X, ShoppingBag, Clock, CheckCircle, Truck, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { api } from "../services/api";

interface OrderHistoryProps {
  user: any;
  onClose: () => void;
}

export const OrderHistory = ({ user, onClose }: OrderHistoryProps) => {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, [user.uid]);

  const fetchOrders = async () => {
    try {
      const data = await api.getUserOrders(user.uid);
      setOrders(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-40 pt-24 bg-bg overflow-y-auto pb-12">
      <div className="max-w-3xl mx-auto p-6 space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h1 className="text-3xl font-black uppercase tracking-tight italic">My Orders</h1>
            <p className="text-xs text-ink/40 font-bold uppercase tracking-widest">Track your recent purchases</p>
          </div>
          <button onClick={onClose} className="w-12 h-12 bg-bg tactile-raised rounded-full flex items-center justify-center text-ink hover:text-primary transition-colors">
            <X size={24} />
          </button>
        </div>

        {loading ? (
          <div className="py-20 text-center">
            <p className="text-xs font-black uppercase tracking-widest text-ink/40 animate-pulse">Loading orders...</p>
          </div>
        ) : orders.length > 0 ? (
          <div className="grid grid-cols-1 gap-6">
            {orders.map(order => (
              <div key={order.id} className="bg-bg p-6 rounded-[2.5rem] tactile-raised space-y-6">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <p className="text-[10px] font-black uppercase tracking-widest text-ink/40">Order ID</p>
                    <p className="text-sm font-black text-ink">{order.id}</p>
                    <p className="text-[9px] text-ink/40 font-bold uppercase">{new Date(order.date).toLocaleDateString()}</p>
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
                  <div className="flex items-center gap-2 text-ink/40">
                    {order.status === 'Processing' && <Clock size={14} />}
                    {order.status === 'Shipped' && <Truck size={14} />}
                    {order.status === 'Delivered' && <CheckCircle size={14} />}
                    <span className="text-[10px] font-black uppercase tracking-widest">
                      {order.status === 'Processing' ? 'Arriving in 3-5 days' : 
                       order.status === 'Shipped' ? 'Out for delivery' : 'Delivered to your doorstep'}
                    </span>
                  </div>
                  <p className="text-lg font-black text-ink">Total: ₹{order.total}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-20 text-center space-y-4">
            <div className="w-20 h-20 bg-bg tactile-pressed rounded-full flex items-center justify-center mx-auto text-ink/20">
              <ShoppingBag size={40} />
            </div>
            <p className="text-xs font-black uppercase tracking-widest text-ink/40">No orders found</p>
            <button 
              onClick={onClose}
              className="text-primary font-black uppercase tracking-widest border-b-2 border-primary/20"
            >
              Start Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
