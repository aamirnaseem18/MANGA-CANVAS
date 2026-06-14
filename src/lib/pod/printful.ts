import { PODProviderAdapter, PODOrderInput, PODOrderResult, PODTrackingResult, PODCancelResult, PODSyncResult } from './adapter';

const PRINTFUL_API_KEY = process.env.PRINTFUL_API_KEY || '';
const PRINTFUL_API_URL = 'https://api.printful.com';

export const PrintfulAdapter: PODProviderAdapter = {
  createOrder: async (order: PODOrderInput): Promise<PODOrderResult> => {
    if (!PRINTFUL_API_KEY) {
      return { success: false, error: 'Printful API Key is missing.' };
    }

    try {
      const payload = {
        external_id: order.orderId,
        recipient: {
          name: order.customerName,
          email: order.customerEmail,
          phone: order.customerPhone,
          address1: order.shippingAddress.addressLine,
          city: order.shippingAddress.city,
          state_code: order.shippingAddress.state,
          country_code: order.shippingAddress.country === 'India' ? 'IN' : 'US',
          zip: order.shippingAddress.pincode,
        },
        items: order.items.map((item) => ({
          sku: item.sku,
          quantity: item.quantity,
          name: `Manga Canvas Item - SKU: ${item.sku}`,
          retail_price: item.price.toString(),
        })),
      };

      const response = await fetch(`${PRINTFUL_API_URL}/orders`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${PRINTFUL_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok && data.result) {
        return {
          success: true,
          podOrderId: data.result.id.toString(),
          rawResponse: data.result,
        };
      }

      return {
        success: false,
        error: data.error?.message || 'Printful order creation failed.',
        rawResponse: data,
      };
    } catch (error: any) {
      return { success: false, error: error.message || 'Internal error in Printful integration.' };
    }
  },

  trackOrder: async (podOrderId: string): Promise<PODTrackingResult> => {
    if (!PRINTFUL_API_KEY) {
      return { success: false, error: 'Printful API Key is missing.' };
    }

    try {
      const response = await fetch(`${PRINTFUL_API_URL}/orders/${podOrderId}`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${PRINTFUL_API_KEY}`,
        },
      });

      const data = await response.json();

      if (response.ok && data.result) {
        const result = data.result;
        const tracking = result.shipments?.[0];
        return {
          success: true,
          status: result.status,
          trackingNumber: tracking?.tracking_number || '',
          trackingUrl: tracking?.tracking_url || '',
        };
      }

      return { success: false, error: data.error?.message || 'Failed to fetch Printful order tracking.' };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  },

  cancelOrder: async (podOrderId: string): Promise<PODCancelResult> => {
    if (!PRINTFUL_API_KEY) {
      return { success: false, error: 'Printful API Key is missing.' };
    }

    try {
      const response = await fetch(`${PRINTFUL_API_URL}/orders/${podOrderId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${PRINTFUL_API_KEY}`,
        },
      });

      const data = await response.json();

      if (response.ok) {
        return { success: true };
      }

      return { success: false, error: data.error?.message || 'Failed to cancel Printful order.' };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  },

  syncProducts: async (): Promise<PODSyncResult> => {
    if (!PRINTFUL_API_KEY) {
      return { success: false, error: 'Printful API Key is missing.' };
    }

    try {
      const response = await fetch(`${PRINTFUL_API_URL}/store/products`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${PRINTFUL_API_KEY}`,
        },
      });

      const data = await response.json();

      if (response.ok && data.result) {
        return { success: true, productsSynced: data.result.length };
      }

      return { success: false, error: data.error?.message || 'Failed to sync Printful products.' };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  },
};
