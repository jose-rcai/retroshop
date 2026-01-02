import { Link } from 'react-router-dom';
import { Gamepad2, LogOut, User, Plus } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Button from '../ui/Button';

const Header = () => {
  const { user, logout, isAuthenticated } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <header className="bg-dark-panel border-b-4 border-neon-purple sticky top-0 z-40">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <Gamepad2 className="w-8 h-8 text-neon-purple group-hover:animate-pulse" />
            <div>
              <h1 className="text-2xl font-pixel text-neon-purple glow-text uppercase tracking-wider">
                Retroshop
              </h1>
              <p className="text-xs font-retro text-neon-cyan hidden sm:block">
                Your Portal to Gaming History
              </p>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="flex items-center gap-4">
            <Link
              to="/"
              className="font-pixel text-xs text-white hover:text-neon-cyan transition-colors uppercase"
            >
              Home
            </Link>
            <Link
              to="/catalog"
              className="font-pixel text-xs text-white hover:text-neon-cyan transition-colors uppercase"
            >
              Catalog
            </Link>

            {/* Auth Section */}
            {isAuthenticated ? (
              <>
                <Link to="/admin/add-product">
                  <Button variant="secondary" size="sm">
                    <Plus className="w-4 h-4" />
                    <span className="hidden sm:inline">Add Product</span>
                  </Button>
                </Link>
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-neon-purple" />
                  <span className="text-xs font-retro text-white hidden sm:inline">
                    {user?.email}
                  </span>
                </div>
                <Button variant="ghost" size="sm" onClick={handleLogout}>
                  <LogOut className="w-4 h-4" />
                  <span className="hidden sm:inline">Logout</span>
                </Button>
              </>
            ) : (
              <Link to="/login">
                <Button variant="primary" size="sm">
                  <User className="w-4 h-4" />
                  <span className="hidden sm:inline">Login</span>
                </Button>
              </Link>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
