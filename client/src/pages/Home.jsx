import { useState, useMemo } from 'react';
import Header from '../components/Header';
import FilterBar from '../components/FilterBar';
import ProductGrid from '../components/ProductGrid';
import CartDrawer from '../components/CartDrawer';
import { CheckoutModal, SuccessModal } from '../components/CheckoutModal';
import { products } from '../data/products';

const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [priceRange, setPriceRange] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      // Search filter
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           product.description.toLowerCase().includes(searchQuery.toLowerCase());

      // Category filter
      const matchesCategory = !selectedCategory || product.category === selectedCategory;

      // Price filter
      let matchesPrice = true;
      if (priceRange) {
        if (priceRange === '0-50') {
          matchesPrice = product.price >= 0 && product.price <= 50;
        } else if (priceRange === '50-100') {
          matchesPrice = product.price > 50 && product.price <= 100;
        } else if (priceRange === '100-200') {
          matchesPrice = product.price > 100 && product.price <= 200;
        } else if (priceRange === '200+') {
          matchesPrice = product.price > 200;
        }
      }

      return matchesSearch && matchesCategory && matchesPrice;
    });
  }, [searchQuery, selectedCategory, priceRange]);

  const handleCartToggle = () => {
    setIsCartOpen(!isCartOpen);
  };

  const handleCartClose = () => {
    setIsCartOpen(false);
  };

  const handleCheckoutOpen = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleCheckoutClose = () => {
    setIsCheckoutOpen(false);
  };

  const handleSuccessOpen = () => {
    setIsSuccessOpen(true);
  };

  const handleSuccessClose = () => {
    setIsSuccessOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Header 
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onCartToggle={handleCartToggle}
      />
      
      <FilterBar 
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        priceRange={priceRange}
        setPriceRange={setPriceRange}
        filteredCount={filteredProducts.length}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ProductGrid products={filteredProducts} />
      </main>

      <CartDrawer 
        isOpen={isCartOpen}
        onClose={handleCartClose}
        onCheckout={handleCheckoutOpen}
      />

      <CheckoutModal 
        isOpen={isCheckoutOpen}
        onClose={handleCheckoutClose}
        onSuccess={handleSuccessOpen}
      />

      <SuccessModal 
        isOpen={isSuccessOpen}
        onClose={handleSuccessClose}
      />
    </div>
  );
};

export default Home;