import { Router } from "express";
import suppliersRoutes from "./suppliers.routes.js";
import dashboardRoutes from "./dashboard.routes.js";

const router = Router();

router.get("/health", (req, res) => {
  res.json({
    status: "ok",
    app: "Fornecedor 360 API"
  });
});

router.use("/suppliers", suppliersRoutes);
router.use("/dashboard", dashboardRoutes);

export default router;
