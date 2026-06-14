import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IShippingAddress {
  name: string;
  phone: string;
  addressLine: string;
  city: string;
  state: string;
  country: string;
  pincode: string;
  isDefault: boolean;
}

export interface IProfile extends Document {
  userId: string; // Linked to Supabase user ID or unique Auth UID
  name: string;
  email: string;
  phone: string;
  role: 'user' | 'admin';
  addresses: IShippingAddress[];
  loyaltyPoints: number;
  referralCode: string;
  referredBy?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ShippingAddressSchema = new Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  addressLine: { type: String, required: true },
  city: { type: String, required: true },
  state: { type: String, required: true },
  country: { type: String, default: 'India' },
  pincode: { type: String, required: true },
  isDefault: { type: Boolean, default: false },
});

const ProfileSchema: Schema = new Schema(
  {
    userId: { type: String, required: true, unique: true, index: true },
    name: { type: String, default: '' },
    email: { type: String, required: true, unique: true, index: true },
    phone: { type: String, default: '' },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    addresses: [ShippingAddressSchema],
    loyaltyPoints: { type: Number, default: 0 },
    referralCode: { type: String, unique: true, sparse: true },
    referredBy: { type: String },
  },
  {
    timestamps: true,
  }
);

export const Profile: Model<IProfile> =
  mongoose.models.Profile || mongoose.model<IProfile>('Profile', ProfileSchema);
