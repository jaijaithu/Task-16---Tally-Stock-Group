import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import config from "../../../../../utils/config";
import axios from "axios";
import GstSlabRate from "./GstSlabRate";
import ListOfClassification from "../ListOfClassification";

export default function GstRate({ open, onClose, data, onSave }) {
  if (!open) return null;

  console.log('gstrate data', data)
  const [showClassificationModal, setShowClassificationModal] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [classification, setClassification] = useState([]);
  const [slabDetails, setSlabDetails] = useState([]);

  const [formData, setFormData] = useState({
    gst_rate_source: "",
    gst_source_details: "Not Available",
    gst_classification: "",
    taxability_type: "",
    igst_rate: 0,
    cgst_rate: 0,
    sgst_utgst_rate: 0,
    cess_valuation_type: "Not Applicable",
    cess_rate_percentage: "",
    cess_rate_per_unit: "",
    kerala_food_cess_rate: 0,
    reverse_charge: "No",
    input_tax_credit: "No",
  });

  // ================= LOAD EDIT DATA =================
  useEffect(() => {
    if (data) {
      setFormData((prev) => ({
        ...prev,
        ...data,
        igst_rate: Number(data.igst_rate) || 0,
        cgst_rate: Number(data.cgst_rate) || 0,
        sgst_utgst_rate: Number(data.sgst_utgst_rate) || 0,
        kerala_food_cess_rate: Number(data.kerala_food_cess_rate) || 0,
      }));
    }
  }, [data]);

  // ================= FETCH CLASSIFICATION =================
  useEffect(() => {
    axios
      .get(`${config.baseurl}get_list_of_classification/`)
      .then((res) => setClassification(res.data.data))
      .catch(() => toast.error("Failed to load classifications"));
  }, []);

  // ================= CLEAR CESS VALUES BASED ON TYPE =================
  useEffect(() => {
    setFormData((prev) => {
      const updated = { ...prev };
      if (prev.cess_valuation_type === "Not Applicable") {
        updated.cess_rate_percentage = "";
        updated.cess_rate_per_unit = "";
      } else if (prev.cess_valuation_type === "Based on Value") {
        updated.cess_rate_per_unit = "";
      } else if (prev.cess_valuation_type === "Based on Quantity") {
        updated.cess_rate_percentage = "";
      }
      return updated;
    });
  }, [formData.cess_valuation_type]);

  // ================= HANDLE CHANGE =================
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => {
      let val = value;

      // Convert numeric fields
      if (
        [
          "igst_rate",
          "cgst_rate",
          "sgst_utgst_rate",
          "cess_rate_percentage",
          "cess_rate_per_unit",
          "kerala_food_cess_rate",
        ].includes(name)
      ) {
        val = value === "" ? 0 : Number(value);
      }

      const updated = { ...prev, [name]: val };

      // Sync CGST/SGST when IGST changes
      if (name === "igst_rate") {
        updated.cgst_rate = val / 2;
        updated.sgst_utgst_rate = val / 2;
      }

      // Open slab modal
      if (name === "gst_rate_source" && val === "Specify Slab Based Rate") {
        setModalOpen(true);
      }

      return updated;
    });
  };

  // ================= SAVE SLAB =================
  const handleSave = (slabs) => {
    if (!slabs.length) return;

    const first = slabs[0];

    setSlabDetails(slabs);
    setFormData((prev) => ({
      ...prev,
      igst_rate: first.igst_rate || 0,
      cgst_rate: first.cgst_rate || 0,
      sgst_utgst_rate: first.sgst_utgst_rate || 0,
      taxability_type: first.taxability_type,
      cess_rate_per_unit: first.cess_rate_per_unit || "",
      cess_rate_percentage: first.cess_rate_percentage || "",
      cess_valuation_type: first.cess_valuation_type,
      reverse_charge: first.reverse_charge ? "Yes" : "No",
      input_tax_credit: first.input_tax_credit ? "Yes" : "No",
      gst_source_details: `Slab: ${first.greater_than} - ${first.rate_upto}`,
    }));

    setModalOpen(false);
  };

  // ================= SUBMIT =================
  const handleSubmit = async () => {
    try {
      let cessPayload = {};
      switch (formData.cess_valuation_type) {
        case "Based on Value":
          cessPayload = { cess_rate_percentage: Number(formData.cess_rate_percentage) || 0 };
          break;
        case "Based on Quantity":
          cessPayload = { cess_rate_per_unit: Number(formData.cess_rate_per_unit) || 0 };
          break;
        case "Based on Quantity and Value":
          cessPayload = {
            cess_rate_percentage: Number(formData.cess_rate_percentage) || 0,
            cess_rate_per_unit: Number(formData.cess_rate_per_unit) || 0,
          };
          break;
        default:
          cessPayload = {};
      }

      const payload = {
        name: data?.name || "",
        gst_rate_source: formData.gst_rate_source,
        gst_classification: formData.gst_classification,
        taxability_type: formData.taxability_type,
        igst_rate: Number(formData.igst_rate) || 0,
        cgst_rate: Number(formData.cgst_rate) || 0,
        sgst_utgst_rate: Number(formData.sgst_utgst_rate) || 0,
        cess_valuation_type: formData.cess_valuation_type,
        ...cessPayload,
        kerala_food_cess_rate: Number(formData.kerala_food_cess_rate) || 0,
        reverse_charge: formData.reverse_charge,
        input_tax_credit: formData.input_tax_credit,
      };

      console.log("FINAL PAYLOAD:", payload);

      await axios.post(`${config.baseurl}create_stock_group/`, payload);

      toast.success("GST Rate saved successfully");
      if (onSave) onSave(payload);
      onClose();
    } catch (error) {
      console.error("SAVE ERROR:", error.response?.data);
      toast.error("Failed to save GST Rate");
    }
  };

  // ================= ENABLE / DISABLE LOGIC =================
  const source = formData.gst_rate_source;
  const taxability = formData.taxability_type;

  const disableAll =
    source === "As per company/stock group" ||
    source === "Specify in voucher" ||
    source === "Use GST classification";

  const disableRates =
    disableAll ||
    (source === "Specify Details here" && ["Exempt", "Nil Rated", "Non GST"].includes(taxability));

  const CESS_VALUATION_OPTIONS = [
    "Not Applicable",
    "Based on Value",
    "Based on Quantity",
    "Based on Quantity and Value",
  ];

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-xl w-3xl max-h-[90vh] overflow-y-auto relative">
        <button onClick={onClose} className="absolute top-3 right-3 text-red-500 font-bold">
          ✕
        </button>

        <h2 className="text-xl font-semibold mb-4">GST Rate & Related Details</h2>

        {/* GST SOURCE */}
        <label className="font-medium">GST Source</label>
        <select
          name="gst_rate_source"
          className="w-full p-2 border rounded mb-3"
          value={formData.gst_rate_source}
          onChange={handleChange}
        >
          <option value="">--- Select Source ---</option>
          <option>As per company/stock group</option>
          <option>Specify Details here</option>
          <option>Specify Slab Based Rate</option>
          <option>Use GST classification</option>
          <option>Specify in voucher</option>
        </select>

        {/* GST CLASSIFICATION */}
        {source === "Use GST classification" && (
          <div className="mb-3">
            <label className="font-medium">GST Classification</label>
            <input
              readOnly
              value={formData.gst_classification}
              onClick={() => setShowClassificationModal(true)}
              className="w-full p-2 border rounded bg-gray-100 cursor-pointer"
              placeholder="Select GST Classification"
            />
          </div>
        )}

        {/* TAXABILITY */}
        <label className="font-medium">Taxability Type</label>
        <select
          name="taxability_type"
          disabled={disableAll}
          value={formData.taxability_type}
          onChange={handleChange}
          className={`w-full p-2 border rounded mb-3 ${disableAll ? "bg-gray-200" : "bg-white"}`}
        >
          <option value="">--- Select Taxability ---</option>
          <option>Exempt</option>
          <option>Nil Rated</option>
          <option>Non GST</option>
          <option>Taxable</option>
        </select>

        {/* IGST/CGST/SGST Inputs */}
        {["igst_rate", "cgst_rate", "sgst_utgst_rate"].map((key) => (
          <div className="mb-3" key={key}>
            <label className="font-medium">{key.toUpperCase().replace("_", "/")}</label>
            <div className="flex">
              <input
                type="number"
                name={key}
                value={formData[key]}
                onChange={handleChange}
                disabled={disableRates}
                className={`w-full p-2 border rounded-l ${disableRates ? "bg-gray-200" : "bg-white"}`}
              />
              <span className="px-3 border bg-gray-100 rounded-r">%</span>
            </div>
          </div>
        ))}

        {/* CESS */}
        <label className="font-medium">CESS Valuation Type</label>
        <select
          name="cess_valuation_type"
          value={formData.cess_valuation_type}
          onChange={handleChange}
          disabled={disableRates}
          className={`w-full p-2 border rounded mb-3 ${disableRates ? "bg-gray-200" : "bg-white"}`}
        >
          {CESS_VALUATION_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>

        {/* CESS INPUTS */}
        {["Not Applicable", "Based on Value", "Based on Quantity and Value"].includes(
          formData.cess_valuation_type
        ) && (
          <div className="mb-3">
            <label className="font-medium">CESS Rate (%)</label>
            <input
              type="number"
              name="cess_rate_percentage"
              value={formData.cess_rate_percentage}
              onChange={handleChange}
              disabled={disableRates || formData.cess_valuation_type === "Not Applicable"}
              className={`w-full p-2 border rounded ${
                disableRates || formData.cess_valuation_type === "Not Applicable"
                  ? "bg-gray-200"
                  : "bg-white"
              }`}
            />
          </div>
        )}
        {["Based on Quantity", "Based on Quantity and Value"].includes(formData.cess_valuation_type) && (
          <div className="mb-3">
            <label className="font-medium">CESS Rate (/Unit)</label>
            <input
              type="number"
              name="cess_rate_per_unit"
              value={formData.cess_rate_per_unit}
              onChange={handleChange}
              disabled={disableRates}
              className={`w-full p-2 border rounded ${disableRates ? "bg-gray-200" : "bg-white"}`}
            />
          </div>
        )}

        {/* Kerala Flood Cess */}
        <div className="mb-3">
          <label className="font-medium">Kerala Flood Cess Rate</label>
          <div className="flex">
            <input
              type="number"
              name="kerala_food_cess_rate"
              value={formData.kerala_food_cess_rate}
              onChange={handleChange}
              disabled={disableRates}
              className={`w-full p-2 border rounded-l ${disableRates ? "bg-gray-200" : "bg-white"}`}
            />
            <span className="px-3 border bg-gray-100 rounded-r">%</span>
          </div>
        </div>

        {/* Reverse Charge & Input Tax Credit */}
        {[
          ["reverse_charge", "Reverse Charge"],
          ["input_tax_credit", "Input Tax Credit"],
        ].map(([name, label]) => (
          <div key={name} className="mb-3">
            <label className="font-medium">{label}</label>
            <select
              name={name}
              value={formData[name] || "No"}
              disabled={disableRates}
              onChange={handleChange}
              className={`w-full p-2 border rounded ${disableRates ? "bg-gray-200" : "bg-white"}`}
            >
              <option value="No">No</option>
              <option value="Yes">Yes</option>
            </select>
          </div>
        ))}

        {/* BUTTONS */}
        <div className="flex gap-3 mt-4">
          <button onClick={handleSubmit} className="w-full bg-blue-600 text-white p-2 rounded">
            Save
          </button>
          <button onClick={onClose} className="w-full bg-gray-600 text-white p-2 rounded">
            Cancel
          </button>
        </div>
      </div>

      {/* MODALS */}
      {modalOpen && <GstSlabRate isOpen={modalOpen} onClose={() => setModalOpen(false)} onSave={handleSave} />}
      {showClassificationModal && (
        <ListOfClassification
          isOpen
          data={classification}
          onClose={() => setShowClassificationModal(false)}
          onSelect={(item) => {
            setFormData((prev) => ({
              ...prev,
              gst_classification: item.classification_name || item.name || item.classification || item.gst_classification,
            }));
            setShowClassificationModal(false);
          }}
        />
      )}
    </div>
  );
}
