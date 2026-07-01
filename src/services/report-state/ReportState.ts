import type { ReportStatus } from '../../constants/reportStatus.js';

export interface ReportState {
  markSpotted(): ReportStatus;
  markReunited(): ReportStatus;
  close(): ReportStatus;
}
