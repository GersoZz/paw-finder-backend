import { prisma } from '../config/prisma.js';
import { ReportStatus } from '../constants/reportStatus.js';
import type { AlertView, PetReport } from '../generated/prisma/client.js';

export function listActiveReportsWithViews(userId: string): Promise<
  (PetReport & { alertViews: AlertView[] })[]
> {
  return prisma.petReport.findMany({
    where: { status: { in: [ReportStatus.LOST, ReportStatus.SPOTTED] } },
    orderBy: { createdAt: 'desc' },
    include: { alertViews: { where: { userId } } },
  });
}

export function markViewed(userId: string, reportId: string): Promise<AlertView> {
  return prisma.alertView.upsert({
    where: { userId_reportId: { userId, reportId } },
    create: { userId, reportId },
    update: { viewedAt: new Date() },
  });
}
