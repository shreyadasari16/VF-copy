import React, { useState } from "react";
import axios from "axios";

function DocumentForm() {
  const [formData, setFormData] = useState({
    document: null,
    serviceType: "",
  });

  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    setFormData({ ...formData, document: e.target.files[0] });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, serviceType: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const form = new FormData();
    form.append("document", formData.document);
    form.append("serviceType", formData.serviceType);

    try {
      const response = await axios.post("/api/submit-document", form, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      console.log(response.data);  // Handle response (order confirmation, etc.)
      setLoading(false);
      alert("Document submitted successfully!");
    } catch (error) {
      console.error("Error submitting document:", error);
      setLoading(false);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="document-form">
      <h2>Submit Your Document</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="file"
          accept=".pdf,.doc,.docx,.jpg,.png"
          onChange={handleFileChange}
          required
        />
        <select
          name="serviceType"
          value={formData.serviceType}
          onChange={handleChange}
          required
        >
          <option value="">Select Service</option>
          <option value="xerox">Xerox</option>
          <option value="binding">Spiral Binding</option>
          <option value="thermal">Thermal Binding</option>
        </select>
        <button type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Submit Document"}
        </button>
      </form>
    </div>
  );
}

export default DocumentForm;
