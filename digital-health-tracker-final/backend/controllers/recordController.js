// backend/controllers/recordController.js
import Record from "../models/Record.js";
import { generatePDF } from "../utils/pdfGenerator.js";

// Create new health record (with files)
export const createRecord = async (req, res) => {
  try {
    const bodyData = req.body;

    // Handle file uploads
    if (req.files?.testFile) {
      bodyData.testFile = `uploads/${req.files.testFile[0].filename}`;
    }
    if (req.files?.prescriptionFile) {
      bodyData.prescriptionFile = `uploads/${req.files.prescriptionFile[0].filename}`;
    }

    const newRecord = new Record(bodyData);
    const savedRecord = await newRecord.save();

    res.status(201).json({ success: true, data: savedRecord });
  } catch (err) {
    console.error("❌ Error creating record:", err.message);
    res.status(500).json({ success: false, message: "Failed to create record" });
  }
};

// Get all records
export const getRecords = async (req, res) => {
  try {
    const records = await Record.find();
    res.json({ success: true, data: records });
  } catch (err) {
    console.error("❌ Error fetching records:", err.message);
    res.status(500).json({ success: false, message: "Failed to fetch records" });
  }
};

// Get single record by ID
export const getRecordById = async (req, res) => {
  try {
    const record = await Record.findById(req.params.id);
    if (!record) {
      return res.status(404).json({ success: false, message: "Record not found" });
    }
    res.json({ success: true, data: record });
  } catch (err) {
    console.error("❌ Error fetching record:", err.message);
    res.status(500).json({ success: false, message: "Failed to fetch record" });
  }
};

// Generate PDF for a record
export const generateRecordPdf = async (req, res) => {
  try {
    const record = await Record.findById(req.params.id);
    if (!record) {
      return res.status(404).json({ success: false, message: "Record not found" });
    }

    // ✅ Generate PDF in memory
    const pdfBuffer = await generatePDF(record);

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `inline; filename=record_${record._id}.pdf`);
    res.send(pdfBuffer);
  } catch (err) {
    console.error("❌ Error generating PDF:", err.message);
    res.status(500).json({ success: false, message: "Failed to generate PDF" });
  }
};
