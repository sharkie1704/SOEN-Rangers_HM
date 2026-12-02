// Demo accounts offered as click-to-fill shortcuts on the login page.
// These mirror the accounts created by `npm run db:seed` (prisma/seed-data.ts);
// demoAccounts.test.ts fails if the two ever drift apart.
// The operator account is intentionally not listed: the instructor is given
// those credentials directly.

export const DEMO_PASSWORD = "Demo123!";

export type DemoAccountGroup = "Customers" | "Restaurants" | "Couriers";

export interface DemoAccount {
  email: string;
  label: string;
  group: DemoAccountGroup;
}

export const DEMO_ACCOUNTS: readonly DemoAccount[] = [
  { email: "customer@dessertdash.test", label: "Customer 1", group: "Customers" },
  { email: "customer2@dessertdash.test", label: "Customer 2", group: "Customers" },
  { email: "customer3@dessertdash.test", label: "Customer 3", group: "Customers" },
  { email: "customer4@dessertdash.test", label: "Customer 4", group: "Customers" },
  { email: "customer5@dessertdash.test", label: "Customer 5", group: "Customers" },
  { email: "customer6@dessertdash.test", label: "Customer 6", group: "Customers" },

  { email: "staff@dessertdash.test", label: "Brownie & Crumb", group: "Restaurants" },
  { email: "staff2@dessertdash.test", label: "Sweet Spot", group: "Restaurants" },
  { email: "staff3@dessertdash.test", label: "Maple Sweets", group: "Restaurants" },
  { email: "staff4@dessertdash.test", label: "Cake House", group: "Restaurants" },
  { email: "staff5@dessertdash.test", label: "La Crèmerie", group: "Restaurants" },
  { email: "staff6@dessertdash.test", label: "Macaron Maison", group: "Restaurants" },
  { email: "staff7@dessertdash.test", label: "The Dessert Lab", group: "Restaurants" },
  { email: "staff8@dessertdash.test", label: "Waffle & Crumb", group: "Restaurants" },

  { email: "courier@dessertdash.test", label: "Courier 1", group: "Couriers" },
  { email: "courier2@dessertdash.test", label: "Courier 2", group: "Couriers" },
  { email: "courier3@dessertdash.test", label: "Courier 3", group: "Couriers" },
  { email: "courier4@dessertdash.test", label: "Courier 4", group: "Couriers" },
];

export const DEMO_ACCOUNT_GROUPS: readonly DemoAccountGroup[] = ["Customers", "Restaurants", "Couriers"];
