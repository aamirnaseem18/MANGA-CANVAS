import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IOrderItem {
  productId: string;
  name: string;
  image: string;
  quantity: number;
  size: string;
  color: string;
  priceAtPurchase: number;
}

export interface IOrder extends Document {
  userId?: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: {
    name: string;
    phone: string;
    addressLine: string;
    city: string;
    state: string;
    country: string;
    pincode: string;
  };
  orderNotes?: string;
  items: IOrderItem[];
  subtotal: number;
  discount: number;
  shippingFee: number;
  totalAmount: number;
  paymentMethod: string;
  paymentStatus: 'pending' | 'paid' | 'failed';
  paymentId?: string; // Razorpay payment ID
  razorpayOrderId?: string; // Razorpay order ID
  orderStatus: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  podProvider?: 'qikink' | 'printrove' | 'printful' | 'sandbox';
  podOrderId?: string;
  trackingNumber?: string;
  trackingUrl?: string;
  couponCode?: string;
  createdAt: Date;
  updatedAt: Date;
}

const OrderItemSchema = new Schema({
  productId: { type: String, required: true },
  name: { type: String, required: true },
  image: { type: String, required: true },
  quantity: { type: Number, required: true, min: 1 },
  size: { type: String, required: true },
  color: { type: String, required: true },
  priceAtPurchase: { type: Number, required: true },
});

const OrderSchema: Schema = new Schema(
  {
    userId: { type: String, index: true },
    customerName: { type: String, required: true },
    customerEmail: { type: String, required: true, index: true },
    customerPhone: { type: String, required: true },
    shippingAddress: {
      name: { type: String, required: true },
      phone: { type: String, required: true },
      addressLine: { type: String, required: true },
      city: { type: String, required: true },
      state: { type: String, required: true },
      country: { type: String, default: 'India' },
      pincode: { type: String, required: true },
    },
    orderNotes: { type: String },
    items: [OrderItemSchema],
    subtotal: { type: Number, required: true },
    discount: { type: Number, default: 0 },
    shippingFee: { type: Number, default: 0 },
    totalAmount: { type: Number, required: true },
    paymentMethod: { type: String, default: 'razorpay' },
    paymentStatus: {
      type: String,
      enum: ['pending', 'paid', 'failed'],
      default: 'pending',
      index: true,
    },
    paymentId: { type: String },
    razorpayOrderId: { type: String, index: true },
    orderStatus: {
      type: String,
      enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'],
      default: 'pending',
      index: true,
    },
    podProvider: { type: String, enum: ['qikink', 'printrove', 'printful', 'sandbox'] },
    podOrderId: { type: String },
    trackingNumber: { type: String },
    trackingUrl: { type: String },
    couponCode: { type: String },
  },
  {
    timestamps: true,
  }
);

export const Order: Model<IOrder> =
  mongoose.models.Order || mongoose.model<IOrder>('Order', OrderSchema);
