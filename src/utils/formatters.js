// Format price to USD currency
export const formatPrice = (price) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price);
};

// Format date to readable string
export const formatDate = (date) => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(date));
};

// Format stock level with indicator
export const formatStock = (stock) => {
  if (stock === 0) return 'Out of Stock';
  if (stock < 5) return `Low Stock (${stock})`;
  return `In Stock (${stock})`;
};

// Truncate text to specified length
export const truncate = (text, length = 100) => {
  if (text.length <= length) return text;
  return text.substring(0, length) + '...';
};
