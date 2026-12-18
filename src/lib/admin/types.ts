import type {
  EnquiryStatus,
  OrderStatus,
  PaymentStatus,
  ProductStatus,
} from "./constants";

export interface ProductImage {
  url: string;
  fileId: string;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  tagline?: string | null;
  hide_if_empty?: boolean;
  image_url: string | null;
  image_file_id: string | null;
  sort_order: number;
  created_at: string;
}

export interface Product {
  id: string;
  code: string;
  name: string;
  category_id: string | null;
  /** Other categories the product is also listed under. */
  extra_category_ids?: string[];
  dosage_form: string | null;
  pack_size: string | null;
  compliance: string | null;
  description: string | null;
  price: number | null;
  stock: number;
  low_stock_threshold: number;
  status: ProductStatus;
  featured: boolean;
  images: ProductImage[];
  sizes: string[];
  highlights: string[];
  extra_details: { label: string; value: string }[];
  created_at: string;
  updated_at: string;
}

export interface Order {
  id: string;
  order_no: number;
  customer_name: string;
  customer_phone: string | null;
  customer_email: string | null;
  shipping_address: string | null;
  status: OrderStatus;
  payment_status: PaymentStatus;
  payment_method: string | null;
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string | null;
  product_name: string;
  product_code: string;
  unit_price: number;
  quantity: number;
  line_total: number;
}

export interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  topic: string | null;
  message: string;
  status: EnquiryStatus;
  created_at: string;
}

export const orderLabel = (n: number) => `MRX-${n}`;
