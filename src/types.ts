export interface Product {
  id: number;
  category_id: number;
  category_name?: string;
  name: string;
  description: string;
  price: number;
  unit: string;
  stock_quantity: number;
  image: string;
  status: 'active' | 'inactive';
}

export interface Category {
  id: number;
  name: string;
  description: string;
  image?: string;
  product_count?: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface User {
  id: number;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  city?: string;
  created_at?: string;
}

export interface Order {
  id: number;
  customer_id?: number;
  customer_name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  notes?: string;
  total_amount: number;
  status: 'Pending' | 'Confirmed' | 'Processing' | 'Completed' | 'Cancelled';
  created_at: string;
  items: {
    product_name: string;
    quantity: number;
    price: number;
  }[];
}

export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  phone: string;
  message: string;
  status: 'read' | 'unread';
  created_at: string;
}

export interface GalleryItem {
  id: number;
  title: string;
  image: string;
  category?: string;
  description?: string;
  created_at: string;
}
