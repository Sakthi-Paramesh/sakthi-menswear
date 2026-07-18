import { SlideItem } from '../components/common/ImageSlider';

export const heroSlides: SlideItem[] = [
  {
    id: 'tracksuit-collection',
    title: 'Streetwear Matching Sets',
    subtitle: 'New Collection',
    description: 'Discover our latest collection of premium tracksuits and matching sets, crafted for ultimate comfort and style.',
    image: '/images/tracksuit_brown.png',
    href: '/products/tracksuits',
    buttonText: 'Shop Tracksuits',
    overlay: true,
  },
  {
    id: 'hoodies-cargos',
    title: 'Essential Fits',
    subtitle: 'Everyday Wear',
    description: 'Elevate your daily look with our heavyweight oversized hoodies and relaxed cargo pants.',
    image: '/images/hoodie_cargo.png',
    href: '/products/hoodies-jackets',
    buttonText: 'Explore Hoodies',
    overlay: true,
  },
  {
    id: 'flannels-collection',
    title: 'Classic Plaid Flannels',
    subtitle: 'Timeless Style',
    description: 'Upgrade your wardrobe with our premium brushed cotton flannels. Perfect for layering.',
    image: '/images/flannel_blue.png',
    href: '/products/flannels',
    buttonText: 'Shop Flannels',
    overlay: true,
  }
];

export const featuredProductSlides: SlideItem[] = [
  {
    id: 'premium-suede',
    title: 'Premium Suede Jackets',
    subtitle: 'Elevated Casual',
    description: 'Discover our signature collection of tailored suede jackets that blend classic ruggedness with modern design.',
    image: '/images/suede_jacket.png',
    href: '/products/hoodies-jackets/outerwear',
    buttonText: 'Shop Jackets',
  },
  {
    id: 'sport-tracksuits',
    title: 'Sport Tracksuit Collection',
    subtitle: 'Athleisure Couture',
    description: 'Vibrant sport tracksuits crafted with tech fleece, perfect for workouts and weekend city strolls.',
    image: '/images/tracksuit_blue.png',
    href: '/products/tracksuits/athleisure',
    buttonText: 'View Tracksuits',
  },
  {
    id: 'classic-flannels',
    title: 'Classic Flannel Shirts',
    subtitle: 'Cozy & Stylish',
    description: 'Stunning brushed cotton flannel shirts featuring classic plaid patterns and relaxed fits for everyday wear.',
    image: '/images/flannel_brown.png',
    href: '/products/flannels/casual',
    buttonText: 'Explore Flannels',
  }
];

export const testimonialSlides: SlideItem[] = [
  {
    id: 'customer-1',
    title: '"Absolutely Perfect Fit"',
    subtitle: 'Rahul Sharma, Mumbai',
    description: 'The heavyweight cotton on the hoodie is incredible. You can feel the quality in every stitch. Highly recommended!',
    image: '/images/hoodie_cargo.png',
    overlay: false,
  },
  {
    id: 'customer-2',
    title: '"Premium Streetwear"',
    subtitle: 'Rajesh Kumar, Delhi',
    description: 'Finally found a place that offers genuine high-quality tracksuits that look this stylish. The tech fleece is unmatched.',
    image: '/images/tracksuit_blue.png',
    overlay: false,
  },
  {
    id: 'customer-3',
    title: '"Perfect for Layering"',
    subtitle: 'Amit Patel, Bangalore',
    description: 'Wore their suede jacket over a hoodie and received so many compliments. The fit and finish are perfect.',
    image: '/images/suede_jacket.png',
    overlay: false,
  },
];

const sliderData = {
  heroSlides,
  featuredProductSlides,
  testimonialSlides,
};

export default sliderData;
