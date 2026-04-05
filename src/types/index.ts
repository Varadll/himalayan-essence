export interface MenuItem {
  id: string;
  category_id: string;
  name: string;
  description: string;
  price: number;
  image_url: string | null;
  is_vegetarian: boolean;
  is_vegan: boolean;
  is_gluten_free: boolean;
  spice_level: number; // 0-3
  is_available: boolean;
  sort_order: number;
}

export interface MenuCategory {
  id: string;
  name: string;
  slug: string;
  sort_order: number;
  is_active: boolean;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export interface Order {
  id: string;
  order_number: string;
  user_id: string | null;
  type: "delivery" | "collection";
  status: OrderStatus;
  items: CartItem[];
  subtotal: number;
  delivery_fee: number;
  total: number;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  delivery_address: DeliveryAddress | null;
  scheduled_time: string | null;
  notes: string | null;
  stripe_payment_intent_id: string;
  payment_status: "pending" | "paid" | "refunded";
  created_at: string;
}

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "preparing"
  | "ready"
  | "out_for_delivery"
  | "delivered"
  | "collected"
  | "cancelled";

export interface DeliveryAddress {
  line1: string;
  line2?: string;
  city: string;
  eircode: string;
}

export interface Reservation {
  id: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  party_size: number;
  date: string;
  time: string;
  status: "pending" | "confirmed" | "cancelled";
  special_requests: string | null;
  created_at: string;
}
