import { PODProviderAdapter, PODOrderInput, PODOrderResult, PODTrackingResult, PODCancelResult, PODSyncResult } from './adapter';

const PRINTROVE_API_KEY = process.env.PRINTROVE_API_KEY || '';
const PRINTROVE_API_URL = process.env.PRINTROVE_API_URL || 'https://api.printrove.com/v1';

export const PrintroveAdapter: PODProviderAdapter = {
  createOrder: async (order: PODOrderInput): Promise<PODOrderResult> => {
    if (!PRINTROVE_API_KEY) {
      return { success: false, error: 'Printrove API Key is missing.' };
    }

    try {
      const payload = {
        order_id: order.orderId,
        customer_name: order.customerName,
        customer_email: order.customerEmail,
        customer_phone: order.customerPhone,
        shipping_address: order.shippingAddress.addressLine,
        shipping_city: order.shippingAddress.city,
        shipping_state: order.shippingAddress.state,
        shipping_pincode: order.shippingAddress.pincode,
        shipping_country: order.shippingAddress.country,
        payment_mode: 'Prepaid',
        items: order.items.map((item) => ({
          sku: item.sku,
          qty: item.quantity,
        })),
      };

      const response = await fetch(`${PRINTROVE_API_URL}/orders`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${PRINTROVE_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        return {
          success: true,
          podOrderId: data.printrove_order_id || data.order_id,
          rawResponse: data,
        };
      }

      return {
        success: false,
        error: data.message || 'Printrove order creation failed.',
        rawResponse: data,
      };
    } catch (error: any) {
      return { success: false, error: error.message || 'Printrove API request failed.' };
    }
  },

  trackOrder: async (podOrderId: string): Promise<PODTrackingResult> => {
    if (!PRINTROVE_API_KEY) {
      return { success: false, error: 'Printrove API Key is missing.' };
    }

    try {
      const response = await fetch(`${PRINTROVE_API_URL}/orders/${podOrderId}/track`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${PRINTROVE_API_KEY}`,
        },
      });

      const data = await response.json();

      if (response.ok && data.success) {
        return {
          success: true,
          status: data.status,
          trackingNumber: data.awb || '',
          trackingUrl: data.tracking_url || '',
        };
      }

      return { success: false, error: data.message || 'Failed to track Printrove order.' };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  },

  cancelOrder: async (podOrderId: string): Promise<PODCancelResult> => {
    if (!PRINTROVE_API_KEY) {
      return { success: false, error: 'Printrove API Key is missing.' };
    }

    try {
      const response = await fetch(`${PRINTROVE_API_URL}/orders/${podOrderId}/cancel`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${PRINTROVE_API_KEY}`,
        },
      });

      const data = await response.json();

      if (response.ok && data.success) {
        return { success: true };
      }

      return { success: false, error: data.message || 'Failed to cancel Printrove order.' };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  },

  syncProducts: async (): Promise<PODSyncResult> => {
    if (!PRINTROVE_API_KEY) {
      return { success: false, error: 'Printrove API Key is missing.' };
    }

    try {
      const response = await fetch(`${PRINTROVE_API_URL}/products`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${PRINTROVE_API_KEY}`,
        },
      });

      const data = await response.json();

      if (response.ok && data.success) {
        return { success: true, productsSynced: data.products?.length || 0 };
      }

      return { success: false, error: data.message || 'Failed to sync Printrove products.' };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  },
};
