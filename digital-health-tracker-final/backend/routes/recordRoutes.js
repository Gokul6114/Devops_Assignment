// backend/routes/recordRoutes.js
import express from "express";
import multer from "multer";
import {
  createRecord,
  getRecords,
  getRecordById,
  generateRecordPdf,
} from "../controllers/recordController.js";

const router = express.Router();

// Multer config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // store in /uploads
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// @route   POST /api/records
// @desc    Create a new record (with optional files)
router.post(
  "/",
  upload.fields([
    { name: "testFile", maxCount: 1 },
    { name: "prescriptionFile", maxCount: 1 },
  ]),
  createRecord
);

// @route   GET /api/records
router.get("/", getRecords);

// @route   GET /api/records/:id
router.get("/:id", getRecordById);

// @route   GET /api/records/:id/pdf
router.get("/:id/pdf", generateRecordPdf);

export default router;
