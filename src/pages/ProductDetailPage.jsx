import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Mail, Info } from 'lucide-react';
import { getProductById } from '../services/productService';
import { formatPrice, formatDate } from '../utils/formatters';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import LoadingSpinner from '../components/ui/LoadingSpinner';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getProductById(id);
        setProduct(data);
      } catch (err) {
        console.error('Error fetching product:', err);
        setError(err.message || 'Failed to load product');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleContact = () => {
    if (product) {
      const subject = `Inquiry about: ${product.name}`;
      const body = `Hi, I'm interested in purchasing "${product.name}" for ${formatPrice(product.price)}.\n\nProduct ID: ${product.id}\nConsole: ${product.console}\nCategory: ${product.category}\n\nPlease let me know if it's still available.`;
      window.location.href = `mailto:contact@retroshop.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="text-center py-20">
        <p className="text-2xl font-pixel text-neon-magenta mb-4">Product not found</p>
        <p className="font-retro text-gray-400 mb-8">{error || 'This product does not exist.'}</p>
        <Link to="/catalog">
          <Button variant="primary">
            <ArrowLeft className="w-4 h-4" />
            Back to Catalog
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Breadcrumb */}
      <div className="mb-6">
        <button
          onClick={() => navigate('/catalog')}
          className="flex items-center gap-2 font-retro text-neon-cyan hover:text-neon-purple transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Catalog
        </button>
      </div>

      <Card className="p-8">
        {/* Header with Badges */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <Badge variant="console">{product.console}</Badge>
          <Badge variant="category">{product.category}</Badge>
          {product.region && <Badge variant="default">{product.region}</Badge>}
          <Badge variant={product.in_stock && product.stock > 0 ? 'success' : 'danger'}>
            {product.in_stock && product.stock > 0
              ? `${product.stock} in stock`
              : 'Out of Stock'}
          </Badge>
        </div>

        {/* Product Name */}
        <h1 className="text-4xl md:text-5xl font-pixel text-neon-purple glow-text mb-4">
          {product.name}
        </h1>

        {/* Price */}
        <div className="text-5xl font-pixel text-neon-cyan mb-8">
          {formatPrice(product.price)}
        </div>

        {/* Description */}
        <div className="mb-8">
          <h2 className="text-xl font-pixel text-neon-cyan uppercase mb-4">Description</h2>
          <p className="font-retro text-lg text-white whitespace-pre-wrap leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Product Details */}
        <div className="mb-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-dark-panel p-4 border-2 border-neon-purple/20">
            <p className="text-xs font-pixel text-neon-cyan uppercase mb-2">Condition</p>
            <p className="font-retro text-white text-lg">{product.condition}</p>
          </div>
          <div className="bg-dark-panel p-4 border-2 border-neon-purple/20">
            <p className="text-xs font-pixel text-neon-cyan uppercase mb-2">Listed On</p>
            <p className="font-retro text-white text-lg">{formatDate(product.created_at)}</p>
          </div>
        </div>

        {/* Contact Section */}
        <div className="border-t-2 border-neon-purple/20 pt-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-3">
              <Info className="w-6 h-6 text-neon-cyan shrink-0 mt-1" />
              <div>
                <p className="font-pixel text-sm text-neon-cyan uppercase mb-1">
                  Interested in this product?
                </p>
                <p className="font-retro text-white">
                  Contact the seller to arrange purchase and payment.
                </p>
              </div>
            </div>
            <Button
              variant="primary"
              size="lg"
              onClick={handleContact}
              disabled={!product.in_stock || product.stock === 0}
            >
              <Mail className="w-5 h-5" />
              Contact Seller
            </Button>
          </div>
        </div>
      </Card>

      {/* Additional Info */}
      <div className="mt-6 p-4 bg-dark-panel/50 border-2 border-neon-cyan/30">
        <p className="text-xs font-retro text-neon-cyan text-center">
          💡 This listing is managed by an independent seller. Retroshop facilitates connections
          but is not responsible for transactions.
        </p>
      </div>
    </div>
  );
};

export default ProductDetailPage;
