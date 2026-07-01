import type { ReportStatus } from '../../constants/reportStatus.js';
import { BadRequestError } from '../../errors/index.js';
import type { ReportState } from './ReportState.js';

export class ReunitedState implements ReportState {
  markSpotted(): ReportStatus {
    throw new BadRequestError('Report is already reunited: no further transitions allowed');
  }

  markReunited(): ReportStatus {
    throw new BadRequestError('Report is already reunited');
  }

  close(): ReportStatus {
    throw new BadRequestError('Report is already reunited: no further transitions allowed');
  }
}
