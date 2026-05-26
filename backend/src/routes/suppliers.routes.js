import { Router } from "express";
import {
  createDocument,
  createEvaluation,
  createSupplier,
  getSupplierById,
  listSuppliers
} from "../controllers/suppliers.controller.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

router.get("/", asyncHandler(listSuppliers));
router.get("/:id", asyncHandler(getSupplierById));
router.post("/", asyncHandler(createSupplier));
router.post("/:id/documents", asyncHandler(createDocument));
router.post("/:id/evaluations", asyncHandler(createEvaluation));

export default router;
