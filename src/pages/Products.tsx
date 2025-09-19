import ProductCard from '@/components/ProductCard';
import carryOnImage from '@/assets/suitcase-carryon.jpg';
import mediumImage from '@/assets/suitcase-medium.jpg';
import largeImage from '@/assets/suitcase-large.jpg';

const Products = () => {
  const products = [
    {
      id: 1,
      name: "The Voyager Carry-On",
      price: 299,
      image: carryOnImage,
      description: "Perfect for weekend getaways and business trips. TSA-approved dimensions with premium materials.",
      features: [
        "TSA Lock Included",
        "360° Spinner Wheels", 
        "Lightweight Design",
        "Expandable Compartment"
      ]
    },
    {
      id: 2,
      name: "The Explorer Medium",
      price: 399,
      image: mediumImage,
      description: "Ideal for week-long adventures. Spacious interior with smart organization compartments.",
      features: [
        "Hard Shell Protection",
        "Multiple Compartments",
        "Silent Wheels",
        "Lifetime Warranty"
      ]
    },
    {
      id: 3,
      name: "The Adventurer Large",
      price: 499,
      image: largeImage,
      description: "Maximum capacity for extended travels. Built for the most demanding journeys.",
      features: [
        "Extra Large Capacity",
        "Reinforced Corners",
        "Weatherproof Zippers",
        "Ergonomic Handle"
      ]
    },
    {
      id: 4,
      name: "The Nomad Carry-On",
      price: 329,
      image: carryOnImage,
      description: "Sleek design meets functionality. Features innovative compression technology.",
      features: [
        "Compression System",
        "USB Charging Port",
        "Anti-Theft Zippers",
        "Scratch Resistant"
      ]
    },
    {
      id: 5,
      name: "The Globetrotter Medium",
      price: 429,
      image: mediumImage,
      description: "Premium materials with sustainable design. Perfect balance of style and substance.",
      features: [
        "Eco-Friendly Materials",
        "Impact Resistant",
        "Organized Interior",
        "Premium Lining"
      ]
    },
    {
      id: 6,
      name: "The Expedition Large",
      price: 549,
      image: largeImage,
      description: "Ultimate travel companion for extended journeys. Professional-grade durability.",
      features: [
        "Military Grade Durability",
        "Smart Tracking",
        "Climate Resistant",
        "Lifetime Support"
      ]
    }
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h1 className="text-5xl font-bold text-foreground mb-6">
            Our Collection
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover premium suitcases designed for every type of traveler. From carry-ons to large luggage, find your perfect travel companion.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <ProductCard {...product} />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 p-8 gradient-card rounded-lg shadow-card animate-fade-in">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Need Help Choosing?
          </h2>
          <p className="text-muted-foreground mb-6">
            Our travel experts are here to help you find the perfect suitcase for your needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact" className="inline-block">
              <button className="bg-primary text-primary-foreground px-6 py-3 rounded-md hover:bg-primary/90 transition-smooth">
                Contact Us
              </button>
            </a>
            <button className="border border-primary text-primary px-6 py-3 rounded-md hover:bg-primary/10 transition-smooth">
              Size Guide
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;