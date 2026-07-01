import type { ReportStatus } from '../../constants/reportStatus.js';
import { BadRequestError } from '../../errors/index.js';
import type { ReportState } from './ReportState.js';

export class ClosedState implements ReportState {
  markSpotted(): ReportStatus {
    throw new BadRequestError('Report is closed: no further transitions allowed');
  }

  markReunited(): ReportStatus {
    throw new BadRequestError('Report is closed: no further transitions allowed');
  }

  close(): ReportStatus {
    throw new BadRequestError('Report is already closed');
  }
}
