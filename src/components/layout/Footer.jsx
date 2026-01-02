import { Gamepad2, Github, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark-panel border-t-4 border-neon-purple mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Gamepad2 className="w-6 h-6 text-neon-purple" />
              <h3 className="text-xl font-pixel text-neon-purple uppercase">
                Retroshop
              </h3>
            </div>
            <p className="text-sm font-retro text-gray-400">
              Your portal to gaming history. Classic Nintendo consoles and games.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-pixel text-neon-cyan uppercase mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="text-sm font-retro text-gray-400 hover:text-neon-cyan transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/catalog"
                  className="text-sm font-retro text-gray-400 hover:text-neon-cyan transition-colors"
                >
                  Browse Catalog
                </Link>
              </li>
              <li>
                <Link
                  to="/login"
                  className="text-sm font-retro text-gray-400 hover:text-neon-cyan transition-colors"
                >
                  Sell Your Games
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-pixel text-neon-cyan uppercase mb-4">
              Get in Touch
            </h4>
            <div className="flex gap-4">
              <a
                href="mailto:contact@retroshop.com"
                className="text-neon-purple hover:text-neon-cyan transition-colors"
                aria-label="Email"
              >
                <Mail className="w-6 h-6" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neon-purple hover:text-neon-cyan transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t-2 border-neon-purple/20 text-center">
          <p className="text-xs font-retro text-gray-500">
            © {currentYear} Retroshop. Built with ❤️ for retro gaming enthusiasts.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
