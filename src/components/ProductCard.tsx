import { Button } from '@/components/ui/button';
import { useCartContext } from '@/contexts/CartContext';

interface ProductCardProps {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
  features?: string[];
}

const ProductCard = ({ id, name, price, image, description, features }: ProductCardProps) => {
  const { addToCart } = useCartContext();

  const handleAddToCart = () => {
    addToCart({ id, name, price, image });
  };
  return (
    <div className="gradient-card rounded-lg shadow-card hover:shadow-hover transition-smooth hover:scale-[1.02] group animate-scale-in">
      <div className="overflow-hidden rounded-t-lg">
        <img 
          src={image} 
          alt={name}
          className="w-full h-64 object-cover group-hover:scale-105 transition-smooth"
        />
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-semibold text-foreground mb-2">{name}</h3>
        <p className="text-muted-foreground mb-4 line-clamp-2">{description}</p>
        
        {features && features.length > 0 && (
          <ul className="space-y-1 mb-4">
            {features.slice(0, 3).map((feature, index) => (
              <li key={index} className="flex items-center text-sm text-muted-foreground">
                <svg className="w-4 h-4 text-primary mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                {feature}
              </li>
            ))}
          </ul>
        )}
        
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-primary">${price}</span>
          <Button 
            variant="default" 
            className="gradient-hover border-0 text-primary-foreground hover:shadow-glow transition-bounce"
            onClick={handleAddToCart}
          >
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;