export type ApplicationStatus =
  | "wished"
  | "applied"
  | "interview"
  | "offer"
  | "rejected"
  | "accepted";

export type Application = {
  id: string;
  userId?: string;
  companyName: string;
  position: string;
  location: string;
  jobUrl: string;
  salary?: number;
  note?: string;
  status: ApplicationStatus;
  applicationDate: string;
  createdAt: string;
  updatedAt: string;
};

export type ApplicationFormData = {
  companyName: string;
  position: string;
  location: string;
  jobUrl: string;
};

export type CreateApplicationData = Omit<
  Application,
  "id" | "createdAt" | "updatedAt"
>;
