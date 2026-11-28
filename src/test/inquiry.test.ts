import { describe, expect, it } from "vitest";
import { contactEnquirySchema, tradeInquirySchema } from "@/lib/inquiry";
import { products } from "@/lib/products";

const validInquiry = {
  full_name: "Amina Buyer",
  company_name: "Northstar Produce Ltd",
  email: "amina@example.com",
  phone: "+44 20 1234 5678",
  country: "United Kingdom",
  buyer_type: "Importer",
  product: "Raw Banana",
  quantity: "20",
  quantity_unit: "MT",
  packaging: "Cartons",
  destination: "London",
  timeline: "Next quarter",
  message: "Please share current availability.",
};

describe("trade enquiry requirements", () => {
  it("offers the four products named in the brief", () => {
    expect(products.map((product) => product.name)).toEqual(["Raw Banana", "Pomegranate", "Onion", "Chilli"]);
  });

  it("requires contact, buyer, and product details and rejects invalid email addresses", () => {
    expect(tradeInquirySchema.safeParse({ ...validInquiry, full_name: "" }).success).toBe(false);
    expect(tradeInquirySchema.safeParse({ ...validInquiry, email: "not-an-email" }).success).toBe(false);
    expect(tradeInquirySchema.safeParse({ ...validInquiry, buyer_type: "" }).success).toBe(false);
    expect(tradeInquirySchema.safeParse({ ...validInquiry, product: "" }).success).toBe(false);
    expect(tradeInquirySchema.safeParse(validInquiry).success).toBe(true);
  });

  it("validates the simplified four-field contact enquiry form", () => {
    const simple = {
      full_name: "Amina Buyer",
      email: "amina@example.com",
      phone: "+44 20 1234 5678",
      message: "Interested in fresh raw green bananas.",
    };
    expect(contactEnquirySchema.safeParse(simple).success).toBe(true);
    expect(contactEnquirySchema.safeParse({ ...simple, message: "" }).success).toBe(false);
    expect(contactEnquirySchema.safeParse({ ...simple, email: "bad" }).success).toBe(false);
  });
});