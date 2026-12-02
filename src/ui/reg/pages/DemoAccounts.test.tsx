import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { users } from "../../../../prisma/seed-data";
import DemoAccounts from "./DemoAccounts";
import { DEMO_ACCOUNTS, DEMO_PASSWORD } from "./demoAccountData";

describe("demo accounts", () => {
  it("only lists accounts that exist in the seed data with the shared demo password", () => {
    for (const account of DEMO_ACCOUNTS) {
      const seeded = users.find((user) => user.email === account.email);
      expect(seeded, `${account.email} missing from seed data`).toBeDefined();
      expect(seeded?.password).toBe(DEMO_PASSWORD);
    }
  });

  it("groups accounts under the matching seeded role", () => {
    const roleByGroup = { Customers: "CUSTOMER", Restaurants: "RESTAURANT", Couriers: "COURIER" } as const;
    for (const account of DEMO_ACCOUNTS) {
      const seeded = users.find((user) => user.email === account.email);
      expect(seeded?.role).toBe(roleByGroup[account.group]);
    }
  });

  it("never exposes the operator account as a shortcut", () => {
    expect(DEMO_ACCOUNTS.some((account) => account.email.startsWith("operator"))).toBe(false);
  });

  it("renders one button per account", () => {
    const html = renderToStaticMarkup(createElement(DemoAccounts, { onSelect: () => {} }));
    expect(html.match(/<button/g)).toHaveLength(DEMO_ACCOUNTS.length);
    expect(html).toContain("Brownie &amp; Crumb");
  });
});
