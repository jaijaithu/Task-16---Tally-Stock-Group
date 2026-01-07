import axios from "axios";
import React, { useState, useEffect } from "react";
import config from "../../../../../utils/config";
import { toast } from "react-toastify";
import GSTRateDetails from "./GSTRateDetails";
import ListOfClassification from "../ListOfClassification";
import SlabGstRate from "../SlabGstRate";

const gst_options = [
    'As per company/stock group',
    'Specify Details here',
    'Use GST classification',
    'Specify Slab Based Rate',
    'Specify in voucher'
]

const Non_Taxable = ['Exempt', 'Nil Rated', 'Non Gst']

export default function GstRateHis({ open, onClose, data, onSave }) {
    if (!open) return null;

    console.log('data', data)
    const [showClassificationModal, setShowClassificationModal] = useState(false);
    const [active, setActive] = useState(null);
    const [showGSTModal, setShowGSTModal] = useState(false);
    const [showSlabModal, setShowSlabModal] = useState(false);
    const [slabRates, setSlabRates] = useState([]);
    const today = new Date(). toISOString().split("T")[0]

    const TAXABILITY_OPTIONS = [
        'Exempt',
        'Nil Rated',
        'Non Gst',
        'Taxable'
    ]
    const getClassification = (item) => {
        return (
            item?.gst_classification_id ||
            item?.gst_classification ||
            ""
        )
    }

    const [records, setRecords] = useState(() => {
        if (Array.isArray(data) && data.length > 0) {
            return data.map((item) => ({
                applicable_from: today,
                gst_rate_source: item.gst_rate_source || "",
                gst_classification: getClassification(item),
                slab_rate: item.slab_rate || 'No',
                taxability_type: item.taxability_type || '',
                gst_rate: item.gst_rate || 'No',
                reverse_charge: item.reverse_charge || 'No',
                input_tax_credit: item.input_tax_credit || 'No',
            }))
        }

        if (data && typeof data === "object") {
            return [
                {
                    applicable_from: today,
                    gst_rate_source: data.gst_rate_source || "",
                    gst_classification: getClassification(data) || '',
                    slab_rate: data.slab_rate || '',
                    taxability_type: data.taxability_type || '',
                    gst_rate: data.gst_rate || '',
                    reverse_charge: data.reverse_charge || '',
                    input_tax_credit: data.input_tax_credit || '',
                }
            ]
        }

        return [
            {
                applicable_from:today,
                gst_rate_source: "",
                gst_classification: '',
                slab_rate: '',
                taxability_type: '',
                gst_rate: '',
                reverse_charge: '',
                input_tax_credit: '',
            }
        ]
    })

    const isTaxable = (item) => item.taxability_type === 'Taxable'
  const updateRecords = (index, field, value) => {
    const updated = [...records];
    updated[index][field] = value;

if (field === "gst_rate_source") {
  if (
    value === "As per company/stock group" ||
    value === "Specify in voucher"
  ) {
    updated[index].gst_classification = "";
    updated[index].gst_rate = "No";
    updated[index].slab_rate = "";
    updated[index].taxability_type = "";
    updated[index].reverse_charge = "No";
    updated[index].input_tax_credit = "No";
  }

  if (value === "Specify Details here") {
    updated[index].gst_classification = "";
    updated[index].slab_rate = "Slab Based";
    updated[index].taxability_type = "Taxable"; // ✅ IMPORTANT
  }

  if (value === "Use GST classification") {
    updated[index].gst_rate = "No";
    updated[index].slab_rate = "";
  }

  if (value === 'Specify Slab Based Rate') {
    updated[index].taxability_type="Taxable"
    updated[index].gst_rate="No"
    updated[index].slab_rate="No"
    updated[index].reverse_charge = "No";
    updated[index].input_tax_credit = "No";
    updated[index].gst_classification = "";  
}
}

    if (field === 'taxability_type') {
        if(Non_Taxable.includes(value)) {
            updated[index].gst_rate = 'No'
            updated[index].reverse_charge = 'No'
            updated[index].input_tax_credit = 'No'
        }
    }
    setRecords(updated);
    if (onSave) onSave(updated);
  };

    const isDisabled = (source, field, item) => {
    // 🔴 NON-TAXABLE RULE (ONLY THESE 3 FIELDS)
    if (
        Non_Taxable.includes(item?.taxability_type) &&
        ["gst_rate", "reverse_charge", "input_tax_credit"].includes(field)
    ) {
        return true;
    }

    // 🔒 FULLY LOCKED SOURCES
    if (
        source === "As per company/stock group" ||
        source === "Specify in voucher"
    ) {
        return true;
    }

    // 🧾 Only GST Classification allowed
    if (source === "Use GST classification") {
        return field !== "gst_classification";
    }

    // ✏️ Everything except GST Classification
    if (source === "Specify Details here") {
        return field === "gst_classification";
    }

    // 📊 Slab based → only slab_rate
    if (source === "Specify Slab Based Rate") {
        return field !== "slab_rate";
    }

    return false;
    };

    const getFeild = (source, field, item) => {
        const disabled = isDisabled(source, field);

        // Special case for fields dependent on Taxable
        if (
            ["gst_rate", "reverse_charge", "input_tax_credit"].includes(field) &&
            !isTaxable(item) &&
            !["Specify Details here"].includes(source)
        ) {
            return "bg-gray-200 cursor-not-allowed";
        }

        return disabled ? "bg-gray-200 cursor-not-allowed" : "bg-white cursor-pointer";
    };

    const handleRateChange = (index, field, value) => {
    const updated = [...records];

    // 🟢 If user tries to enable GST Rate
    if (field === "gst_rate" && value === "Yes") {
        // If currently Non-Taxable → force Taxable
        if (Non_Taxable.includes(updated[index].taxability_type)) {
        updated[index].taxability_type = "Taxable";
        }

        setActive(index);
        setShowGSTModal(true);
    }

    updated[index][field] = value;

    setRecords(updated);
    onSave?.(updated);
    };
  
    const handleClassification = (classification) => {
    if (active === null || !classification) return;

    const updated = [...records];

    const hsnCode = classification.hsn_code || "";
    const desc =
        classification.hsn_description ||
        classification.description ||
        classification.name ||
        "";

    updated[active].gst_classification = hsnCode && desc
        ? `${hsnCode} - ${desc}`
        : hsnCode;

    updated[active].gst_rate = classification.gst_rate ?? "No";
    updated[active].taxability_type =
        classification.taxability_type ?? "Taxable";

    setRecords(updated);
    setShowClassificationModal(false);
    onSave?.(updated);
    };

    const handleSaveGSTRateDetails = (updatedGstDetails) => {
        if (active === null) return;

        const updated = [...records];

        // attach slab GST details to the correct record
        updated[active] = {
            ...updated[active],
            gst_rate_details: updatedGstDetails, // 👈 store full object
            gst_rate: "Yes"
        };

        setRecords(updated);

        // propagate to parent if needed
        onSave?.(updated);

        setShowGSTModal(false);
    };

    const handleSaveSlabRates = (slabs) => {
    if (active === null) return;

    const updated = [...records];

    updated[active] = {
        ...updated[active],
        slab_based: "Yes",
        slab_rate_details: slabs
    };

    setRecords(updated);
    onSave?.(updated);
    setShowSlabModal(false);
    };

    /* --------------------------------------------
       Handle submit
    --------------------------------------------- */
  const handleSubmit = async () => {
    onSave(records)
    onClose()
  }

    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-2xl w-[950px] shadow-2xl border border-gray-200 max-h-[90vh] overflow-y-auto">

                <div className="flex justify-between">
                    {/* HEADER */}
                    <h2 className="text-xl font-semibold mb-6 text-center text-gray-800">
                        GST Rate and Related Details (History)
                    </h2>

                    <button
                        onClick={onClose}
                        className="text-red-500 hover:text-red-700 text-2xl"
                    >
                        ✕
                    </button>

                </div>
                {/* TABLE HEADER */}
                <div className='overflow-auto max-h-[70vh]'>
                    <table className="w-full text-sm">
                        <thead className="sticky top-0 bg-gray-100 text-gray-700 shadow-sm text-sm text-center z-10">
                            <tr>
                                <th className="px-3 py-2 whitespace-nowrap">Application Form</th>
                                <th className="px-3 py-2 whitespace-nowrap">GST Rate Details</th>
                                <th className="px-3 py-2 whitespace-nowrap">GST Classification</th>
                                <th className="px-3 py-2 whitespace-nowrap">Set Slab Based Tax Rate</th>
                                <th className="px-3 py-2 whitespace-nowrap">Taxability Type</th>
                                <th className="px-3 py-2 whitespace-nowrap">Set/Alter GST Rate Details</th>
                                <th className="px-3 py-2 whitespace-nowrap">Applicable for Reverser Charge</th>
                                <th className="px-3 py-2 whitespace-nowrap">Eligible for input tax credit</th>
                            </tr>
                        </thead>

                        <tbody>
                            {records.map((item, i) => (
                                <tr key={i}>
                                    <td className="px-3 py-2 whitespace-nowrap">
                                        <input 
                                            type="date" 
                                            value={item.applicable_from}
                                            onChange={(e) =>
                                                updateRecords(i, "applicable_from", e.target.value)
                                            }
                                            className="border rounded-lg px-2 py-1 w-full"
                                        />
                                    </td>

                                    <td className="px-3 py-2 whitespace-nowrap">
                                        <select 
                                            value={item.gst_rate_source}
                                            onChange={(e) =>
                                                updateRecords(i, "gst_rate_source", e.target.value)
                                            }
                                            className="border rounded-lg px-2 py-1 w-full"
                                        >
                                            {gst_options.map((gst) => (
                                                <option 
                                                key={gst}
                                                value={gst}
                                                >
                                                {gst}
                                                </option>
                                            ))}
                                        </select>
                                    </td>

                                    <td className="px-3 py-2 whitespace-nowrap">
                                        <input
                                        type="text"
                                        value={item.gst_classification}
                                        readOnly
                                        disabled={isDisabled(item.gst_rate_source, "gst_classification")}
                                        placeholder={
                                            item.gst_rate_source === "Use GST classification"
                                            ? "Select GST Classification"
                                            : ""
                                        }
                                        className={`border px-2 py-1 w-full ${getFeild(item.gst_rate_source, "gst_classification")}`}
                                        onClick={() => {
                                            if (!isDisabled(item.gst_rate_source, "gst_classification")) {
                                            setActive(i);
                                            setShowClassificationModal(true);
                                            }
                                        }}
                                        />
                                    </td>

                                    <td className="px-3 py-2 whitespace-nowrap">
                                    <select
                                        value={item.slab_rate}
                                        disabled={item.gst_rate_source !== "Specify Slab Based Rate"}
                                        placeholder="Slab Based"
                                        className={`border rounded-lg px-2 py-1 w-full ${
                                            item.gst_rate_source === "Specify Slab Based Rate"
                                                ? "bg-white"
                                                : "bg-gray-200 cursor-not-allowed"
                                            }`}
                                        onChange={(e) => {
                                            const val = e.target.value
                                            updateRecords(i,'slab_rate', val)

                                            if(val === 'Yes') {
                                                setActive(i)
                                                setShowSlabModal(true)
                                            }
                                        }}
                                    >
                                        <option value="No">No</option>
                                        <option value="Yes">Yes</option>
                                    </select>
                                    </td>

                                    <td className="px-3 py-2 whitespace-nowrap">
                                    <select
                                        value={item.taxability_type}
                                        disabled={isDisabled(item.gst_rate_source, "taxability_type")}
                                        onChange={(e) =>
                                        updateRecords(i, "taxability_type", e.target.value)
                                        }
                                        className={`border rounded-lg px-2 py-1 w-full ${getFeild(item.gst_rate_source, "taxability_type")}`}
                                    >
                                        <option value="">Select</option>
                                        {TAXABILITY_OPTIONS.map((opt) => (
                                        <option key={opt} value={opt}>
                                            {opt}
                                        </option>
                                        ))}
                                    </select>
                                    </td>

                                    <td className="px-3 py-2 whitespace-nowrap">
                                    <select 
                                        value={item.gst_rate}
                                        disabled={isDisabled(item.gst_rate_source, "gst_rate",item)}
                                        onChange={(e) =>
                                        handleRateChange(i, "gst_rate", e.target.value)
                                        }
                                        className={`border rounded-lg px-2 py-1 w-full ${
                                        getFeild(item.gst_rate_source, "gst_rate", item)}`}
                                    >
                                        <option value="No">No</option>
                                        <option value="Yes">Yes</option>
                                    </select>
                                    </td>

                                    <td className="px-3 py-2 whitespace-nowrap">
                                        <select 
                                            value={item.reverse_charge}
                                            disabled={isDisabled(item.gst_rate_source, "reverse_charge")}
                                            onChange={(e) =>
                                                handleRateChange(i, "reverse_charge", e.target.value, item)
                                            }
                                            className={`border rounded-lg px-2 py-1 w-full ${
                                                getFeild(item.gst_rate_source, "reverse_charge", item)}`}
                                            >
                                                <option value="No">No</option>
                                                <option value="Yes">Yes</option>
                                            </select>
                                    </td>

                                    <td className="px-3 py-2 whitespace-nowrap">
                                        <select 
                                            value={item.input_tax_credit}
                                            disabled={isDisabled(item.gst_rate_source, "input_tax_credit")}
                                            onChange={(e) =>
                                                handleRateChange(i, "input_tax_credit", e.target.value, item)
                                            }
                                            className={`border rounded-lg px-2 py-1 w-full ${
                                                getFeild(item.gst_rate_source, "input_tax_credit", item)
                                                }`}
                                        >
                                            <option value="No">No</option>
                                            <option value="Yes">Yes</option>
                                        </select>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="px-6 py-3 border-t bg-gray-50 flex justify-end gap-3">
                <button
                    onClick={handleSubmit}
                    className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg shadow"
                >
                    Save
                </button>

                <button
                    onClick={onClose}
                    className="px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg shadow"
                >
                    Close
                </button>
                </div>
                
            </div>

            {showGSTModal && (
                <div className="fixed inset-0 z-60">
                    <GSTRateDetails
                        open={showGSTModal}
                        onClose={() => setShowGSTModal(false)}
                        data={records[active]?.gst_rate_details || data}
                        onSave={handleSaveGSTRateDetails}
                    />
                </div>
            )}

            {showClassificationModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 overflow-y-auto">
                    <div className="w-[500px] max-h-[50vh] overflow-y-auto">
                        <ListOfClassification
                            isOpen={showClassificationModal}
                            onClose={() => setShowClassificationModal(false)}
                            onSelect={handleClassification}
                        />
                    </div>
                </div>
            )}

            {showSlabModal && (
                <SlabGstRate
                    isOpen={showSlabModal}
                    onClose={() => setShowSlabModal(false)}
                    data={records[active]?.slab_rate_details || []}
                    onSave={handleSaveSlabRates}
                />
            )}
        </div>
    )
}
