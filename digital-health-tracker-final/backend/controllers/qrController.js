import QRCode from "qrcode";
import Record from "../models/Record.js";
import { generatePDF } from "../utils/pdfGenerator.js";

/**
 * Generate a QR code that links to the record’s PDF
 * @route POST /api/qr
 * @body { recordId: string }
 */
export const generateQrCode = async (req, res) => {
  try {
    const { recordId } = req.body;

    if (!recordId) {
      return res.status(400).json({
        success: false,
        message: "RecordId is required",
      });
    }

    // The URL that the QR code will point to
    const pdfUrl = `http://localhost:5000/api/qr/records/${recordId}/pdf`;

    // Generate QR code as base64 Data URL
    const qrCodeDataUrl = await QRCode.toDataURL(pdfUrl);

    res.json({
      success: true,
      qrCode: qrCodeDataUrl,
      link: pdfUrl,
    });
  } catch (error) {
    console.error("❌ QR generation error:", error);
    res.status(500).json({
      success: false,
      message: "Error generating QR",
    });
  }
};

/**
 * Generate a PDF file for a specific record
 * @route GET /api/qr/records/:recordId/pdf
 */
export const generateRecordPDF = async (req, res) => {
  try {
    const { recordId } = req.params;

    // Fetch the record from MongoDB
    const record = await Record.findById(recordId);
    if (!record) {
      return res.status(404).json({
        success: false,
        message: "Record not found",
      });
    }

    // Generate PDF buffer using helper
    const pdfBuffer = await generatePDF(record);

    res.set({
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="record-${recordId}.pdf"`,
    });

    res.send(pdfBuffer);
  } catch (error) {
    console.error("❌ PDF generation error:", error);
    res.status(500).json({
      success: false,
      message: "Error generating PDF",
    });
  }
};
