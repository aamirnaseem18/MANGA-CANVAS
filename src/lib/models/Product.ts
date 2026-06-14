import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IProduct extends Document {
  sku: string;
  name: string;
  description: string;
  price: number;
  category: 'shonen' | 'seinen' | 'cyberpunk' | 'retro-manga' | 'kawaii-chibi';
  images: string[];
  sizes: string[];
  colors: string[];
  inventory: number;
  isBestseller: boolean;
  isTrending: boolean;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema: Schema = new Schema(
  {
    sku: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    category: {
      type: String,
      required: true,
      enum: ['shonen', 'seinen', 'cyberpunk', 'retro-manga', 'kawaii-chibi'],
      index: true,
    },
    images: { type: [String], required: true },
    sizes: { type: [String], default: ['S', 'M', 'L', 'XL', 'XXL'] },
    colors: { type: [String], default: ['Black', 'White', 'Electric Blue', 'Gray'] },
    inventory: { type: Number, default: 100 },
    isBestseller: { type: Boolean, default: false, index: true },
    isTrending: { type: Boolean, default: false, index: true },
    active: { type: Boolean, default: true },
  },
  {
    timestamps: true,
  }
);

export const Product: Model<IProduct> =
  mongoose.models.Product || mongoose.model<IProduct>('Product', ProductSchema);
