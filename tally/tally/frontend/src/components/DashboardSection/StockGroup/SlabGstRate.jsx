import axios from "axios";
import React, { useState } from "react";
import config from "../../../../utils/config";
import { toast } from "react-toastify";

export default function SlabGstRate({ isOpen, onClose, classification, onSave }) {
    const [formData, setFormData] = useState([
        { greater_than: 0, rate_upto: "", taxability_type: "Taxable", gst_rate: "" }
    ]);

    if (!isOpen) return null;

    // , || !classification
    // console.log('classification', classification)

    const handleChange = (index, field, value) => {
        const updated = [...formData];
        updated[index][field] = value;
        setFormData(updated);
    };

    const handleTaxChange = (index, value) => {
        const updated = [...formData];
        updated[index].taxability_type = value;

        if (value !== "Taxable") updated[index].gst_rate = "";
        setFormData(updated);
    };

    const addNewRow = (index) => {
        const current = formData[index];
        if (!current.rate_upto) return;

        const newRow = {
            greater_than: current.rate_upto,
            rate_upto: "",
            taxability_type: "",
            gst_rate: ""
        };

        const updated = [
            ...formData.slice(0, index + 1),
            newRow,
            ...formData.slice(index + 1)
        ];

        setFormData(updated);
    };


    const handleSubmit = async () => {
        try {
            const newSlabs = formData.map((item) => ({
                ...item,
                gst_rate:
                    item.taxability_type === 'Taxable' && item.gst_rate !== ''
                        ? item.gst_rate
                        : null
            }))

            const payload = {
                classification_name: classification,   // ✔ FIXED (backend expects this)
                slabs: newSlabs                        // ✔ slab list
            };
            console.log('payload', payload)
            const res = await axios.post(
                `${config.baseurl}create_slab_gst_rate/`,
                payload
            );

            if (res.status === 200 || res.status === 201) {
                toast.success("Slab GST rates saved successfully");
                onSave(newSlabs)
            } else {
                console.error('Failed to save slab rates:', error)
                toast.error("Failed to save slab rates");
            }
        } catch (error) {
            console.error('Error while saving the slab rate:', error)
            toast.error("Error saving slab rates");
        }
    };

    return (
        <div className="fixed inset-0 bg-black/20 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-xl w-[650px] shadow-xl">
                <h2 className="text-lg font-semibold mb-3 text-center">
                    Slab Based GST Rate
                </h2>

                {/* TABLE HEADERS */}
                <div className="grid grid-cols-4 gap-6 mb-4 text-sm font-semibold text-gray-700">
                    <div>
                        <p className="text-center">Slab-wise Item Rate</p>
                        <div className="grid grid-cols-2 text-center text-xs mt-1 font-medium">
                            <span>Greater Than</span>
                            <span>Up To</span>
                        </div>
                    </div>
                    <p className="text-center">Taxability Type</p>
                    <p className="text-center">GST Rate</p>
                </div>

                {/* DYNAMIC ROWS */}
                {formData.map((row, index) => (
                    <div
                        key={index}
                        className="grid grid-cols-4 gap-6 items-center bg-gray-50 p-4 rounded-xl mb-3 border border-gray-200 shadow-sm"
                    >
                        {/* Greater / Upto */}
                        <div className="grid grid-cols-2 gap-3">
                            <input
                                type="number"
                                value={row.greater_than}
                                onChange={(e) =>
                                    handleChange(index, "greater_than", e.target.value)
                                }
                                className="border rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-blue-400 outline-none"
                                placeholder="0"
                            />
                            <input
                                type="number"
                                value={row.rate_upto}
                                onChange={(e) =>
                                    handleChange(index, "rate_upto", e.target.value)
                                }
                                onKeyDown={(e) => e.key === "Enter" && addNewRow(index)}
                                className="border rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-blue-400 outline-none"
                                placeholder="0"
                            />
                        </div>

                        {/* Taxability */}
                        <select
                            value={row.taxability_type}
                            onChange={(e) => handleTaxChange(index, e.target.value)}
                            className="border rounded-lg p-2.5 text-sm bg-white focus:ring-2 focus:ring-blue-400 outline-none"
                        >
                            <option value="">Select</option>
                            <option value="Exempt">Exempt</option>
                            <option value="Nil Rated">Nil Rated</option>
                            <option value="Non GST">Non GST</option>
                            <option value="Taxable">Taxable</option>
                        </select>

                        {/* GST Rate */}
                        <input
                            type="number"
                            value={row.gst_rate}
                            onChange={(e) =>
                                handleChange(index, "gst_rate", e.target.value)
                            }
                            disabled={row.taxability_type !== "Taxable"}
                            className={`border rounded-lg p-2.5 text-sm outline-none focus:ring-2 
                                ${row.taxability_type !== "Taxable"
                                ? "bg-gray-200 cursor-not-allowed"
                                : "bg-white cursor-pointer"
                            }`}
                            placeholder="GST %"
                        />

                        {/* ADD ROW BUTTON */}
                        <div className="flex justify-center">
                            <button
                                onClick={() => addNewRow(index)}
                                className="w-8 h-8 flex items-center justify-center bg-blue-600 text-white rounded-full shadow hover:bg-blue-700 transition text-lg"
                            >
                                +
                            </button>
                        </div>
                    </div>
                ))}

                {/* ACTION BUTTONS */}
                <div className="flex gap-4 mt-8">
                    <button
                        type="button"
                        className="flex-1 bg-green-600 text-white py-3 rounded-xl font-medium shadow-lg hover:bg-green-700 transition"
                        onClick={handleSubmit}
                    >
                        Save
                    </button>

                    <button
                        type="button"
                        onClick={onClose}
                        className="flex-1 bg-gray-600 text-white py-3 rounded-xl font-medium shadow-lg hover:bg-gray-700 transition"
                    >
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );
}
