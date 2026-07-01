import { ReportStatus } from '../../constants/reportStatus.js';
import { BadRequestError } from '../../errors/index.js';
import type { ReportState } from './ReportState.js';

export class SpottedState implements ReportState {
  markSpotted(): ReportStatus {
    throw new BadRequestError('Report is already spotted');
  }

  markReunited(): ReportStatus {
    return ReportStatus.REUNITED;
  }

  close(): ReportStatus {
    return ReportStatus.CLOSED;
  }
}
