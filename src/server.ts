import { PrismaCourierHistoryRepository } from "./technical-services/dlv/PrismaCourierHistoryRepository";
// For Node
import "dotenv/config";
import express from "express";
import fs from "node:fs";
import path from "node:path";
import { createApp } from "./app";
import { PrismaUserRepository } from "./technical-services/reg/PrismaUserRepository";
import { BcryptPasswordHasher } from "./technical-services/reg/BcryptPasswordHasher";
import { JwtSessionTokenService } from "./technical-services/reg/JwtSessionTokenService";
import { PrismaRestaurantReadRepository } from "./technical-services/ord/PrismaRestaurantReadRepository";
import { PrismaMenuRepository } from "./technical-services/ord/PrismaMenuRepository";
import { PrismaRestaurantStatusRepository } from "./technical-services/ord/PrismaRestaurantStatusRepository";
import { PrismaOrderRepository } from "./technical-services/ord/PrismaOrderRepository";
import { PrismaMenuCatalog } from "./technical-services/ord/PrismaMenuCatalog";
import { PrismaPricingSettingsRepository } from "./technical-services/prc/PrismaPricingSettingsRepository";
import { ConfigPromoRepository } from "./technical-services/promo/ConfigPromoRepository";
import { PrismaCourierAvailabilityRepository } from "./technical-services/dlv/PrismaCourierAvailabilityRepository";
import { PrismaAssignmentRepository } from "./technical-services/dlv/PrismaAssignmentRepository";
import { PrismaDispatchRepository } from "./technical-services/dlv/PrismaDispatchRepository";
import { PrismaDispatchQueueRepository } from "./technical-services/dlv/PrismaDispatchQueueRepository";
import { PrismaOrderSummaryRepository } from "./technical-services/prc/PrismaOrderSummaryRepository";
import { PrismaLedgerRepository } from "./technical-services/prc/PrismaLedgerRepository";
import { resetDatabase } from "./technical-services/db/ResetDatabase";
import { loadRatingConfig } from "./technical-services/rvw/rating-config";
import { PrismaRatingRepository } from "./technical-services/rvw/PrismaRatingRepository";
import { loadPricingConfig } from "../prisma/pricing-config";

const { rating: ratingScale } = await loadRatingConfig();
const pricingConfig = await loadPricingConfig();

const app = createApp({
  users: new PrismaUserRepository(),
  hasher: new BcryptPasswordHasher(),
  tokens: new JwtSessionTokenService(process.env.JWT_SECRET ?? ""),
  restaurants: new PrismaRestaurantReadRepository(),
  menu: new PrismaMenuRepository(),
  restaurantStatus: new PrismaRestaurantStatusRepository(),
  orders: new PrismaOrderRepository(),
  orderMenu: new PrismaMenuCatalog(),
  pricing: new PrismaPricingSettingsRepository(),
  ratings: { repository: new PrismaRatingRepository(), scale: ratingScale },
  promos: new ConfigPromoRepository(pricingConfig.promos),
  courierHistory: new PrismaCourierHistoryRepository(),
  orderSummaries: new PrismaOrderSummaryRepository(),
  ledger: new PrismaLedgerRepository(),
  couriers: new PrismaCourierAvailabilityRepository(),
  assignments: new PrismaAssignmentRepository(),
  dispatch: new PrismaDispatchRepository(),
  dispatchQueue: new PrismaDispatchQueueRepository(),
  resetDatabase,
});

const distDir = path.resolve(process.cwd(), "dist");
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.use((req, res, next) => {
    if (req.method !== "GET" || req.path.startsWith("/api")) return next();
    res.sendFile(path.join(distDir, "index.html"));
  });
}

const PORT = Number(process.env.PORT ?? 3000);
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
