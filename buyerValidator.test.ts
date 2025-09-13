import { buyerSchema } from "../lib/validators/buyer";

test("budgetMax must be >= budgetMin", () => {
  const result = buyerSchema.safeParse({
    fullName: "Test User",
    phone: "1234567890",
    city: "Chandigarh",
    propertyType: "Plot",
    purpose: "Buy",
    timeline: "0-3m",
    source: "Website",
    budgetMin: 100,
    budgetMax: 50,
  });
  expect(result.success).toBe(false);
});
