import { z } from "zod";
import { PRODUCT_OPTIONS } from "@/lib/products";

export const BUYER_TYPES = ["Importer", "Wholesaler", "Distributor", "Retailer", "Other"] as const;
export const QUANTITY_UNITS = ["KG", "MT", "Containers", "Other"] as const;

const optionalText = (max: number) => z.string().trim().max(max).optional().transform((value) => value || null);

export const contactEnquirySchema = z.object({
  full_name: z.string().trim().min(1, "Please enter your name").max(120),
  email: z.string().trim().email("Please enter a valid email address").max(255),
  phone: z.string().trim().regex(/^\+?[0-9\s\-()]{5,30}$/, "Please enter a valid phone number"),
  message: z.string().trim().min(1, "Please enter your message").max(2000),
});

export const tradeInquirySchema = z.object({
  full_name: z.string().trim().min(1, "Please enter your full name").max(120),
  company_name: z.string().trim().min(1, "Please enter your company name").max(160),
  email: z.string().trim().email("Please enter a valid business email").max(255),
  phone: z.string().trim().regex(/^\+?[0-9\s\-()]{5,30}$/, "Please enter a valid phone number with country code"),
  country: z.string().trim().min(1, "Please enter your country").max(80),
  buyer_type: z.enum(BUYER_TYPES, { message: "Please select a buyer type" }),
  product: z.enum(PRODUCT_OPTIONS, { message: "Please select a product" }),
  quantity: optionalText(60),
  quantity_unit: z.enum(QUANTITY_UNITS).optional().or(z.literal("")).transform((value) => value || null),
  packaging: optionalText(500),
  destination: optionalText(160),
  timeline: optionalText(120),
  message: optionalText(2000),
});
