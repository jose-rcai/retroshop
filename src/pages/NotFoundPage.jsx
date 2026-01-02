import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';

const NotFoundPage = () => {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center">
      <h1 className="text-8xl font-pixel text-neon-purple glow-text mb-4 glitch-text">
        404
      </h1>
      <h2 className="text-2xl font-pixel text-neon-cyan mb-4 uppercase">
        Game Over
      </h2>
      <p className="text-lg font-retro text-white mb-8 max-w-md">
        Looks like this page got lost in the void. Maybe it's stuck in the Game Boy cartridge slot?
      </p>
      <Link to="/">
        <Button variant="primary" size="lg">
          Return to Home
        </Button>
      </Link>
    </div>
  );
};

export default NotFoundPage;
