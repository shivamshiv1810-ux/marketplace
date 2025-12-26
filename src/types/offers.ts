export type OfferStatus = "pending" | "accepted" | "declined";

export interface OfferData extends Record<string, unknown> {
  id: number;
  projectName: string;
  customer: string;
  offerPrice: string;
  status: OfferStatus;
  date: string;
}

