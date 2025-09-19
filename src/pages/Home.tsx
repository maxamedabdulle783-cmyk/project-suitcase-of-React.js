import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import heroImage from '@/assets/hero-travel.jpg';

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-secondary/60"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground mb-6 animate-fade-in-up">
            Travel in Style
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Premium suitcases designed for modern adventurers. Lightweight, durable, and elegantly crafted for every journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <Link to="/products">
              <Button variant="hero" size="lg" className="text-lg px-8 py-4">
                Shop Collection
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="text-lg px-8 py-4 bg-white/10 border-white/30 text-primary-foreground hover:bg-white/20">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4 animate-fade-in">
              Why Choose Suitcase?
            </h2>
            <p className="text-xl text-muted-foreground animate-fade-in">
              Quality craftsmanship meets modern design
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 gradient-card rounded-lg shadow-card animate-scale-in">
              <div className="w-16 h-16 gradient-hero rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-primary-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-foreground">Durable Quality</h3>
              <p className="text-muted-foreground">Built to withstand the rigors of travel with premium materials and reinforced construction.</p>
            </div>
            
            <div className="text-center p-8 gradient-card rounded-lg shadow-card animate-scale-in" style={{ animationDelay: '0.1s' }}>
              <div className="w-16 h-16 gradient-hero rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-primary-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-foreground">Lightweight Design</h3>
              <p className="text-muted-foreground">Engineered for optimal weight distribution without compromising strength or capacity.</p>
            </div>
            
            <div className="text-center p-8 gradient-card rounded-lg shadow-card animate-scale-in" style={{ animationDelay: '0.2s' }}>
              <div className="w-16 h-16 gradient-hero rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-primary-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-foreground">Modern Style</h3>
              <p className="text-muted-foreground">Sleek aesthetics that complement your personal style, from business trips to vacation getaways.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-primary-foreground mb-6 animate-fade-in">
            Ready for Your Next Adventure?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8 animate-fade-in">
            Discover our complete collection of premium travel gear.
          </p>
          <Link to="/products">
            <Button variant="outline" size="lg" className="text-lg px-8 py-4 bg-white/10 border-white/30 text-primary-foreground hover:bg-white/20 animate-scale-in">
              View All Products
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;