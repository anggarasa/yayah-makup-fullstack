import { Router } from "express";
import { z } from "zod";
import { AppError } from "../utils/errors.js";
import { requireAuth } from "../middleware/auth.js";
import {
  createInquiry,
  createScheduleRequest,
  inquiries,
  packages,
  portfolio,
  scheduleRequests,
  serviceAreas,
  services,
  testimonials,
} from "../data/yayah-makeup.js";

export const yayahRouter = Router();

const inquirySchema = z.object({
  packageId: z.string().min(1),
  coupleName: z.string().trim().min(2).max(120),
  eventDate: z.string().min(1),
  area: z.enum(["Subang", "Purwakarta", "Karawang"]),
  contact: z.string().trim().min(8).max(30),
  notes: z.string().trim().max(1000).default(""),
});

const scheduleSchema = z.object({
  requestedDate: z.string().min(1),
  note: z.string().trim().max(500).default(""),
});

const inquiryStatusSchema = z.object({ status: z.enum(["NEW", "CONTACTED", "NEGOTIATION", "BOOKED", "REJECTED", "CANCELLED"]) });
const scheduleStatusSchema = z.object({ status: z.enum(["PENDING", "CONFIRMED", "DECLINED"]) });

function requireAdmin(req: Parameters<typeof requireAuth>[0]) {
  if (req.user?.role !== "ADMIN") throw AppError.forbidden("Admin access required");
}

yayahRouter.get("/services", (_req, res) => res.json({ data: services.filter((item) => item.published) }));
yayahRouter.get("/packages", (_req, res) => res.json({ data: packages.filter((item) => item.published) }));
yayahRouter.get("/packages/:id", (req, res, next) => {
  const item = packages.find((entry) => entry.id === req.params.id && entry.published);
  if (!item) return next(AppError.notFound("Package not found"));
  return res.json(item);
});
yayahRouter.get("/portfolio", (_req, res) => res.json({ data: portfolio }));
yayahRouter.get("/testimonials", (_req, res) => res.json({ data: testimonials.filter((item) => item.published) }));
yayahRouter.get("/service-areas", (_req, res) => res.json({ data: serviceAreas }));

yayahRouter.post("/inquiries", requireAuth, (req, res, next) => {
  const parsed = inquirySchema.safeParse(req.body);
  if (!parsed.success) return next(AppError.badRequest("Invalid inquiry", parsed.error.flatten()));
  const packageExists = packages.some((item) => item.id === parsed.data.packageId && item.published);
  if (!packageExists) return next(AppError.badRequest("Selected package is not available"));
  const inquiry = createInquiry({ ...parsed.data, userId: req.user!.sub });
  return res.status(201).json(inquiry);
});

yayahRouter.get("/inquiries/mine", requireAuth, (req, res) => {
  res.json({ data: inquiries.filter((item) => item.userId === req.user!.sub) });
});

yayahRouter.get("/inquiries/:id", requireAuth, (req, res, next) => {
  const inquiry = inquiries.find((item) => item.id === req.params.id);
  if (!inquiry || (inquiry.userId !== req.user!.sub && req.user!.role !== "ADMIN")) {
    return next(AppError.notFound("Inquiry not found"));
  }
  return res.json({ inquiry, scheduleRequests: scheduleRequests.filter((item) => item.inquiryId === inquiry.id) });
});

yayahRouter.post("/inquiries/:id/schedule-requests", requireAuth, (req, res, next) => {
  const inquiry = inquiries.find((item) => item.id === req.params.id && item.userId === req.user!.sub);
  if (!inquiry) return next(AppError.notFound("Inquiry not found"));
  const parsed = scheduleSchema.safeParse(req.body);
  if (!parsed.success) return next(AppError.badRequest("Invalid schedule request", parsed.error.flatten()));
  return res.status(201).json(createScheduleRequest({ ...parsed.data, inquiryId: inquiry.id, userId: req.user!.sub }));
});

yayahRouter.get("/admin/inquiries", requireAuth, (req, res, next) => {
  try { requireAdmin(req); return res.json({ data: inquiries, scheduleRequests }); } catch (error) { return next(error); }
});

yayahRouter.patch("/admin/inquiries/:id/status", requireAuth, (req, res, next) => {
  try {
    requireAdmin(req);
    const status = inquiryStatusSchema.safeParse(req.body);
    if (!status.success) return next(AppError.badRequest("Invalid inquiry status"));
    const inquiry = inquiries.find((item) => item.id === req.params.id);
    if (!inquiry) return next(AppError.notFound("Inquiry not found"));
    inquiry.status = status.data.status;
    inquiry.updatedAt = new Date().toISOString();
    return res.json(inquiry);
  } catch (error) { return next(error); }
});

yayahRouter.patch("/admin/schedule-requests/:id", requireAuth, (req, res, next) => {
  try {
    requireAdmin(req);
    const status = scheduleStatusSchema.safeParse(req.body);
    if (!status.success) return next(AppError.badRequest("Invalid schedule status"));
    const request = scheduleRequests.find((item) => item.id === req.params.id);
    if (!request) return next(AppError.notFound("Schedule request not found"));
    request.status = status.data.status;
    return res.json(request);
  } catch (error) { return next(error); }
});





