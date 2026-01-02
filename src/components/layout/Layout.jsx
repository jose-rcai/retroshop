import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col retro-grid">
      {/* Scanline effect overlay */}
      <div className="fixed inset-0 pointer-events-none crt-effect opacity-30 z-50" />

      <Header />

      <main className="flex-1 container mx-auto px-4 py-8 relative z-10">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

export default Layout;
