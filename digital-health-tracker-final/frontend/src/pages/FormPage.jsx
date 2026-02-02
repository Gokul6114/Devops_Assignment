import React, { useState, useEffect } from "react";
import "./../styles/FormPage.css";
function FormPage() {
  const [formData, setFormData] = useState({
    // 1. Personal Information
    fullName: "",
    dateOfBirth: "",
    gender: "",
    bloodGroup: "",
    contactNumber: "",
    email: "",
    address: "",
    emergencyContactName: "",
    emergencyContactPhone: "",
    emergencyContactRelation: "",

    // 2. Medical History
    allergies: "",
    chronicConditions: "",
    pastSurgeries: "",
    vaccinations: "",
    familyHistory: "",

    // 3. Current Medications
    medicationName: "",
    dosage: "",
    frequency: "",
    medStartDate: "",
    medEndDate: "",
    prescribingDoctor: "",

    // 4. Lab & Test Reports
    testName: "",
    testDate: "",
    testResults: "",
    labName: "",
    testFile: null,

    // 5. Prescriptions
    prescriptionName: "",
    prescriptionDoctor: "",
    prescriptionDate: "",
    prescriptionFile: null,

    // 6. Health Metrics
    height: "",
    weight: "",
    bmi: "",
    bmiCategory: "",
    bloodPressure: "",
    heartRate: "",
    sugarLevels: "",
    cholesterol: "",

    // 7. Insurance Info
    insuranceProvider: "",
    policyNumber: "",
    validTill: "",
  });

  const serverIP = "10.1.71.35"; // replace with your server IP
  const serverPort = 5000;

  // Handle input changes (including files)
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  // Auto-calculate BMI
  useEffect(() => {
    if (formData.height && formData.weight) {
      const heightInMeters = formData.height / 100;
      const bmiValue = (formData.weight / (heightInMeters * heightInMeters)).toFixed(2);

      let category = "";
      if (bmiValue < 18.5) category = "Underweight";
      else if (bmiValue >= 18.5 && bmiValue < 24.9) category = "Normal";
      else if (bmiValue >= 25 && bmiValue < 29.9) category = "Overweight";
      else category = "Obese";

      setFormData((prev) => ({
        ...prev,
        bmi: bmiValue,
        bmiCategory: category,
      }));
    } else {
      setFormData((prev) => ({ ...prev, bmi: "", bmiCategory: "" }));
    }
  }, [formData.height, formData.weight]);

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = new FormData();
      Object.keys(formData).forEach((key) => {
        if (formData[key] !== null) {
          data.append(key, formData[key]);
        }
      });

      const res = await fetch(`http://${serverIP}:${serverPort}/api/records`, {
        method: "POST",
        body: data,
      });

      if (res.ok) {
        alert("✅ Health record submitted successfully!");
        window.location.href = "/dashboard"; // redirect to dashboard
      } else {
        alert("❌ Failed to submit health record");
      }
    } catch (err) {
      console.error(err);
      alert("⚠️ Network error. Please try again.");
    }
  };

  return (
    <div className="form-container" style={{ padding: "20px" }}>
      <h2>Start Your Health Journey</h2>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {/* 1. Personal Information */}
        <h3>1. Personal Information</h3>
        <label>
          Full Name:
          <input type="text" name="fullName" required value={formData.fullName} onChange={handleChange} />
        </label>
        <label>
          Date of Birth:
          <input type="date" name="dateOfBirth" value={formData.dateOfBirth} onChange={handleChange} />
        </label>
        <label>
          Gender:
          <select name="gender" value={formData.gender} onChange={handleChange}>
            <option value="">Select</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
        </label>
        <label>
          Blood Group:
          <input type="text" name="bloodGroup" value={formData.bloodGroup} onChange={handleChange} />
        </label>
        <label>
          Phone:
          <input type="text" name="contactNumber" value={formData.contactNumber} onChange={handleChange} />
        </label>
        <label>
          Email:
          <input type="email" name="email" required value={formData.email} onChange={handleChange} />
        </label>
        <label>
          Address:
          <textarea name="address" value={formData.address} onChange={handleChange}></textarea>
        </label>
        <label>
          Emergency Contact Name:
          <input type="text" name="emergencyContactName" value={formData.emergencyContactName} onChange={handleChange} />
        </label>
        <label>
          Emergency Contact Phone:
          <input type="text" name="emergencyContactPhone" value={formData.emergencyContactPhone} onChange={handleChange} />
        </label>
        <label>
          Relationship:
          <input type="text" name="emergencyContactRelation" value={formData.emergencyContactRelation} onChange={handleChange} />
        </label>

        {/* 2. Medical History */}
        <h3>2. Medical History</h3>
        <label>
          Allergies:
          <textarea name="allergies" value={formData.allergies} onChange={handleChange}></textarea>
        </label>
        <label>
          Chronic Conditions:
          <textarea name="chronicConditions" value={formData.chronicConditions} onChange={handleChange}></textarea>
        </label>
        <label>
          Past Surgeries:
          <textarea name="pastSurgeries" value={formData.pastSurgeries} onChange={handleChange}></textarea>
        </label>
        <label>
          Vaccination Records:
          <textarea name="vaccinations" value={formData.vaccinations} onChange={handleChange}></textarea>
        </label>
        <label>
          Family Medical History:
          <textarea name="familyHistory" value={formData.familyHistory} onChange={handleChange}></textarea>
        </label>

        {/* 3. Current Medications */}
        <h3>3. Current Medications</h3>
        <label>
          Medication Name:
          <input type="text" name="medicationName" value={formData.medicationName} onChange={handleChange} />
        </label>
        <label>
          Dosage:
          <input type="text" name="dosage" value={formData.dosage} onChange={handleChange} />
        </label>
        <label>
          Frequency:
          <input type="text" name="frequency" value={formData.frequency} onChange={handleChange} />
        </label>
        <label>
          Start Date:
          <input type="date" name="medStartDate" value={formData.medStartDate} onChange={handleChange} />
        </label>
        <label>
          End Date:
          <input type="date" name="medEndDate" value={formData.medEndDate} onChange={handleChange} />
        </label>
        <label>
          Prescribing Doctor:
          <input type="text" name="prescribingDoctor" value={formData.prescribingDoctor} onChange={handleChange} />
        </label>

        {/* 4. Laboratory & Test Reports */}
        <h3>4. Laboratory & Test Reports</h3>
        <label>
          Test Name:
          <input type="text" name="testName" value={formData.testName} onChange={handleChange} />
        </label>
        <label>
          Date of Test:
          <input type="date" name="testDate" value={formData.testDate} onChange={handleChange} />
        </label>
        <label>
          Results:
          <textarea name="testResults" value={formData.testResults} onChange={handleChange}></textarea>
        </label>
        <label>
          Doctor / Lab Name:
          <input type="text" name="labName" value={formData.labName} onChange={handleChange} />
        </label>
        <label>
          Upload Report:
          <input type="file" name="testFile" onChange={handleChange} />
        </label>

        {/* 5. Prescriptions */}
        <h3>5. Prescriptions</h3>
        <label>
          Prescription Name:
          <input type="text" name="prescriptionName" value={formData.prescriptionName} onChange={handleChange} />
        </label>
        <label>
          Doctor:
          <input type="text" name="prescriptionDoctor" value={formData.prescriptionDoctor} onChange={handleChange} />
        </label>
        <label>
          Date:
          <input type="date" name="prescriptionDate" value={formData.prescriptionDate} onChange={handleChange} />
        </label>
        <label>
          Upload Prescription:
          <input type="file" name="prescriptionFile" onChange={handleChange} />
        </label>

        {/* 6. Health Metrics */}
        <h3>6. Health Metrics</h3>
        <label>
          Height (cm):
          <input type="number" name="height" value={formData.height} onChange={handleChange} />
        </label>
        <label>
          Weight (kg):
          <input type="number" name="weight" value={formData.weight} onChange={handleChange} />
        </label>
        <label>
          BMI (auto):
          <input type="text" name="bmi" value={formData.bmi} readOnly />
        </label>
        {formData.bmi && (
          <p style={{ fontWeight: "bold", color: "green" }}>
            Category: {formData.bmiCategory}
          </p>
        )}
        <label>
          Blood Pressure:
          <input type="text" name="bloodPressure" value={formData.bloodPressure} onChange={handleChange} />
        </label>
        <label>
          Heart Rate:
          <input type="text" name="heartRate" value={formData.heartRate} onChange={handleChange} />
        </label>
        <label>
          Sugar Levels:
          <input type="text" name="sugarLevels" value={formData.sugarLevels} onChange={handleChange} />
        </label>
        <label>
          Cholesterol:
          <input type="text" name="cholesterol" value={formData.cholesterol} onChange={handleChange} />
        </label>

        {/* 7. Insurance Info */}
        <h3>7. Insurance Info</h3>
        <label>
          Provider:
          <input type="text" name="insuranceProvider" value={formData.insuranceProvider} onChange={handleChange} />
        </label>
        <label>
          Policy Number:
          <input type="text" name="policyNumber" value={formData.policyNumber} onChange={handleChange} />
        </label>
        <label>
          Valid Till:
          <input type="date" name="validTill" value={formData.validTill} onChange={handleChange} />
        </label>

        <button type="submit" style={{ marginTop: "15px", padding: "10px", fontWeight: "bold" }}>
          Submit
        </button>
      </form>
    </div>
  );
}

export default FormPage;
