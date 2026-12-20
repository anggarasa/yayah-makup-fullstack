import { randomUUID } from "node:crypto";

export type InquiryStatus =
  | "NEW"
  | "CONTACTED"
  | "NEGOTIATION"
  | "BOOKED"
  | "REJECTED"
  | "CANCELLED";

export type ScheduleStatus = "PENDING" | "CONFIRMED" | "DECLINED";

export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  icon: string;
  published: boolean;
}

export interface PackageItem {
  id: string;
  name: string;
  description: string;
  price: number;
  features: string[];
  featured: boolean;
  published: boolean;
}

export interface Inquiry {
  id: string;
  userId: string;
  packageId: string;
  coupleName: string;
  eventDate: string;
  area: string;
  contact: string;
  notes: string;
  status: InquiryStatus;
  createdAt: string;
  updatedAt: string;
}

export interface ScheduleRequest {
  id: string;
  inquiryId: string;
  userId: string;
  requestedDate: string;
  note: string;
  status: ScheduleStatus;
  createdAt: string;
}

export const services: ServiceItem[] = [
  {
    id: "bridal-makeup",
    name: "Bridal Makeup",
    description:
      "Rias pengantin yang menonjolkan kecantikan alami dan tetap nyaman sepanjang acara.",
    icon: "✦",
    published: true,
  },
  {
    id: "wedding-organizer",
    name: "Wedding Organizer",
    description:
      "Koordinasi detail acara dari persiapan hingga selesai dengan tim yang tenang dan sigap.",
    icon: "◇",
    published: true,
  },
  {
    id: "family-guest",
    name: "Family & Guest",
    description:
      "Layanan makeup untuk ibu, bridesmaid, dan keluarga inti agar semua tampil harmonis.",
    icon: "♡",
    published: true,
  },
];

export const packages: PackageItem[] = [
  {
    id: "akad-suci",
    name: "Akad Suci",
    description: "Rias dan busana untuk momen akad yang khidmat.",
    price: 3500000,
    features: ["Makeup akad", "Hijab styling", "Touch up 3 jam"],
    featured: false,
    published: true,
  },
  {
    id: "sang-pengantin",
    name: "Sang Pengantin",
    description: "Paket lengkap untuk akad dan resepsi dalam satu hari.",
    price: 7500000,
    features: ["Makeup akad & resepsi", "2 look busana", "Touch up seharian"],
    featured: true,
    published: true,
  },
  {
    id: "wedding-signature",
    name: "Wedding Signature",
    description: "Pendampingan premium untuk pernikahan yang tak terlupakan.",
    price: 12500000,
    features: ["Makeup 2 hari", "3 look busana", "Team touch up & family"],
    featured: false,
    published: true,
  },
];

export const portfolio = [
  { id: "portfolio-1", title: "Bridal look", category: "Bridal", image: "#ead9bb" },
  { id: "portfolio-2", title: "Golden hour", category: "Bridal", image: "#b89568" },
  { id: "portfolio-3", title: "Classic bride", category: "Bridal", image: "#bd8f77" },
];

export const testimonials = [
  {
    id: "testimonial-1",
    name: "Rani & Fajar",
    location: "Subang",
    quote: "Hasil makeup-nya halus dan tahan sampai malam. Tim Yayah juga sangat membantu dari awal.",
    published: true,
  },
  {
    id: "testimonial-2",
    name: "Nisa & Dimas",
    location: "Purwakarta",
    quote: "Komunikasinya mudah, jadwal rapi, dan kami bisa menikmati hari pernikahan tanpa khawatir.",
    published: true,
  },
];

export const serviceAreas = ["Subang", "Purwakarta", "Karawang"];
export const inquiries: Inquiry[] = [];
export const scheduleRequests: ScheduleRequest[] = [];

export function createInquiry(input: Omit<Inquiry, "id" | "status" | "createdAt" | "updatedAt">) {
  const now = new Date().toISOString();
  const inquiry: Inquiry = { ...input, id: randomUUID(), status: "NEW", createdAt: now, updatedAt: now };
  inquiries.unshift(inquiry);
  return inquiry;
}

export function createScheduleRequest(input: Omit<ScheduleRequest, "id" | "status" | "createdAt">) {
  const request: ScheduleRequest = {
    ...input,
    id: randomUUID(),
    status: "PENDING",
    createdAt: new Date().toISOString(),
  };
  scheduleRequests.unshift(request);
  return request;
}
