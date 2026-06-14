import { PODProviderAdapter, PODOrderInput, PODOrderResult, PODTrackingResult, PODCancelResult, PODSyncResult } from './adapter';

const QIKINK_API_KEY = process.env.QIKINK_API_KEY || '';
const QIKINK_API_URL = process.env.QIKINK_API_URL || 'https://api.qikink.com/v1';

export const QikinkAdapter: PODProviderAdapter = {
  createOrder: async (order: PODOrderInput): Promise<PODOrderResult> => {
    if (!QIKINK_API_KEY) {
      return { success: false, error: 'Qikink API Key is missing.' };
    }

    try {
      const payload = {
        order_number: order.orderId,
        payment_method: 'prepaid',
        shipping_name: order.shippingAddress.name,
        shipping_phone: order.shippingAddress.phone,
        shipping_address: order.shippingAddress.addressLine,
        shipping_city: order.shippingAddress.city,
        shipping_state: order.shippingAddress.state,
        shipping_pincode: order.shippingAddress.pincode,
        shipping_country: order.shippingAddress.country,
        items: order.items.map((item) => ({
          sku: item.sku,
          quantity: item.quantity,
          size: item.size,
          color: item.color,
        })),
      };

      const response = await fetch(`${QIKINK_API_URL}/orders/create`, {
        method: 'POST',
        headers: {
          'X-Qikink-API-Key': QIKINK_API_KEY,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok && data.status === 'success') {
        return {
          success: true,
          podOrderId: data.order_id || data.qikink_order_number,
          rawResponse: data,
        };
      }

      return {
        success: false,
        error: data.message || 'Qikink order creation failed.',
        rawResponse: data,
      };
    } catch (error: any) {
      return { success: false, error: error.message || 'Qikink API request failed.' };
    }
  },

  trackOrder: async (podOrderId: string): Promise<PODTrackingResult> => {
    if (!QIKINK_API_KEY) {
      return { success: false, error: 'Qikink API Key is missing.' };
    }

    try {
      const response = await fetch(`${QIKINK_API_URL}/orders/track?order_id=${podOrderId}`, {
        method: 'GET',
        headers: {
          'X-Qikink-API-Key': QIKINK_API_KEY,
        },
      });

      const data = await response.json();

      if (response.ok && data.status === 'success') {
        return {
          success: true,
          status: data.order_status,
          trackingNumber: data.awb_number || '',
          trackingUrl: data.tracking_url || '',
        };
      }

      return { success: false, error: data.message || 'Failed to track Qikink order.' };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  },

  cancelOrder: async (podOrderId: string): Promise<PODCancelResult> => {
    if (!QIKINK_API_KEY) {
      return { success: false, error: 'Qikink API Key is missing.' };
    }

    try {
      const response = await fetch(`${QIKINK_API_URL}/orders/cancel`, {
        method: 'POST',
        headers: {
          'X-Qikink-API-Key': QIKINK_API_KEY,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ order_id: podOrderId }),
      });

      const data = await response.json();

      if (response.ok && data.status === 'success') {
        return { success: true };
      }

      return { success: false, error: data.message || 'Failed to cancel Qikink order.' };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  },

  syncProducts: async (): Promise<PODSyncResult> => {
    if (!QIKINK_API_KEY) {
      return { success: false, error: 'Qikink API Key is missing.' };
    }

    try {
      const response = await fetch(`${QIKINK_API_URL}/products/list`, {
        method: 'GET',
        headers: {
          'X-Qikink-API-Key': QIKINK_API_KEY,
        },
      });

      const data = await response.json();

      if (response.ok && data.status === 'success') {
        return { success: true, productsSynced: data.products?.length || 0 };
      }

      return { success: false, error: data.message || 'Failed to sync Qikink products.' };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  },
};
