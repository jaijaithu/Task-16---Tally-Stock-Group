import React, { useState } from "react"; 
import ListOfClassification from "../ListOfClassification";

const hsn_options = [
  "As per company/stock group",
  "Specify Details here",
  "Use GST classification",
  "Specify in voucher",
];

export default function HsnDetailsHis({ open, onClose, data, onSave }) {
  if (!open) return null;
  console.log('data',data)

  const today = new Date().toISOString().split("T")[0];

  const getClassification = (item) => {
    return item?.hsn_gst_classification || "";
  };

  const [records, setRecords] = useState(() => {
    if (Array.isArray(data) && data.length > 0) {
      return data.map((item) => ({
        applicable_from: today,
        hsn_source: item.hsn_source || "",
        hsn_gst_classification: getClassification(item),
        hsn_code: item.hsn_code || "",
        hsn_description: item.hsn_description || "",
      }));
    }

    if (data && typeof data === "object") {
      return [
        {
          applicable_from: today,
          hsn_source: data.hsn_source || "",
          hsn_gst_classification: getClassification(data),
          hsn_code: data.hsn_code || "",
          hsn_description: data.hsn_description || "",
        },
      ];
    }

    return [
      {
        applicable_from: today,
        hsn_source: "",
        hsn_gst_classification: "",
        hsn_code: "",
        hsn_description: "",
      },
    ];
  });

  const [showClassificationModal, setShowClassificationModal] = useState(false);
  const [activeRow, setActiveRow] = useState(null);

  const isDisabled = (source, field) => {
    if (
      source === "As per company/stock group" ||
      source === "Specify in voucher"
    ) {
      return true;
    }

    if (source === "Specify Details here") {
      return field === "gst_classification";
    }

    if (source === "Use GST classification") {
      return field !== "gst_classification";
    }

    return false;
  };

  const updateRecords = (index, field, value) => {
    const updated = [...records];
    updated[index][field] = value;

    if (field === "hsn_source") {
      if (
        value === "As per company/stock group" ||
        value === "Specify in voucher"
      ) {
        updated[index].hsn_gst_classification = "";
        updated[index].hsn_code = "";
        updated[index].hsn_description = "";
      }

      if (value === "Specify Details here") {
        updated[index].hsn_gst_classification = "";
      }

      if (value === "Use GST classification") {
        updated[index].hsn_code = "";
        updated[index].hsn_description = "";
      }
    }

    setRecords(updated);
    onSave?.(updated);
  };

  const handleSubmit = () => {
    console.log('Saved HSN details History', records)
    onSave(records);
    onClose();
  };

  return (
    <>
      {/* MAIN MODAL */}
      <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-40">
        <div className="bg-white rounded-2xl shadow-2xl w-[900px] max-h-[90vh] overflow-hidden">

          {/* Header */}
          <div className="flex justify-between px-6 py-4 border-b">
            <h2 className="text-lg font-semibold">
              GST – HSN/SAC Related Details (History)
            </h2>
            <button onClick={onClose} className="text-xl text-red-500">✕</button>
          </div>

          {/* Table */}
          <div className="overflow-auto max-h-[70vh]">
            <table className="w-full text-sm">
              <thead className="sticky top-0 bg-gray-100">
                <tr>
                  <th className="px-2 py-1 whitespace-nowrap">Application From</th>
                  <th className="px-2 py-1 whitespace-nowrap">HSN/SAC Details</th>
                  <th className="px-2 py-1 whitespace-nowrap">GST Classification</th>
                  <th className="px-2 py-1 whitespace-nowrap">HSN/SAC</th>
                  <th className="px-2 py-1 whitespace-nowrap">Description</th>
                </tr>
              </thead>
              <tbody>
                {records.map((row, id) => (
                  <tr key={id} className="text-center">
                    <td className="px-2 py-1 whitespace-nowrap">
                      <input
                        type="date"
                        value={row.applicable_from}
                        onChange={(e) =>
                          updateRecords(id, "applicable_from", e.target.value)
                        }
                        className="border rounded px-2 py-1 w-full"
                      />
                    </td>

                    <td className="px-2 py-1 whitespace-nowrap">
                      <select
                        value={row.hsn_source}
                        onChange={(e) =>
                          updateRecords(id, "hsn_source", e.target.value)
                        }
                        className="border rounded px-2 py-1 w-full"
                      >
                        <option value="">Select</option>
                        {hsn_options.map((hsn) => (
                          <option key={hsn} value={hsn}>
                            {hsn}
                          </option>
                        ))}
                      </select>
                    </td>

                    {/* GST CLASSIFICATION INPUT */}
                    <td className="px-2 py-1 whitespace-nowrap">
                      <input
                        type="text"
                        value={row.hsn_gst_classification || ""}
                        readOnly
                        placeholder={
                          row.hsn_source === "Use GST classification"
                            ? "Select GST Classification"
                            : ""
                        }
                        onClick={() => {
                          if (row.hsn_source === "Use GST classification") {
                            setActiveRow(id);
                            setShowClassificationModal(true);
                          }
                        }}
                        className={`border rounded px-2 py-1 w-full
                          ${
                            row.hsn_source === "Use GST classification"
                              ? "bg-white cursor-pointer"
                              : "bg-gray-200 cursor-not-allowed"
                          }`}
                      />
                    </td>

                    <td className="px-2 py-1 whitespace-nowrap">
                      <input
                        type="text"
                        value={row.hsn_code}
                        disabled={isDisabled(row.hsn_source, "hsn_code")}
                        onChange={(e) =>
                          updateRecords(id, "hsn_code", e.target.value)
                        }
                        className={`border rounded px-2 py-1 w-full ${
                          isDisabled(row.hsn_source, "hsn_code") ? "bg-gray-200" : "bg-white"
                        }`}
                      />
                    </td>

                    <td className="px-2 py-1 whitespace-nowrap">
                      <input
                        type="text"
                        value={row.hsn_description}
                        disabled={isDisabled(row.hsn_source, "hsn_description")}
                        onChange={(e) =>
                          updateRecords(id, "hsn_description", e.target.value)
                        }
                        className={`border rounded px-2 py-1 w-full ${
                          isDisabled(row.hsn_source, "hsn_description") ? "bg-gray-200" : "bg-white"
                        }`}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-2 p-4 border-t">
            <button
              onClick={handleSubmit}
              className="bg-emerald-600 text-white px-4 py-2 rounded"
            >
              Save
            </button>
            <button
              onClick={onClose}
              className="bg-gray-600 text-white px-4 py-2 rounded"
            >
              Close
            </button>
          </div>
        </div>
      </div>

      {/* ✅ GST CLASSIFICATION MODAL */}
      {showClassificationModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 overflow-y-auto">
          <div className="w-[500px] max-h-[50vh] overflow-y-auto">
            <ListOfClassification
              isOpen={showClassificationModal} // required for its internal check
              onClose={() => setShowClassificationModal(false)}
              onSelect={(classification) => {
                const updated = [...records];
                updated[activeRow].hsn_gst_classification = classification.name;
                setRecords(updated);
                setShowClassificationModal(false);
              }}
            />

          </div>
        </div>
      )}
    </>
  );
}
