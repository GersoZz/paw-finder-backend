import { ReportStatus } from '../../constants/reportStatus.js';
import { BadRequestError } from '../../errors/index.js';
import type { ReportState } from './ReportState.js';

export class LostState implements ReportState {
  markSpotted(): ReportStatus {
    return ReportStatus.SPOTTED;
  }

  markReunited(): ReportStatus {
    throw new BadRequestError('Cannot mark as reunited: report must be spotted first');
  }

  close(): ReportStatus {
    return ReportStatus.CLOSED;
  }
}
