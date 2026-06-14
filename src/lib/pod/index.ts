import { PODProviderAdapter } from './adapter';
import { PrintfulAdapter } from './printful';
import { QikinkAdapter } from './qikink';
import { PrintroveAdapter } from './printrove';
import { SandboxAdapter } from './sandbox';

export type { PODOrderInput, PODOrderResult, PODTrackingResult, PODCancelResult, PODSyncResult } from './adapter';

export function getPODProvider(): PODProviderAdapter {
  const provider = (process.env.POD_PROVIDER || 'sandbox').toLowerCase();

  switch (provider) {
    case 'printful':
      return PrintfulAdapter;
    case 'qikink':
      return QikinkAdapter;
    case 'printrove':
      return PrintroveAdapter;
    case 'sandbox':
    default:
      return SandboxAdapter;
  }
}
