import express from "express";
import { generateQrCode, generateRecordPDF } from "../controllers/qrController.js";

const router = express.Router();

/**
 * @route   POST /api/qr
 * @desc    Generate QR code for a health record
 * @access  Public (you can add auth later if needed)
 */
router.post("/", generateQrCode);

/**
 * @route   GET /api/qr/records/:recordId/pdf
 * @desc    Generate and return PDF for a specific record
 * @access  Public (you can add auth later if needed)
 */
router.get("/records/:recordId/pdf", generateRecordPDF);

export default router;
