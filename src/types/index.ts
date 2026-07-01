import type { ZodType } from 'zod';

export type RequestSchema = {
  body?: ZodType;
  params?: ZodType;
  query?: ZodType;
};

export type RegisterDto = {
  email: string;
  password: string;
  name: string;
};

export type SafeUser = {
  id: string;
  email: string;
  name: string;
  createdAt: Date;
};

export type LoginDto = {
  email: string;
  password: string;
};

export type AuthTokenPayload = {
  id: string;
  email: string;
};

export type CreateReportDto = {
  name: string;
  species: string;
  breed?: string;
  color?: string;
  description: string;
  lat: number;
  lng: number;
};

export type ReportStatusAction = 'spotted' | 'reunited' | 'close';

export type CreateSightingDto = {
  reportId?: string;
  lat: number;
  lng: number;
  note?: string;
};

export type AlertFeedItem = {
  id: string;
  ownerId: string;
  name: string;
  species: string;
  breed: string | null;
  description: string;
  photoUrl: string;
  lat: number;
  lng: number;
  status: string;
  createdAt: Date;
  viewed: boolean;
};

export type SearchMetadata = {
  species?: string;
  breed?: string;
  color?: string;
  lat?: number;
  lng?: number;
};

export type SearchResult = {
  id: string;
  source: 'REPORT' | 'ORGANIZATION';
  name: string;
  species: string;
  breed?: string;
  description: string;
  photoUrl?: string;
  lat?: number;
  lng?: number;
  contact?: string;
};

declare global {
  namespace Express {
    interface Request {
      user?: AuthTokenPayload;
    }
  }
}
