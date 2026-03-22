// Product types
export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  categorySlug: string;
  price: number;
  originalPrice?: number;
  discountPercent?: number;
  weight: string;
  rating: number;
  reviewCount: number;
  badge?: string;
  gradient: string;
  emoji: string;
  tags: string[];
  inStock: boolean;
  isOrganic?: boolean;
  isVegan?: boolean;
  isGlutenFree?: boolean;
}

// Category types
export interface Category {
  id: string;
  name: string;
  slug: string;
  emoji: string;
  itemCount: number;
  color: string;
}

// Testimonial types
export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  quote: string;
  initials: string;
  avatarColor: string;
}

// Cart types
export interface CartItem {
  product: Product;
  quantity: number;
}
