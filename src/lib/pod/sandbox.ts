import { PODProviderAdapter, PODOrderInput, PODOrderResult, PODTrackingResult, PODCancelResult, PODSyncResult } from './adapter';

export const SandboxAdapter: PODProviderAdapter = {
  createOrder: async (order: PODOrderInput): Promise<PODOrderResult> => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 600));

    const mockPodId = `POD-SB-${Math.floor(100000 + Math.random() * 900000)}`;
    console.log(`[POD Sandbox] Order created successfully: ${mockPodId}`);

    return {
      success: true,
      podOrderId: mockPodId,
      rawResponse: {
        message: 'Order successfully created in POD Sandbox environment.',
        orderId: order.orderId,
        itemsCount: order.items.length,
        sandbox: true,
      },
    };
  },

  trackOrder: async (podOrderId: string): Promise<PODTrackingResult> => {
    await new Promise((resolve) => setTimeout(resolve, 300));

    const mockAWB = `AWBSB${Math.floor(1000000000 + Math.random() * 9000000000)}`;

    return {
      success: true,
      status: 'In Transit',
      trackingNumber: mockAWB,
      trackingUrl: `https://track.delhivery.com/tracking/find?awb=${mockAWB}`,
    };
  },

  cancelOrder: async (podOrderId: string): Promise<PODCancelResult> => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    console.log(`[POD Sandbox] Order ${podOrderId} cancelled successfully.`);
    return { success: true };
  },

  syncProducts: async (): Promise<PODSyncResult> => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return { success: true, productsSynced: 42 };
  },
};
