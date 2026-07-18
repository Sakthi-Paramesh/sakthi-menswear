import { Product, ProductCategory } from '../types';

// Product Categories
export const categories: ProductCategory[] = [
  {
    id: 'tracksuits',
    name: "Tracksuits",
    slug: 'tracksuits',
    description: 'Stylish and comfortable matching tracksuits for everyday wear.',
    image: '/images/tracksuit_brown.png',
  },
  {
    id: 'hoodies-jackets',
    name: "Hoodies & Jackets",
    slug: 'hoodies-jackets',
    description: 'Premium hoodies and jackets for the perfect streetwear look.',
    image: '/images/suede_jacket.png',
  },
  {
    id: 'flannels',
    name: 'Shirts & Flannels',
    slug: 'flannels',
    description: 'Classic plaid flannels and casual shirts.',
    image: '/images/flannel_brown.png',
  },
];

// Sample Products
export const products: Product[] = [
  // Tracksuits
  {
    id: 't001',
    name: 'Classic Brown Tracksuit',
    description: 'Stylish brown and white matching tracksuit set. Perfect for casual outings and athleisure wear.',
    price: 4999,
    originalPrice: 5999,
    images: ['/images/tracksuit_brown.png'],
    category: categories[0],
    subcategory: 'Matching Sets',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Brown/White'],
    inStock: true,
    featured: true,
    rating: 4.8,
    reviewCount: 124,
    tags: ['tracksuit', 'casual', 'streetwear'],
    craftType: 'Premium Fleece',
    artisan: 'Modern Cut',
  },
  {
    id: 't002',
    name: 'Teal Sport Tracksuit',
    description: 'Vibrant teal and cream matching tracksuit set. Designed for both comfort and standout street style.',
    price: 5499,
    images: ['/images/tracksuit_blue.png'],
    category: categories[0],
    subcategory: 'Athleisure',
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: ['Teal/Cream'],
    inStock: true,
    featured: true,
    rating: 4.7,
    reviewCount: 89,
    tags: ['tracksuit', 'sport', 'streetwear'],
    craftType: 'Tech Fleece',
    artisan: 'Athletic Fit',
  },

  // Hoodies & Jackets
  {
    id: 'h001',
    name: 'Essential Brown Hoodie & Cargo Set',
    description: 'Oversized brown essential hoodie paired perfectly with relaxed fit beige cargo pants.',
    price: 3499,
    originalPrice: 4299,
    images: ['/images/hoodie_cargo.png'],
    category: categories[1],
    subcategory: 'Streetwear',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Brown/Beige'],
    inStock: true,
    featured: true,
    rating: 4.9,
    reviewCount: 210,
    tags: ['hoodie', 'cargo', 'streetwear', 'casual'],
    craftType: 'Heavyweight Cotton',
    artisan: 'Oversized Fit',
  },
  {
    id: 'h002',
    name: 'Premium Brown Suede Jacket',
    description: 'Luxurious tailored brown suede jacket. The perfect layering piece for an elevated casual look.',
    price: 8999,
    originalPrice: 11999,
    images: ['/images/suede_jacket.png'],
    category: categories[1],
    subcategory: 'Outerwear',
    sizes: ['M', 'L', 'XL'],
    colors: ['Tan Brown'],
    inStock: true,
    featured: false,
    rating: 4.6,
    reviewCount: 45,
    tags: ['jacket', 'suede', 'premium'],
    craftType: 'Genuine Suede',
    artisan: 'Tailored Fit',
  },

  // Shirts & Flannels
  {
    id: 'sh001',
    name: 'Classic Brown Plaid Flannel',
    description: 'Timeless brown and beige plaid flannel shirt. Made with ultra-soft brushed cotton for maximum comfort.',
    price: 2499,
    images: ['/images/flannel_brown.png'],
    category: categories[2],
    subcategory: 'Casual Shirts',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Brown/Beige Plaid'],
    inStock: true,
    featured: true,
    rating: 4.8,
    reviewCount: 156,
    tags: ['flannel', 'plaid', 'casual'],
    craftType: 'Brushed Cotton',
    artisan: 'Relaxed Fit',
  },
  {
    id: 'sh002',
    name: 'Cool Blue Checkered Flannel',
    description: 'Stylish blue and black checkered flannel shirt. A versatile staple piece for any wardrobe.',
    price: 2499,
    originalPrice: 2999,
    images: ['/images/flannel_blue.png'],
    category: categories[2],
    subcategory: 'Casual Shirts',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Blue/Black Plaid'],
    inStock: true,
    featured: false,
    rating: 4.5,
    reviewCount: 92,
    tags: ['flannel', 'plaid', 'streetwear'],
    craftType: 'Brushed Cotton',
    artisan: 'Relaxed Fit',
  },
];

// Featured Products
export const featuredProducts = products.filter(product => product.featured);

// New Arrivals (last 3 products)
export const newArrivals = products.slice(-3);

// Sale Products (products with originalPrice)
export const saleProducts = products.filter(product => product.originalPrice);

// Get products by category
export const getProductsByCategory = (categorySlug: string) => {
  return products.filter(product => product.category.slug === categorySlug);
};

// Get products by subcategory
export const getProductsBySubcategory = (categorySlug: string, subcategoryName: string) => {
  return products.filter(product =>
    product.category.slug === categorySlug &&
    product.subcategory === subcategoryName
  );
};

// Get product by ID
export const getProductById = (id: string) => {
  return products.find(product => product.id === id);
};
