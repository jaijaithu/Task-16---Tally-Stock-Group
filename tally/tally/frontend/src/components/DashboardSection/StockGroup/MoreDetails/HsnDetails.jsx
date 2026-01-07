import axios from "axios";
import React, { useEffect, useState } from "react";
import config from "../../../../../utils/config";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export default function HsnDetails({ open, onClose, data, onSave }) {
  if (!open) return null;
  console.log('open',open)

  const navigate = useNavigate();
  console.log('data', data)

  const [loading, setLoading] = useState(true);
  const [showClassificationModal, setShowClassificationModal] = useState(false);
  const [classification, setClassification] = useState([]); // MUST be array

  const [formData, setFormData] = useState({
    hsn_source: "",
    source_details: "Not Available",
    hsn_code: "",
    hsn_description: "",
    gst_classification: "",
  });
  
  const disableHsnCodeDesc = ["As per company/stock group", "Specify in voucher", "Use GST classification"].includes(formData.hsn_source);
  const disableGstCodeDesc = ["As per company/stock group", "Specify in voucher", "Use GST classification"].includes(formData.gst_rate_source) || ["Exempt", "Nil Rated", "Non GST"].includes(formData.taxability_type);

  // Load existing values
  useEffect(() => {
    if (!data)
      return

    const record = data[0] ?? data

      setFormData({
        hsn_source: record.hsn_source || "",
        source_details: record.hsn_source_details || "Not Available",
        hsn_code: record.hsn_code || "",
        hsn_description: record.hsn_description || "",
        gst_classification: record.gst_classification || "",
      });

      setLoading(false)
  }, [data]);

  // Save
  const handleSubmit = () => {
    onSave(formData);
    onClose();
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Fetch Classification list
  const fetchClassification = async () => {
    try {
      const res = await axios.get(`${config.baseurl}get_list_of_classification/`);

      if (res.status === 200) {
        setClassification(res.data.data);
      } else {
        toast.error("Failed to fetch classification list");
      }
    } catch (error) {
      toast.error("Error loading classifications");
    }
  };

  useEffect(() => {
    fetchClassification();
  }, []);

  // FUNCTION: When user selects a classification
  const onSelect = (item) => {
    setFormData({
      ...formData,
      gst_classification: item.name,
      hsn_code: item.hsn_code || "",
      hsn_description: item.hsn_description || "",
    });

    setShowClassificationModal(false);
  };

  const handleCreate = () => {
    navigate("/gst_classification_creation");
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-xl shadow-xl w-[500px] relative">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-red-500 hover:text-red-600 text-lg font-bold"
        >
          ✕
        </button>

        <h2 className="text-xl font-semibold mb-4">
          GST - HSN/SAC & Related Details
        </h2>

        {loading ? (
          <p className="text-center text-gray-500">Loading...</p>
        ) : (
          <div className="space-y-4">
            {/* HSN Source */}
            <div>
              <label className="font-medium">HSN Source</label>
              <select
                name="hsn_source"
                className="w-full p-2 border rounded"
                value={formData.hsn_source}
                onChange={handleChange}
              >
                <option value="">-- Select Source --</option>
                <option value="As per company/stock group">As per Company/Stock Group</option>
                <option value="Specify Details here">Specify Details here</option>
                <option value="Use GST classification">Use GST classification</option>
                <option value="Specify in voucher">Specify in voucher</option>
              </select>
            </div>

            {/* Classification Input */}
            {formData.hsn_source === "Use GST classification" && (
              <div>
                <label className="font-medium">Classification</label>
                <input
                  type="text"
                  readOnly
                  className="w-full p-2 border rounded bg-gray-50 cursor-pointer"
                  value={formData.gst_classification}
                  placeholder="Click to select classification"
                  onClick={() => setShowClassificationModal(true)}
                />
              </div>
            )}

            {/* HSN Code & Description */}
            {formData.hsn_source === "Specify Details here" && (
              <>
                <div>
                  <label className="font-medium">HSN Code</label>
                  <input
                    name="hsn_code"
                    value={formData.hsn_code}
                    onChange={handleChange}
                    placeholder="Enter HSN/SAC Code"
                    className="w-full px-3 py-2 border rounded"
                  />
                </div>

                <div>
                  <label className="font-medium">HSN Description</label>
                  <input
                    name="hsn_description"
                    value={formData.hsn_description}
                    onChange={handleChange}
                    placeholder="Enter HSN/SAC Description"
                    className="w-full px-3 py-2 border rounded"
                  />
                </div>
              </>
            )}
            {/* Buttons */}
            <button
              onClick={handleSubmit}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg w-full hover:bg-blue-700"
            >
              Save
            </button>

            <button
              onClick={onClose}
              className="bg-gray-500 text-white px-4 py-2 rounded-lg w-full hover:bg-gray-600"
            >
              Cancel
            </button>
          </div>
        )}
      </div>

      {/* Classification Modal */}
      {showClassificationModal && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-60">
          <div className="bg-white w-[450px] p-5 rounded-xl shadow-lg">
            {/* Header */}
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-xl text-gray-800">
                List of Classifications
              </h3>
              <button
                className="text-gray-500 hover:text-gray-700"
                onClick={() => setShowClassificationModal(false)}
              >
                ✕
              </button>
            </div>

            {/* Create Button */}
            <button
              onClick={handleCreate}
              className="w-full mb-4 py-2 px-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              + Create New Classification
            </button>

            {/* Classification List */}
            <div className="max-h-[300px] overflow-y-auto">
              {classification.length === 0 ? (
                <p className="text-gray-400 text-center mt-6">
                  No classifications available
                </p>
              ) : (
                <ul className="divide-y border rounded-lg bg-white shadow-sm">
                  {classification.map((item, index) => (
                    <li
                      key={index}
                      className="p-3 cursor-pointer hover:bg-blue-50 flex justify-between items-center"
                      onClick={() => onSelect(item)}
                    >
                      <span className="text-gray-700 font-medium">
                        {item.name}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
