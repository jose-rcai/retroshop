import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'react-hot-toast';
import { Package } from 'lucide-react';
import { productSchema } from '../utils/validators';
import { createProduct } from '../services/productService';
import { CONSOLES, CATEGORIES, CONDITIONS, REGIONS } from '../utils/constants';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Textarea from '../components/ui/Textarea';
import Select from '../components/ui/Select';
import Button from '../components/ui/Button';

const AddProductPage = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(productSchema),
    defaultValues: {
      stock: 1,
      in_stock: true,
      region: '',
    },
  });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const product = await createProduct({
        ...data,
        region: data.region || null, // Convert empty string to null
      });
      toast.success('Product added successfully!');
      navigate(`/product/${product.id}`);
    } catch (error) {
      console.error('Error creating product:', error);
      toast.error(error.message || 'Failed to create product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-pixel text-neon-purple glow-text mb-2 uppercase flex items-center gap-3">
          <Package className="w-10 h-10" />
          Add Product
        </h1>
        <p className="font-retro text-neon-cyan text-lg">
          List your retro gaming product for sale
        </p>
      </div>

      <Card className="p-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Product Name */}
          <Input
            label="Product Name"
            placeholder="e.g. Super Mario Bros. 3 - NES"
            error={errors.name?.message}
            {...register('name')}
          />

          {/* Description */}
          <Textarea
            label="Description"
            placeholder="Describe the product, its condition, what's included, etc."
            error={errors.description?.message}
            {...register('description')}
          />

          {/* Price and Stock Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Controller
              name="price"
              control={control}
              render={({ field }) => (
                <Input
                  label="Price (USD)"
                  type="number"
                  step="0.01"
                  placeholder="29.99"
                  error={errors.price?.message}
                  {...field}
                  onChange={(e) => field.onChange(parseFloat(e.target.value))}
                />
              )}
            />

            <Controller
              name="stock"
              control={control}
              render={({ field }) => (
                <Input
                  label="Stock Quantity"
                  type="number"
                  placeholder="1"
                  error={errors.stock?.message}
                  {...field}
                  onChange={(e) => field.onChange(parseInt(e.target.value, 10))}
                />
              )}
            />
          </div>

          {/* Console and Category Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Select
              label="Console"
              placeholder="Select console"
              options={CONSOLES.map((c) => ({ value: c, label: c }))}
              error={errors.console?.message}
              {...register('console')}
            />

            <Select
              label="Category"
              placeholder="Select category"
              options={CATEGORIES.map((c) => ({ value: c, label: c }))}
              error={errors.category?.message}
              {...register('category')}
            />
          </div>

          {/* Condition and Region Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Select
              label="Condition"
              placeholder="Select condition"
              options={CONDITIONS.map((c) => ({ value: c, label: c }))}
              error={errors.condition?.message}
              {...register('condition')}
            />

            <Select
              label="Region (Optional)"
              placeholder="Select region"
              options={REGIONS.map((r) => ({ value: r, label: r }))}
              error={errors.region?.message}
              {...register('region')}
            />
          </div>

          {/* In Stock Checkbox */}
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="in_stock"
              className="w-5 h-5 bg-dark-card border-2 border-neon-purple accent-neon-purple"
              {...register('in_stock')}
            />
            <label htmlFor="in_stock" className="font-retro text-white text-lg cursor-pointer">
              Product is in stock and available
            </label>
          </div>

          {/* Submit Button */}
          <div className="flex gap-4 pt-4">
            <Button
              type="submit"
              variant="primary"
              className="flex-1"
              loading={loading}
              disabled={loading}
            >
              {loading ? 'Adding Product...' : 'Add Product'}
            </Button>
            <Button
              type="button"
              variant="ghost"
              onClick={() => navigate('/catalog')}
              disabled={loading}
            >
              Cancel
            </Button>
          </div>
        </form>
      </Card>

      <div className="mt-6 p-4 bg-dark-panel/50 border-2 border-neon-cyan/30">
        <p className="text-xs font-retro text-neon-cyan">
          💡 <strong>Tip:</strong> Provide detailed descriptions and accurate condition
          information to help buyers make informed decisions. Products are tied to your
          account and only you can edit or delete them.
        </p>
      </div>
    </div>
  );
};

export default AddProductPage;
