// App Constants
export const APP_NAME = 'DevHub';
export const APP_TAGLINE = 'Next-Gen Tech Marketplace';
export const APP_VERSION = '2.0.0';

export const CATEGORIES = ['All', 'Laptops', 'Phones', 'Audio', 'Accessories', 'Gaming'];

export const SORT_OPTIONS = [
  { value: 'default', label: 'Default' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating-desc', label: 'Top Rated' },
  { value: 'name-asc', label: 'Name A-Z' },
  { value: 'newest', label: 'Newest First' }
];

export const STORAGE_KEYS = {
  THEME: 'devhub_theme',
  PRODUCTS: 'devhub_products',
  CART: 'devhub_cart'
};
