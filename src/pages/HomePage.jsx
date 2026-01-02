import { Link } from 'react-router-dom';
import { Gamepad2, Sparkles, Star } from 'lucide-react';
import { useProducts } from '../hooks/useProducts';
import Button from '../components/ui/Button';
import ProductGrid from '../components/products/ProductGrid';
import Card from '../components/ui/Card';
import { CONSOLE_INFO } from '../utils/constants';

const HomePage = () => {
  const { products, loading, error } = useProducts({});
  const featuredProducts = products.slice(0, 6); // Show first 6 products as featured

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center py-12 relative">
        <div className="absolute inset-0 opacity-10">
          <Gamepad2 className="w-full h-full text-neon-purple" />
        </div>
        <div className="relative z-10">
          <h1 className="text-6xl md:text-8xl font-pixel text-neon-purple glow-text mb-6 uppercase animate-pulse-slow">
            Retroshop
          </h1>
          <p className="text-2xl md:text-4xl font-cyber text-neon-cyan mb-8">
            Your Portal to Gaming History
          </p>
          <p className="text-lg font-retro text-white max-w-2xl mx-auto mb-8">
            Discover classic Nintendo consoles and games from the golden age of gaming.
            From NES to Game Boy Advance, relive the nostalgia.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/catalog">
              <Button variant="primary" size="lg">
                <Sparkles className="w-5 h-5" />
                Browse Catalog
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="secondary" size="lg">
                <Star className="w-5 h-5" />
                Sell Your Games
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-pixel text-neon-cyan uppercase">
            Featured Products
          </h2>
          <Link to="/catalog">
            <Button variant="ghost" size="sm">
              View All →
            </Button>
          </Link>
        </div>
        <ProductGrid
          products={featuredProducts}
          loading={loading}
          error={error}
        />
      </section>

      {/* Console Categories */}
      <section>
        <h2 className="text-3xl font-pixel text-neon-cyan uppercase mb-8 text-center">
          Shop by Console
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {Object.entries(CONSOLE_INFO).map(([code, info]) => (
            <Link
              key={code}
              to={`/catalog?console=${code}`}
              className="group"
            >
              <Card
                hover
                className="p-6 text-center h-full flex flex-col items-center justify-center gap-3"
              >
                <Gamepad2 className={`w-12 h-12 text-${info.color} group-hover:animate-pulse`} />
                <div>
                  <h3 className="font-pixel text-sm text-neon-purple mb-1">
                    {code}
                  </h3>
                  <p className="font-retro text-xs text-gray-400">
                    {info.name}
                  </p>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center py-12 bg-dark-panel/50 border-y-4 border-neon-purple/30">
        <h2 className="text-3xl font-pixel text-neon-purple mb-4 uppercase">
          Start Selling Today
        </h2>
        <p className="text-lg font-retro text-white mb-8 max-w-2xl mx-auto">
          Have retro games or consoles collecting dust? Turn them into cash!
          Join our community of sellers.
        </p>
        <Link to="/login">
          <Button variant="primary" size="lg">
            Become a Seller
          </Button>
        </Link>
      </section>
    </div>
  );
};

export default HomePage;
