import axios from "axios";
import React, { useState } from "react";
import config from "../../../../../utils/config";
import { toast } from "react-toastify";

export default function GstSlabRate({ isOpen, onClose, data, classification, onSave }) {
    if (!isOpen) return null;
    console.log('data', data)

    const [formData, setFormData] = useState([
        {
            greater_than: "",
            rate_upto: "",
            taxability_type: "",
            igst_rate: "0%",
            cgst_rate: "0%",
            sgst_utgst_rate: "0%",

            /* Cess fields */
            cess_valuation_type: "Not Applicable",
            cess_rate_percentage: "",
            cess_rate_per_unit: "",

            kerala_food_cess_rate: "0%",
            reverse_charge: "No",
            input_tax_credit: "No",
        },
    ]);

    const isNonTaxable = (type) => {
        return ["Exempt", "Nil Rated", "Non Gst"].includes(type);
    };

    // Handle changes in input fields
    const handleChange = (index, field, value) => {
        const updated = [...formData];

        // When taxability changes
        if (field === 'taxability_type') {
            updated[index][field] = value;
            
            if (isNonTaxable(value)) {
                updated[index].igst_rate = "0",
                updated[index].cgst_rate = "0",
                updated[index].sgst_utgst_rate = "0"
            }

            setFormData(updated);
            return
        }

        // Remove % if present
        if (["igst_rate", "cgst_rate", "sgst_utgst_rate", "kerala_food_cess_rate"].includes(field)) {
            value = value.replace("%", "");
        }

        if (field === 'igst_rate'){
            const igst = parseFloat(value) || 0
            const half = igst/2

            updated[index].igst_rate = value
            updated[index].cgst_rate = half.toString()
            updated[index].sgst_utgst_rate = half.toString()

            setFormData(updated)
            return
        }
        updated[index][field] = value;
        setFormData(updated);
    };

    // Add new slab row
    const addNewRow = (index) => {
        const current = formData[index];
        if (!current.rate_upto) return;

        const newRow = {
            greater_than: current.rate_upto,
            rate_upto: "",
            taxability_type: "",
            igst_rate: "0%",
            cgst_rate: "0%",
            sgst_utgst_rate: "0%",

            cess_valuation_type: "Not Applicable",
            cess_rate_percentage: "",
            cess_rate_per_unit: "",

            kerala_food_cess_rate: "0%",
            reverse_charge: "No",
            input_tax_credit: "No",
        };

        const updated = [
            ...formData.slice(0, index + 1),
            newRow,
            ...formData.slice(index + 1),
        ];
        setFormData(updated);
    };

    // Prepare payload for API
    const preparePayload = () => {
        return formData.map(row => ({
            greater_than: row.greater_than ? parseFloat(row.greater_than) : null,
            rate_upto: row.rate_upto ? parseFloat(row.rate_upto) : null,
            taxability_type: row.taxability_type || null,
            igst_rate: row.igst_rate ? parseFloat(row.igst_rate) : 0,
            cgst_rate: row.cgst_rate ? parseFloat(row.cgst_rate) : 0,
            sgst_utgst_rate: row.sgst_utgst_rate ? parseFloat(row.sgst_utgst_rate) : 0,
            cess_valuation_type: row.cess_valuation_type || "Not Applicable",
            cess_rate_percentage: row.cess_rate_percentage ? parseFloat(row.cess_rate_percentage) : null,
            cess_rate_per_unit: row.cess_rate_per_unit ? parseFloat(row.cess_rate_per_unit) : null,
            kerala_flood_cess_rate: row.kerala_food_cess_rate ? parseFloat(row.kerala_food_cess_rate) : 0,
            reverse_charge: row.reverse_charge === "yes" ? 1 : 0,
            input_tax_credit: row.input_tax_credit === " yes" ? 1 : 0,
        }));
    };

    // Submit data
const handleSubmit = async () => {
    try {
        const payload = {
            classification_name: classification,
            slabs: preparePayload(),
        };

        const res = await axios.post(`${config.baseurl}create_slab_gst_rate/`, payload);

        if (res.status === 201) {
            toast.success("Slab GST rates saved successfully");

            // Send slabs back to parent
            onSave(payload.slabs);  // <--- important

            // Close modal
            onClose();
        } else {
            toast.error("Failed to save slab rates");
        }
    } catch (error) {
        toast.error("Error saving slab rates");
        console.error(error.response?.data || error.message);
    }
};

    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-2xl w-[950px] shadow-2xl border border-gray-200 max-h-[90vh] overflow-y-auto">

                {/* HEADER */}
                <h2 className="text-2xl font-semibold mb-6 text-center text-gray-900 tracking-wide">
                    Slab Based GST Rate Details
                </h2>

                {/* TABLE HEADER */}
                <div className="grid grid-cols-7 gap-4 py-3 px-4 bg-gray-100 rounded-xl 
                    text-sm font-semibold text-gray-700 border border-gray-200">
                    <div className="col-span-2">
                        <p className="text-center">Slab-wise Item Rate</p>
                        <div className="grid grid-cols-2 text-center text-xs mt-1 font-medium text-gray-500">
                            <span>Greater Than</span>
                            <span>Up To</span>
                        </div>
                    </div>
                    <p className="text-center my-auto">Taxability</p>
                    <p className="text-center my-auto">IGST</p>
                    <p className="text-center my-auto">CGST</p>
                    <p className="text-center my-auto">SGST</p>
                </div>

                {/* DYNAMIC ROWS */}
                {formData.map((row, index) => (
                    <div
                        key={index}
                        className="grid grid-cols-7 gap-4 items-center bg-white p-4 rounded-xl 
                        mb-3 border border-gray-200 shadow-sm hover:shadow-md transition-all"
                    >
                        <input
                            type="number"
                            value={row.greater_than}
                            onChange={(e) => handleChange(index, "greater_than", e.target.value)}
                            className="border rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                            placeholder="Greater Than"
                        />

                        <input
                            type="number"
                            value={row.rate_upto}
                            onChange={(e) => handleChange(index, "rate_upto", e.target.value)}
                            className="border rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                            placeholder="Up To"
                        />

                        <select
                            value={row.taxability_type}
                            onChange={(e) => handleChange(index, "taxability_type", e.target.value)}
                            className="border rounded-lg p-2.5 text-sm bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                        >
                            <option value="">Select</option>
                            <option value="Taxable">Taxable</option>
                            <option value="Exempt">Exempt</option>
                            <option value="Nil Rated">Nil Rated</option>
                            <option value="Non Gst">Non Gst</option>
                        </select>

                        <input
                            type="number"
                            value={row.igst_rate}
                            onChange={(e) => handleChange(index, "igst_rate", e.target.value)}
                            disabled = {isNonTaxable(row.taxability_type)}
                            className={`border rounded-lg p-2.5 text-sm focus:ring-2 outline-none 
                                ${isNonTaxable(row.taxability_type) ? "bg-gray-200 cursor-not-allowed" : ""}`}
                            placeholder="IGST %"
                        />

                        <input
                            type="number"
                            value={row.cgst_rate}
                            onChange={(e) => handleChange(index, "cgst_rate", e.target.value)}
                            disabled={isNonTaxable(row.taxability_type)}
                            className={`border rounded-lg p-2.5 text-sm focus:ring-2 outline-none 
                                ${isNonTaxable(row.taxability_type) ? "bg-gray-200 cursor-not-allowed" : ""}`}
                            placeholder="CGST %"
                        />

                        <input
                            type="number"
                            value={row.sgst_utgst_rate}
                            onChange={(e) => handleChange(index, "sgst_utgst_rate", e.target.value)}
                            disabled = {isNonTaxable(row.taxability_type)}
                            className={`border rounded-lg p-2.5 text-sm focus:ring-2 outline-none 
                                ${isNonTaxable(row.taxability_type) ? "bg-gray-200 cursor-not-allowed" : ""}`}
                            placeholder="SGST %"
                        />

                        <button
                            onClick={() => addNewRow(index)}
                            className="w-9 h-9 flex items-center justify-center bg-blue-600 text-white rounded-full text-xl shadow hover:bg-blue-700 transition"
                        >
                            +
                        </button>
                    </div>
                ))}

                {/* ======= CESS SECTION ======= */}
                <div className="p-5 bg-gray-50 border border-gray-200 rounded-xl shadow-sm mt-6">
                    <h3 className="font-semibold text-gray-800 text-lg mb-3">Cess Rate Details</h3>

                    <div className="space-y-3">
                        <div>
                            <label className="text-sm text-gray-600">Cess Valuation Type</label>
                            <select
                                value={formData[0].cess_valuation_type}
                                onChange={(e) => handleChange(0, "cess_valuation_type", e.target.value)}
                                className="mt-1 w-full border rounded-lg p-2 text-sm"
                            >
                                <option value="Not Applicable">Not Applicable</option>
                                <option value="Based on Quantity">Based on Quantity</option>
                                <option value="Based on Value">Based on Value</option>
                                <option value="Based on Value and Quantity">Based on Value and Quantity</option>
                            </select>
                        </div>

                        {/* Cess Rate Inputs */}
                        <div>
                            <label className="text-sm text-gray-600">Cess Rate</label>
                            {formData[0].cess_valuation_type === "Not Applicable" && (
                                <input type="number" disabled className="mt-1 w-full border rounded-lg p-2 text-sm bg-gray-200 cursor-not-allowed" placeholder="Not Applicable" />
                            )}
                            {formData[0].cess_valuation_type === "Based on Quantity" && (
                                <div className="flex items-center mt-1">
                                    <input
                                        type="number"
                                        value={formData[0].cess_rate_per_unit}
                                        onChange={(e) => handleChange(0, "cess_rate_per_unit", e.target.value)}
                                        className="border rounded-l-lg p-2 text-sm w-full"
                                        placeholder="Rate"
                                    />
                                    <span className="border border-l-0 rounded-r-lg px-3 py-2 text-sm bg-gray-100">/Unit</span>
                                </div>
                            )}
                            {formData[0].cess_valuation_type === "Based on Value" && (
                                <div className="flex items-center mt-1">
                                    <input
                                        type="number"
                                        value={formData[0].cess_rate_percentage}
                                        onChange={(e) => handleChange(0, "cess_rate_percentage", e.target.value)}
                                        className="border rounded-l-lg p-2 text-sm w-full"
                                        placeholder="Cess %"
                                    />
                                    <span className="border border-l-0 rounded-r-lg px-3 py-2 text-sm bg-gray-100">%</span>
                                </div>
                            )}
                            {formData[0].cess_valuation_type === "Based on Value and Quantity" && (
                                <div className="space-y-3 mt-1">
                                    <div className="flex items-center">
                                        <input
                                            type="number"
                                            value={formData[0].cess_rate_percentage}
                                            onChange={(e) => handleChange(0, "cess_rate_percentage", e.target.value)}
                                            className="border rounded-l-lg p-2 text-sm w-full"
                                            placeholder="Cess %"
                                        />
                                        <span className="border border-l-0 rounded-r-lg px-3 py-2 text-sm bg-gray-100">%</span>
                                    </div>
                                    <div className="flex items-center">
                                        <input
                                            type="number"
                                            value={formData[0].cess_rate_per_unit}
                                            onChange={(e) => handleChange(0, "cess_rate_per_unit", e.target.value)}
                                            className="border rounded-l-lg p-2 text-sm w-full"
                                            placeholder="Cess per unit"
                                        />
                                        <span className="border border-l-0 rounded-r-lg px-3 py-2 text-sm bg-gray-100">/Unit</span>
                                    </div>
                                </div>
                            )}
                        </div>

                        <div>
                            <label className="text-sm text-gray-600">Kerala Flood Cess Rate</label>
                            <input
                                type="number"
                                value={formData[0].kerala_food_cess_rate}
                                onChange={(e) => handleChange(0, "kerala_food_cess_rate", e.target.value)}
                                className="mt-1 w-full border rounded-lg p-2 text-sm"
                            />
                        </div>
                    </div>
                </div>

                {/* Additional Details */}
                <div className="p-5 bg-gray-50 border border-gray-200 rounded-xl shadow-sm mt-6">
                    <h3 className="font-semibold text-gray-800 text-lg mb-3">Additional Details</h3>
                    <div className="space-y-3">
                        <div>
                            <label className="text-sm text-gray-600">Eligible for Input Tax Credit</label>
                            <select
                                value={formData[0].input_tax_credit}
                                onChange={(e) => handleChange(0, "input_tax_credit", e.target.value)}
                                className="mt-1 w-full border rounded-lg p-2 text-sm"
                            >
                                <option value="No">No</option>
                                <option value="Yes">Yes</option>
                            </select>
                        </div>

                        <div>
                            <label className="text-sm text-gray-600">Reverse Charge</label>
                            <select
                                value={formData[0].reverse_charge}
                                onChange={(e) => handleChange(0, "reverse_charge", e.target.value)}
                                className="mt-1 w-full border rounded-lg p-2 text-sm"
                            >
                                <option value="No">No</option>
                                <option value="Yes">Yes</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* BUTTONS */}
                <div className="mt-6 flex gap-4">
                    <button onClick={handleSubmit} className="w-full bg-blue-600 text-white p-3 rounded-lg font-medium shadow hover:bg-blue-700 transition">Save</button>
                    <button onClick={onClose} className="w-full bg-gray-500 text-white p-3 rounded-lg font-medium shadow hover:bg-gray-600 transition">Cancel</button>
                </div>

            </div>
        </div>
    );
}
