import React, { useState } from 'react';
import { Product, Category, CartItem, Order, ContactMessage, GalleryItem, User } from './types';
import { INITIAL_CATEGORIES, INITIAL_PRODUCTS, INITIAL_GALLERY } from './data';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CategoryGrid } from './components/CategoryGrid';
import { FeaturedProducts } from './components/FeaturedProducts';
import { HomeSections } from './components/HomeSections';
import { ShopCatalog } from './components/ShopCatalog';
import { ProductModal } from './components/ProductModal';
import { CartView } from './components/CartView';
import { CheckoutView } from './components/CheckoutView';
import { OrderSuccessView } from './components/OrderSuccessView';
import { AboutView } from './components/AboutView';
import { GalleryView } from './components/GalleryView';
import { ContactView } from './components/ContactView';
import { AccountView } from './components/AccountView';
import { AuthModal } from './components/AuthModal';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';

export default function App() {
  // Navigation State
  const [currentPage, setCurrentPage] = useState<
    'home' | 'products' | 'about' | 'gallery' | 'contact' | 'cart' | 'checkout' | 'order-success' | 'account'
  >('home');

  // Customer Authentication State (Defaults to unauthenticated guest)
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register'>('login');

  // Shared Data State
  const [categories, setCategories] = useState<Category[]>(INITIAL_CATEGORIES);
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [gallery, setGallery] = useState<GalleryItem[]>(INITIAL_GALLERY);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [lastPlacedOrder, setLastPlacedOrder] = useState<Order | null>(null);

  // Shop Filters State
  const [selectedCategory, setSelectedCategory] = useState<number | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'name' | 'stock-high'>('featured');

  // Feedback Toast State
  const [toastMessage, setToastMessage] = useState<{ text: string; subtext?: string } | null>(null);

  // Orders State
  const [orders, setOrders] = useState<Order[]>([
    {
      id: 1001,
      customer_id: 501,
      customer_name: 'Jalil Rehman',
      email: 'jalilrbaloch73@gmail.com',
      phone: '0321-2907361',
      address: 'Main Wholesale Dry Fruit Market',
      city: 'Karachi',
      notes: 'Please pack in airtight containers.',
      total_amount: 3700,
      status: 'Confirmed',
      created_at: '2026-08-19 14:30:00',
      items: [
        { product_name: 'Premium Pakistani Almonds (250g)', quantity: 2, price: 850 },
        { product_name: 'Ajwa Dates (500g)', quantity: 1, price: 1800 },
      ],
    },
    {
      id: 1002,
      customer_id: 501,
      customer_name: 'Jalil Rehman',
      email: 'jalilrbaloch73@gmail.com',
      phone: '0321-2907361',
      address: 'Main Wholesale Dry Fruit Market',
      city: 'Karachi',
      notes: 'Gift box packaging requested.',
      total_amount: 5150,
      status: 'Processing',
      created_at: '2026-08-20 09:15:00',
      items: [
        { product_name: 'Roasted Salted Pistachios (250g)', quantity: 2, price: 1350 },
        { product_name: 'Walnut Kernels (250g)', quantity: 1, price: 1100 },
        { product_name: 'Sundarkhani Raisins (250g)', quantity: 3, price: 450 },
      ],
    },
  ]);

  // Messages Inbox State
  const [messages, setMessages] = useState<ContactMessage[]>([
    {
      id: 1,
      name: 'Kamran Ashraf',
      email: 'kamran.ashraf@gmail.com',
      phone: '0321-2907361',
      message: 'Looking for 50 custom gift boxes of mixed dry fruits for a family event.',
      created_at: '2026-08-20 11:20:00',
      status: 'unread',
    },
  ]);

  // Customer Auth Handlers
  const handleOpenAuth = (mode: 'login' | 'register' = 'login') => {
    setAuthModalMode(mode);
    setAuthModalOpen(true);
  };

  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    setToastMessage({
      text: `Welcome back, ${user.name}!`,
      subtext: 'You are now signed in to your AL REHMAN account.',
    });
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentPage('home');
    setToastMessage({
      text: 'Signed out successfully',
      subtext: 'You have been logged out of your account.',
    });
  };

  const handleUpdateProfile = (updatedUser: User) => {
    setCurrentUser(updatedUser);
  };

  // Storefront Handlers
  const handleNavigate = (page: typeof currentPage) => {
    if (page === 'account' && !currentUser) {
      handleOpenAuth('login');
      return;
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategory = (catId: number | 'all') => {
    setSelectedCategory(catId);
    setCurrentPage('products');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePerformSearch = () => {
    setCurrentPage('products');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (product: Product, quantity = 1) => {
    setCart(prevCart => {
      const existing = prevCart.find(item => item.product.id === product.id);
      if (existing) {
        const newQty = Math.min(product.stock_quantity, existing.quantity + quantity);
        return prevCart.map(item =>
          item.product.id === product.id ? { ...item, quantity: newQty } : item
        );
      } else {
        return [...prevCart, { product, quantity: Math.min(product.stock_quantity, quantity) }];
      }
    });

    setToastMessage({
      text: `Added to Cart!`,
      subtext: `${quantity} × ${product.name} (${product.unit || '250g'})`,
    });
  };

  const handleUpdateQuantity = (productId: number, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveItem(productId);
      return;
    }
    setCart(prev =>
      prev.map(item =>
        item.product.id === productId ? { ...item, quantity: newQty } : item
      )
    );
  };

  const handleRemoveItem = (productId: number) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handlePlaceOrder = (orderData: Omit<Order, 'id' | 'created_at' | 'status'>) => {
    const newOrder: Order = {
      ...orderData,
      id: Math.floor(1000 + Math.random() * 9000),
      customer_id: currentUser ? currentUser.id : undefined,
      status: 'Pending',
      created_at: new Date().toISOString().replace('T', ' ').substring(0, 19),
    };

    setOrders(prev => [newOrder, ...prev]);
    setLastPlacedOrder(newOrder);
    setCart([]);
    setCurrentPage('order-success');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSendMessage = (msg: Omit<ContactMessage, 'id' | 'created_at' | 'status'>) => {
    const newMsg: ContactMessage = {
      ...msg,
      id: Date.now(),
      status: 'unread',
      created_at: new Date().toISOString().replace('T', ' ').substring(0, 19),
    };
    setMessages(prev => [newMsg, ...prev]);
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#F7F7F2] flex flex-col font-sans text-[#1F2937] antialiased selection:bg-[#29CC29] selection:text-[#173B2A]">
      {/* Top Announcement Bar */}
      <AnnouncementBar />

      {/* Main E-Commerce Header */}
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        cartCount={totalCartCount}
        categories={categories}
        onSelectCategory={handleSelectCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onPerformSearch={handlePerformSearch}
        currentUser={currentUser}
        onOpenAuth={handleOpenAuth}
        onLogout={handleLogout}
      />

      {/* Main Content View Switcher */}
      <div className="flex-1">
        {/* 1. HOME VIEW (E-COMMERCE STOREFRONT) */}
        {currentPage === 'home' && (
          <div>
            <HeroSection
              onShopNow={() => {
                setSelectedCategory('all');
                handleNavigate('products');
              }}
              onExploreCategories={() => {
                const el = document.getElementById('categories-section');
                if (el) {
                  el.scrollIntoView({ behavior: 'smooth' });
                } else {
                  handleNavigate('products');
                }
              }}
            />

            {/* Immediately after Hero: Shop by Category */}
            <CategoryGrid
              categories={categories}
              products={products}
              onSelectCategory={handleSelectCategory}
            />

            {/* Featured Products Grid */}
            <FeaturedProducts
              products={products}
              onAddToCart={handleAddToCart}
              onQuickView={prod => setSelectedProduct(prod)}
              onViewAll={() => {
                setSelectedCategory('all');
                handleNavigate('products');
              }}
            />

            {/* Supporting E-Commerce Sections */}
            <HomeSections
              gallery={gallery}
              onShopAll={() => {
                setSelectedCategory('all');
                handleNavigate('products');
              }}
              onLearnMoreAbout={() => handleNavigate('about')}
              onViewGallery={() => handleNavigate('gallery')}
              onContactUs={() => handleNavigate('contact')}
            />
          </div>
        )}

        {/* 2. SHOP / CATALOG VIEW */}
        {currentPage === 'products' && (
          <ShopCatalog
            products={products}
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            sortBy={sortBy}
            onSortChange={setSortBy}
            onAddToCart={handleAddToCart}
            onQuickView={prod => setSelectedProduct(prod)}
          />
        )}

        {/* 3. CART VIEW */}
        {currentPage === 'cart' && (
          <CartView
            cart={cart}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onClearCart={handleClearCart}
            onProceedToCheckout={() => handleNavigate('checkout')}
            onContinueShopping={() => handleNavigate('products')}
          />
        )}

        {/* 4. CHECKOUT VIEW */}
        {currentPage === 'checkout' && (
          <CheckoutView
            cart={cart}
            onPlaceOrder={handlePlaceOrder}
            onBackToCart={() => handleNavigate('cart')}
            currentUser={currentUser}
            onOpenAuth={handleOpenAuth}
          />
        )}

        {/* 5. ORDER SUCCESS VIEW */}
        {currentPage === 'order-success' && (
          <OrderSuccessView
            order={lastPlacedOrder}
            onContinueShopping={() => handleNavigate('products')}
          />
        )}

        {/* 6. CUSTOMER ACCOUNT VIEW */}
        {currentPage === 'account' && currentUser && (
          <AccountView
            currentUser={currentUser}
            orders={orders}
            onUpdateProfile={handleUpdateProfile}
            onLogout={handleLogout}
            onShopNow={() => handleNavigate('products')}
          />
        )}

        {/* 7. ABOUT US VIEW */}
        {currentPage === 'about' && (
          <AboutView
            onShopNow={() => {
              setSelectedCategory('all');
              handleNavigate('products');
            }}
          />
        )}

        {/* 8. GALLERY VIEW */}
        {currentPage === 'gallery' && <GalleryView gallery={gallery} />}

        {/* 9. CONTACT VIEW */}
        {currentPage === 'contact' && (
          <ContactView onSendMessage={handleSendMessage} />
        )}
      </div>

      {/* Quick View Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      {/* Customer Authentication Modal */}
      <AuthModal
        isOpen={authModalOpen}
        initialMode={authModalMode}
        onClose={() => setAuthModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      {/* Floating Cart Toast */}
      <Toast
        message={toastMessage}
        onClose={() => setToastMessage(null)}
        onViewCart={() => {
          setToastMessage(null);
          handleNavigate('cart');
        }}
      />

      {/* Global E-Commerce Footer */}
      <Footer
        categories={categories}
        onNavigate={handleNavigate}
        onSelectCategory={handleSelectCategory}
        currentUser={currentUser}
        onOpenAuth={handleOpenAuth}
      />
    </div>
  );
}

