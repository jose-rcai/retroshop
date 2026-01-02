import { useNavigate } from 'react-router-dom';
import { formatPrice } from '../../utils/formatters';
import Card from '../ui/Card';
import Badge from '../ui/Badge';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/product/${product.id}`);
  };

  return (
    <Card
      hover
      onClick={handleClick}
      className="p-6 flex flex-col gap-4 h-full cursor-pointer transform hover:scale-105"
    >
      {/* Header with console badge */}
      <div className="flex items-start justify-between gap-2">
        <Badge variant="console" className="shrink-0">
          {product.console}
        </Badge>
        <Badge variant="category" className="shrink-0">
          {product.category}
        </Badge>
      </div>

      {/* Product Name */}
      <h3 className="text-xl font-pixel text-neon-cyan line-clamp-2">
        {product.name}
      </h3>

      {/* Description */}
      <p className="text-sm font-retro text-gray-400 line-clamp-3 flex-1">
        {product.description}
      </p>

      {/* Footer with price and stock */}
      <div className="flex items-center justify-between mt-auto pt-4 border-t-2 border-neon-purple/20">
        <div className="text-2xl font-pixel text-neon-purple">
          {formatPrice(product.price)}
        </div>
        <Badge
          variant={product.in_stock && product.stock > 0 ? 'success' : 'danger'}
        >
          {product.in_stock && product.stock > 0
            ? `${product.stock} left`
            : 'Out of Stock'}
        </Badge>
      </div>

      {/* Condition */}
      {product.condition && (
        <div className="text-xs font-retro text-gray-500">
          Condition: {product.condition}
        </div>
      )}
    </Card>
  );
};

export default ProductCard;
