import { describe, expect, it } from "vitest";
import { tradeInquirySchema } from "@/lib/inquiry";
import { products } from "@/lib/products";

const validInquiry = {
  full_name: "Amina Buyer",
  company_name: "Northstar Produce Ltd",
  email: "amina@example.com",
  phone: "+44 20 1234 5678",
  country: "United Kingdom",
  buyer_type: "Importer",
  product: "Banana",
  quantity: "20",
  quantity_unit: "MT",
  packaging: "Cartons",
  destination: "London",
  timeline: "Next quarter",
  message: "Please share current availability.",
};

describe("trade enquiry requirements", () => {
  it("offers the four products named in the brief", () => {
    expect(products.map((product) => product.name)).toEqual(["Banana", "Pomegranate", "Onion", "Chilli"]);
  });

  it("requires contact, buyer, and product details and rejects invalid email addresses", () => {
    expect(tradeInquirySchema.safeParse({ ...validInquiry, full_name: "" }).success).toBe(false);
    expect(tradeInquirySchema.safeParse({ ...validInquiry, email: "not-an-email" }).success).toBe(false);
    expect(tradeInquirySchema.safeParse({ ...validInquiry, buyer_type: "" }).success).toBe(false);
    expect(tradeInquirySchema.safeParse({ ...validInquiry, product: "" }).success).toBe(false);
    expect(tradeInquirySchema.safeParse(validInquiry).success).toBe(true);
  });
});