import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { useCartContext } from '@/contexts/CartContext';
import { useState } from "react";

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { getCartItemsCount } = useCartContext();
  const [isOpen, setIsOpen] = useState(false); // Mobile menu state

  const isActive = (path: string) => location.pathname === path;

  // Home link click (scroll top)
  const handleHomeClick = () => {
    navigate("/");
    window.scrollTo(0, 0);
    setIsOpen(false); // close mobile menu if open
  }

  return (
    <nav className="bg-background/80 backdrop-blur-md border-b border-border sticky top-0 z-50 transition-smooth">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold" onClick={handleHomeClick}>
            Suitcase
          </Link>

          {/* Desktop menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              onClick={handleHomeClick}
              className={`transition-smooth hover:text-primary ${
                isActive('/') ? 'text-primary font-medium' : 'text-foreground'
              }`}
            >
              Home
            </Link>
            <Link 
              to="/products" 
              onClick={() => setIsOpen(false)}
              className={`transition-smooth hover:text-primary ${
                isActive('/products') ? 'text-primary font-medium' : 'text-foreground'
              }`}
            >
              Products
            </Link>
            <Link 
              to="/contact" 
              onClick={() => setIsOpen(false)}
              className={`transition-smooth hover:text-primary ${
                isActive('/contact') ? 'text-primary font-medium' : 'text-foreground'
              }`}
            >
              Contact
            </Link>
            <Link 
              to="/cart" 
              onClick={() => setIsOpen(false)}
              className={`relative transition-smooth hover:text-primary ${
                isActive('/cart') ? 'text-primary font-medium' : 'text-foreground'
              }`}
            >
              <ShoppingCart className="w-6 h-6" />
              {getCartItemsCount() > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {getCartItemsCount()}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button 
              className="text-foreground hover:text-primary transition-smooth"
              onClick={() => setIsOpen(!isOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu items */}
      {isOpen && (
        <div className="md:hidden bg-background shadow-md w-full px-4 py-4 flex flex-col space-y-3">
          <Link to="/" onClick={handleHomeClick} className="hover:text-primary">Home</Link>
          <Link to="/products" onClick={() => setIsOpen(false)} className="hover:text-primary">Products</Link>
          <Link to="/contact" onClick={() => setIsOpen(false)} className="hover:text-primary">Contact</Link>
          <Link to="/cart" onClick={() => setIsOpen(false)} className="relative hover:text-primary">
            <ShoppingCart className="w-6 h-6 inline-block" />
            {getCartItemsCount() > 0 && (
              <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {getCartItemsCount()}
              </span>
            )}
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
