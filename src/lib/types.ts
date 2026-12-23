import type { Product } from "@prisma/client";

export type ProductView = Omit<Product, "createdAt" | "updatedAt"> & {
  createdAt: string;
  updatedAt: string;
  image?: string | null;
};

export type ReviewReplyView = {
  id: string;
  authorName: string;
  role: string;
  body: string;
  createdAt: string;
};

export type ReviewView = {
  id: string;
  productId: string | null;
  bookTitle: string | null;
  bookPublisher: string | null;
  summary: string | null;
  authorName: string;
  body: string;
  rating: number;
  likes: number;
  isApproved: boolean;
  isFeatured: boolean;
  createdAt: string;
  replies: ReviewReplyView[];
};

export type FunnelOption = {
  value: string;
  label: string;
  count: number;
};

export type FunnelGroup = {
  key: string;
  label: string;
  options: FunnelOption[];
};

export type CartItem = {
  id: string;
  slug: string;
  name: string;
  price: number;
  compareAtPrice?: number | null;
  quantity: number;
  tone: string;
  pattern: string;
  type: string;
  brand?: string | null;
  purpose?: string | null;
};

export type WishlistItem = {
  id: string;
  slug: string;
  name: string;
  price: number;
  tone: string;
  pattern: string;
  type: string;
  brand?: string | null;
  purpose?: string | null;
  note: string;
};

export type SessionUser = {
  id: string;
  name: string;
  email: string;
  role: "admin" | "accountant";
};

export type OrderItemView = {
  id: string;
  productId: string | null;
  name: string;
  slug: string;
  price: number;
  cost: number;
  quantity: number;
  tone: string;
  pattern: string;
};

export type OrderView = {
  id: string;
  code: string;
  customerName: string;
  phone: string;
  email: string | null;
  province: string;
  city: string;
  address: string;
  postalCode: string | null;
  note: string | null;
  shippingMethod: string;
  shippingCost: number;
  subtotal: number;
  discount: number;
  total: number;
  couponCode: string | null;
  paymentMethod: string;
  paymentStatus: string;
  paymentRef: string | null;
  status: string;
  createdAt: string;
  updatedAt: string;
  items: OrderItemView[];
};

export type CouponResult = {
  code: string;
  percent: number;
  discount: number;
  maxDiscount: number | null;
  minSubtotal: number | null;
};

export type ProductQuery = {
  type?: string;
  q?: string;
  grade?: string[];
  field?: string[];
  subject?: string[];
  resourceType?: string[];
  publisher?: string[];
  genre?: string[];
  author?: string[];
  translationType?: string[];
  mood?: string[];
  brand?: string[];
  purpose?: string[];
  tipSize?: string[];
  inkType?: string[];
  paperWeight?: string[];
  minPrice?: number;
  maxPrice?: number;
  onSale?: boolean;
  inStock?: boolean;
  sort?: string;
  page?: number;
  limit?: number;
};