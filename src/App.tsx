import React, { useState, useEffect, Component, ErrorInfo, ReactNode, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Product } from "./constants";
import { Loader } from "./components/Loader";
import { Navbar } from "./components/Navbar";
import { CategoryBar } from "./components/CategoryBar";
import { Hero } from "./components/Hero";
import { ProductCard } from "./components/ProductCard";
import { CartDrawer } from "./components/CartDrawer";
import { ProductModal } from "./components/ProductModal";
import { FilterSidebar } from "./components/FilterSidebar";
import { Filter } from "lucide-react";
import { AuthModals } from "./components/AuthModals";
import { AdminDashboard } from "./components/AdminDashboard";
import { OrderHistory } from "./components/OrderHistory";
import { ProfileSettings } from "./components/ProfileSettings";
import { api } from "./services/api";
import { SearchResults } from "./components/SearchResults";

interface CartItem extends Product {
  quantity: number;
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState<Product[]>([]);
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });
  const [wishlistItems, setWishlistItems] = useState<Product[]>(() => {
    const saved = localStorage.getItem("wishlist");
    return saved ? JSON.parse(saved) : [];
  });
  const [user, setUser] = useState<any>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const productGridRef = useRef<HTMLElement>(null);
  const wishlistRef = useRef<HTMLElement>(null);

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeCategory, setActiveCategory] = useState("Top Picks");
  const [filters, setFilters] = useState({ priceRange: [0, 10000], sizes: [] as string[], colors: [] as string[] });
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [visibleCount, setVisibleCount] = useState(12);

  useEffect(() => {
    const savedUser = localStorage.getItem("demo_user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsAuthReady(true);
  }, []);

  useEffect(() => {
    if (isAuthReady) {
      fetchProducts();
    }
  }, [isAuthReady]);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  const fetchProducts = async () => {
    try {
      const data = await api.getProducts() as any[];
      if (data) {
        const shuffled = [...data].sort(() => Math.random() - 0.5);
        setProducts(shuffled);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    localStorage.removeItem("demo_user");
    setUser(null);
  };

  const addToCart = (product: Product) => {
    if (product.stock === 0) return;
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleCheckout = async () => {
    if (!user) {
      setIsAuthOpen(true);
      return;
    }
    try {
      const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity * 80, 0);
      await api.createOrder({
        userId: user.uid,
        items: cartItems.map(item => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          imageURL: item.imageURL
        })),
        total
      });
      setCartItems([]);
      setIsCartOpen(false);
      setIsOrdersOpen(true);
      fetchProducts(); // Refresh stock
    } catch (err) {
      console.error(err);
    }
  };


  const toggleWishlist = (product: Product) => {
    setWishlistItems(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) return prev.filter(item => item.id !== product.id);
      return [...prev, product];
    });
  };

  const removeFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    setCartItems(prev => prev.map(item =>
      item.id === id ? { ...item, quantity } : item
    ));
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const filteredProducts = products.filter(product => {
    const matchesCategory = activeCategory === "Top Picks" || activeCategory === "All" || product.category.toLowerCase() === activeCategory.toLowerCase();
    const matchesPrice = product.price * 80 <= filters.priceRange[1];
    const matchesSize = filters.sizes.length === 0 || product.sizes.some(s => filters.sizes.includes(s));
    const matchesColor = filters.colors.length === 0 || product.colors.some(c => filters.colors.includes(c));
    return matchesCategory && matchesPrice && matchesSize && matchesColor;
  });

  const handleCategorySelect = (cat: string) => {
    setActiveCategory(cat);
    setVisibleCount(12);
    setTimeout(() => {
      productGridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const handleSearchSubmit = () => {
    if (searchQuery.trim()) {
      setIsSearchActive(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSearchBack = () => {
    setIsSearchActive(false);
    setSearchQuery("");
  };

  return (
    <div className="min-h-screen bg-[#f1f3f6]">
      <AnimatePresence>
        {loading && <Loader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <Navbar
            onCartClick={() => setIsCartOpen(true)}
            cartCount={cartCount}
            onWishlistClick={() => {
              const newState = !isWishlistOpen;
              setIsWishlistOpen(newState);
              if (newState) {
                setTimeout(() => {
                  wishlistRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 100);
              }
            }}
            wishlistCount={wishlistItems.length}
            user={user}
            onAuthClick={() => setIsAuthOpen(true)}
            onAdminClick={() => { setIsAdminOpen(true); setIsOrdersOpen(false); setIsProfileOpen(false); }}
            onOrdersClick={() => { setIsOrdersOpen(true); setIsAdminOpen(false); setIsProfileOpen(false); }}
            onProfileClick={() => { setIsProfileOpen(true); setIsAdminOpen(false); setIsOrdersOpen(false); }}
            onHomeClick={() => { setIsAdminOpen(false); setIsOrdersOpen(false); setIsProfileOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            activeTab={isAdminOpen ? 'dashboard' : isOrdersOpen ? 'orders' : isProfileOpen ? 'settings' : 'home'}
            onLogout={handleLogout}
            searchQuery={searchQuery}
            onSearchChange={(q) => { setSearchQuery(q); if (!q) setIsSearchActive(false); }}
            onSearchSubmit={handleSearchSubmit}
          />
          {isSearchActive ? (
            <SearchResults
              query={searchQuery}
              products={products}
              onBack={handleSearchBack}
              onAddToCart={addToCart}
              onProductClick={setSelectedProduct}
              wishlistItems={wishlistItems}
              onWishlistToggle={toggleWishlist}
            />
          ) : (
            <>
              <CategoryBar
                onSelectCategory={handleCategorySelect}
                activeCategory={activeCategory}
              />

              <main className="max-w-[1600px] mx-auto pb-12">
                <Hero />

                <div className="px-2 md:px-6 flex gap-8">
                  {/* Sidebar Filters */}
                  <FilterSidebar onFilterChange={setFilters} />

                  {/* Mobile Filter Drawer */}
                  <FilterSidebar
                    onFilterChange={setFilters}
                    isMobile={true}
                    isOpen={isFilterOpen}
                    onClose={() => setIsFilterOpen(false)}
                  />

                  <div className="flex-1 space-y-12">
                    {/* Wishlist Section */}
                    {isWishlistOpen && (
                      <section ref={wishlistRef} className="bg-bg p-6 rounded-[3rem] tactile-raised scroll-mt-24">
                        <h2 className="text-2xl font-black uppercase tracking-tight mb-8 px-4">My Wishlist ({wishlistItems.length})</h2>
                        {wishlistItems.length > 0 ? (
                          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                            {wishlistItems.map((product) => (
                              <ProductCard
                                key={product.id}
                                product={product}
                                onAddToCart={addToCart}
                                onClick={setSelectedProduct}
                                isWishlisted={true}
                                onWishlistToggle={toggleWishlist}
                              />
                            ))}
                          </div>
                        ) : (
                          <p className="px-4 text-ink/40 font-bold italic">Your wishlist is empty.</p>
                        )}
                      </section>
                    )}

                    {/* Product Grid Section */}
                    <section ref={productGridRef} className="bg-bg p-6 rounded-[3rem] tactile-raised overflow-hidden scroll-mt-24">
                      <div className="flex items-center justify-between mb-8 px-4">
                        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                          <h2 className="text-xl md:text-2xl font-black uppercase tracking-tight">
                            {activeCategory === "Top Picks" || activeCategory === "All" ? "Top Picks in Clothing" : activeCategory}
                          </h2>
                          <button
                            onClick={() => setIsFilterOpen(true)}
                            className="lg:hidden flex items-center gap-2 px-4 py-2 bg-bg tactile-raised rounded-xl text-xs font-black uppercase tracking-widest hover:tactile-pressed transition-all"
                          >
                            <Filter size={14} className="text-primary" /> Filters
                          </button>
                        </div>
                      </div>

                      {filteredProducts.length > 0 ? (
                        <>
                          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                            {filteredProducts.slice(0, visibleCount).map((product) => (
                              <ProductCard
                                key={product.id}
                                product={product}
                                onAddToCart={addToCart}
                                onClick={setSelectedProduct}
                                isWishlisted={wishlistItems.some(item => item.id === product.id)}
                                onWishlistToggle={toggleWishlist}
                              />
                            ))}
                          </div>
                          {visibleCount < filteredProducts.length && (
                            <div className="flex justify-center mt-8">
                              <button
                                onClick={() => setVisibleCount(prev => prev + 10)}
                                className="bg-bg text-ink px-8 py-3 rounded-xl font-black uppercase tracking-widest text-xs tactile-raised active:tactile-pressed hover:tactile-pressed transition-all"
                              >
                                Load More ({filteredProducts.length - visibleCount} remaining)
                              </button>
                            </div>
                          )}
                        </>
                      ) : (
                        <div className="py-20 text-center space-y-4">
                          <p className="text-ink/40 font-black uppercase tracking-widest">No products found</p>
                          <button
                            onClick={() => { setActiveCategory("Top Picks"); setFilters({ priceRange: [0, 10000], sizes: [], colors: [] }) }}
                            className="text-primary font-black uppercase tracking-widest border-b-2 border-primary/20"
                          >
                            Clear all filters
                          </button>
                        </div>
                      )}
                    </section>
                  </div>
                </div>
              </main>
            </>
          )}

          <footer className="bg-[#212121] text-white py-12 px-6">
            <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
              <div className="space-y-3">
                <h4 className="text-gray-500 text-xs font-bold uppercase">About</h4>
                <ul className="text-xs space-y-2 font-medium">
                  <li>Contact Us</li>
                  <li>About Us</li>
                  <li>Careers</li>
                  <li>Trend+ Stories</li>
                </ul>
              </div>
              <div className="space-y-3">
                <h4 className="text-gray-500 text-xs font-bold uppercase">Help</h4>
                <ul className="text-xs space-y-2 font-medium">
                  <li>Payments</li>
                  <li>Shipping</li>
                  <li>Cancellation</li>
                  <li>FAQ</li>
                </ul>
              </div>
              <div className="space-y-3">
                <h4 className="text-gray-500 text-xs font-bold uppercase">Policy</h4>
                <ul className="text-xs space-y-2 font-medium">
                  <li>Return Policy</li>
                  <li>Terms Of Use</li>
                  <li>Security</li>
                  <li>Privacy</li>
                </ul>
              </div>
              <div className="space-y-3">
                <h4 className="text-gray-500 text-xs font-bold uppercase">Social</h4>
                <ul className="text-xs space-y-2 font-medium">
                  <li>Facebook</li>
                  <li>Twitter</li>
                  <li>YouTube</li>
                </ul>
              </div>
            </div>
            <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-white/10 flex flex-col items-center gap-2 text-center">
              <p className="text-gray-500 text-xs font-medium">© {new Date().getFullYear()} Trend+. All rights reserved.</p>
              <p className="text-gray-500 text-xs font-medium">Crafted by <a href="https://k0decraft.in" target="_blank" rel="noopener noreferrer" className="text-yellow-400 hover:text-yellow-300 transition-colors font-bold">k0decraft</a></p>
            </div>
          </footer>

          <CartDrawer
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
            items={cartItems}
            onRemove={removeFromCart}
            onUpdateQuantity={updateQuantity}
            onCheckout={handleCheckout}
          />

          <AuthModals
            isOpen={isAuthOpen}
            onClose={() => setIsAuthOpen(false)}
            onLogin={(u: any) => setUser(u)}
          />

          {isAdminOpen && user?.role === 'admin' && (
            <AdminDashboard
              user={user}
              onClose={() => setIsAdminOpen(false)}
            />
          )}

          {isOrdersOpen && user && (
            <OrderHistory
              user={user}
              onClose={() => setIsOrdersOpen(false)}
            />
          )}

          {isProfileOpen && user && (
            <ProfileSettings
              user={user}
              onClose={() => setIsProfileOpen(false)}
              onUpdate={(updatedUser) => {
                setUser(updatedUser);
              }}
              onLogout={handleLogout}
            />
          )}

          <ProductModal
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
            onAddToCart={addToCart}
            isWishlisted={wishlistItems.some(item => item.id === selectedProduct?.id)}
            onWishlistToggle={toggleWishlist}
          />
        </motion.div>
      )}
    </div>
  );
}
