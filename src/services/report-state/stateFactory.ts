import { ReportStatus } from '../../constants/reportStatus.js';
import { ClosedState } from './ClosedState.js';
import { LostState } from './LostState.js';
import type { ReportState } from './ReportState.js';
import { ReunitedState } from './ReunitedState.js';
import { SpottedState } from './SpottedState.js';

export function stateFactory(status: ReportStatus): ReportState {
  switch (status) {
    case ReportStatus.LOST:
      return new LostState();
    case ReportStatus.SPOTTED:
      return new SpottedState();
    case ReportStatus.REUNITED:
      return new ReunitedState();
    case ReportStatus.CLOSED:
      return new ClosedState();
  }
}
