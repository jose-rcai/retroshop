import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'react-hot-toast';
import { signUpSchema } from '../utils/validators';
import { useAuth } from '../context/AuthContext';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

const SignupPage = () => {
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(signUpSchema),
  });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await signup(data.email, data.password);
      toast.success('Account created! Welcome to Retroshop!');
      navigate('/');
    } catch (error) {
      console.error('Signup error:', error);

      // Handle specific Supabase errors
      if (error.message.includes('already registered')) {
        toast.error('This email is already registered. Try logging in instead.');
      } else {
        toast.error(error.message || 'Signup failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-pixel text-neon-purple glow-text mb-2 uppercase">
            Sign Up
          </h1>
          <p className="text-lg font-retro text-neon-cyan">
            Join the retro community
          </p>
        </div>

        <Card className="p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <Input
              label="Email"
              type="email"
              placeholder="your@email.com"
              error={errors.email?.message}
              {...register('email')}
            />

            <Input
              label="Password"
              type="password"
              placeholder="At least 8 characters"
              error={errors.password?.message}
              {...register('password')}
            />

            <Input
              label="Confirm Password"
              type="password"
              placeholder="Re-enter your password"
              error={errors.confirmPassword?.message}
              {...register('confirmPassword')}
            />

            <Button
              type="submit"
              variant="primary"
              className="w-full"
              loading={loading}
              disabled={loading}
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm font-retro text-gray-400">
              Already have an account?{' '}
              <Link to="/login" className="text-neon-cyan hover:text-neon-purple transition-colors">
                Login here
              </Link>
            </p>
          </div>
        </Card>

        <div className="mt-6 p-4 bg-dark-panel/50 border-2 border-neon-cyan/30">
          <p className="text-xs font-retro text-neon-cyan text-center">
            Create an account to sell retro games on Retroshop.
            <br />
            It's free and only takes a minute!
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
