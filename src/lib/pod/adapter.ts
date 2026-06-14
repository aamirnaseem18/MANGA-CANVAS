export interface PODOrderInput {
  orderId: string;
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
  items: {
    sku: string;
    quantity: number;
    size: string;
    color: string;
    price: number;
  }[];
}

export interface PODOrderResult {
  success: boolean;
  podOrderId?: string;
  error?: string;
  rawResponse?: any;
}

export interface PODTrackingResult {
  success: boolean;
  trackingNumber?: string;
  trackingUrl?: string;
  status?: string;
  error?: string;
}

export interface PODCancelResult {
  success: boolean;
  error?: string;
}

export interface PODSyncResult {
  success: boolean;
  productsSynced?: number;
  error?: string;
}

export interface PODProviderAdapter {
  createOrder: (order: PODOrderInput) => Promise<PODOrderResult>;
  trackOrder: (podOrderId: string) => Promise<PODTrackingResult>;
  cancelOrder: (podOrderId: string) => Promise<PODCancelResult>;
  syncProducts: () => Promise<PODSyncResult>;
}
