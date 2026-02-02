import React, { useState, useEffect } from "react";
import { QRCodeCanvas } from "qrcode.react";
import "./../styles/Dashboard.css";

function Dashboard() {
  const [records, setRecords] = useState([]);
  const serverIP = "10.1.71.35"; // replace with your server IP
  const serverPort = 5000;

  // 🔹 Fetch records from backend
  const fetchRecords = async () => {
    try {
      const response = await fetch(`http://${serverIP}:${serverPort}/api/records`);
      const result = await response.json();
      if (result.success) {
        setRecords(result.data);
      }
    } catch (error) {
      console.error("❌ Error fetching records:", error);
    }
  };

  // ✅ Fetch on mount
  useEffect(() => {
    fetchRecords();

    // Optional: Poll every 10 seconds for real-time updates
    const interval = setInterval(fetchRecords, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="dashboard-container" style={{ padding: "20px" }}>
      <h1 className="dashboard-title">📋 Health Records Dashboard</h1>

      {records.length === 0 ? (
        <p>No records found. Please add some from the form.</p>
      ) : (
        <div
          className="records-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
            gap: "20px",
            marginTop: "20px",
          }}
        >
          {records.map((record) => {
            const pdfUrl = `http://${serverIP}:${serverPort}/api/records/${record._id}/pdf`;

            return (
              <div
                className="record-card"
                key={record._id}
                style={{
                  border: "1px solid #ccc",
                  borderRadius: "8px",
                  padding: "15px",
                  boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
                }}
              >
                <h2>{record.fullName || "N/A"}</h2>
                <p>
                  <strong>DOB:</strong>{" "}
                  {record.dateOfBirth
                    ? new Date(record.dateOfBirth).toLocaleDateString()
                    : "N/A"}
                </p>
                <p><strong>Gender:</strong> {record.gender || "N/A"}</p>
                <p><strong>Blood Group:</strong> {record.bloodGroup || "N/A"}</p>
                <p><strong>Phone:</strong> {record.contactNumber || "N/A"}</p>
                <p><strong>Email:</strong> {record.email || "N/A"}</p>
                <p><strong>Address:</strong> {record.address || "N/A"}</p>

                {/* Emergency Contact */}
                <h3>Emergency Contact</h3>
                <p><strong>Name:</strong> {record.emergencyContactName || "N/A"}</p>
                <p><strong>Phone:</strong> {record.emergencyContactPhone || "N/A"}</p>
                <p><strong>Relation:</strong> {record.emergencyContactRelation || "N/A"}</p>

                {/* Medical History */}
                <h3>Medical History</h3>
                <p><strong>Allergies:</strong> {record.allergies || "N/A"}</p>
                <p><strong>Chronic Conditions:</strong> {record.chronicConditions || "N/A"}</p>
                <p><strong>Past Surgeries:</strong> {record.pastSurgeries || "N/A"}</p>
                <p><strong>Vaccinations:</strong> {record.vaccinations || "N/A"}</p>
                <p><strong>Family History:</strong> {record.familyHistory || "N/A"}</p>

                {/* Current Medications */}
                <h3>Current Medications</h3>
                <p><strong>Medication Name:</strong> {record.medicationName || "N/A"}</p>
                <p><strong>Dosage:</strong> {record.dosage || "N/A"}</p>
                <p><strong>Frequency:</strong> {record.frequency || "N/A"}</p>
                <p><strong>Start Date:</strong> {record.medStartDate ? new Date(record.medStartDate).toLocaleDateString() : "N/A"}</p>
                <p><strong>End Date:</strong> {record.medEndDate ? new Date(record.medEndDate).toLocaleDateString() : "N/A"}</p>
                <p><strong>Prescribing Doctor:</strong> {record.prescribingDoctor || "N/A"}</p>

                {/* Lab Tests */}
                <h3>Lab Tests</h3>
                <p><strong>Test Name:</strong> {record.testName || "N/A"}</p>
                <p><strong>Test Date:</strong> {record.testDate ? new Date(record.testDate).toLocaleDateString() : "N/A"}</p>
                <p><strong>Test Results:</strong> {record.testResults || "N/A"}</p>
                <p><strong>Lab Name:</strong> {record.labName || "N/A"}</p>
                {record.testFile && (
                  <a
                    href={`http://${serverIP}:${serverPort}/${record.testFile}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    📊 View Test File
                  </a>
                )}

                {/* Prescriptions */}
                <h3>Prescriptions</h3>
                <p><strong>Name:</strong> {record.prescriptionName || "N/A"}</p>
                <p><strong>Doctor:</strong> {record.prescriptionDoctor || "N/A"}</p>
                <p><strong>Date:</strong> {record.prescriptionDate ? new Date(record.prescriptionDate).toLocaleDateString() : "N/A"}</p>
                {record.prescriptionFile && (
                  <a
                    href={`http://${serverIP}:${serverPort}/${record.prescriptionFile}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    📄 View Prescription
                  </a>
                )}

                {/* Health Metrics */}
                <h3>Health Metrics</h3>
                <p><strong>Height:</strong> {record.height || "N/A"}</p>
                <p><strong>Weight:</strong> {record.weight || "N/A"}</p>
                <p><strong>BMI:</strong> {record.bmi || "N/A"}</p>
                <p><strong>BMI Category:</strong> {record.bmiCategory || "N/A"}</p>
                <p><strong>Blood Pressure:</strong> {record.bloodPressure || "N/A"}</p>
                <p><strong>Heart Rate:</strong> {record.heartRate || "N/A"}</p>
                <p><strong>Sugar Levels:</strong> {record.sugarLevels || "N/A"}</p>
                <p><strong>Cholesterol:</strong> {record.cholesterol || "N/A"}</p>

                {/* Insurance Info */}
                <h3>Insurance Info</h3>
                <p><strong>Provider:</strong> {record.insuranceProvider || "N/A"}</p>
                <p><strong>Policy Number:</strong> {record.policyNumber || "N/A"}</p>
                <p><strong>Valid Till:</strong> {record.validTill ? new Date(record.validTill).toLocaleDateString() : "N/A"}</p>

                {/* QR Code */}
  <div style={{ textAlign: "center", marginTop: "10px" }}>
  <h3>Emergency QR</h3>
  <QRCodeCanvas
    id={`qr-${record._id}`} // unique ID for each QR
    value={pdfUrl}
    size={120}
  />
  <p style={{ fontSize: "12px", color: "#333" }}>
    Scan to open full record PDF
  </p>
  <button
    onClick={() => {
      const canvas = document.getElementById(`qr-${record._id}`);
      const pngUrl = canvas
        .toDataURL("image/png")
        .replace("image/png", "image/octet-stream");
      const link = document.createElement("a");
      link.href = pngUrl;
      link.download = `${record.fullName || "record"}-qr.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }}
    style={{
      marginTop: "8px",
      padding: "6px 12px",
      background: "#2563eb",
      color: "white",
      border: "none",
      borderRadius: "6px",
      cursor: "pointer",
      fontSize: "0.9rem",
    }}
  >
    ⬇ Download QR
  </button>
</div>

              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Dashboard;
