import axios from "axios";
import React, { useEffect, useState } from "react";
import { nanoid } from "nanoid";
import config from "../../../../../utils/config";
import { toast } from "react-toastify";
import ListofPaymentNature from "./ListofPaymentNature";

export default function TdsDetailsHis({ open, onClose, data, onSave }) {
  if (!open) return null;

  const today = new Date().toISOString().split("T")[0];

  const [reports, setReports] = useState([]);
  const [paymentModal, setPaymentModal] = useState(false);
  const [activeRowId, setActiveRowId] = useState(null);

  /* --------------------------------------------------
     INITIALIZE DATA (runs ONLY once per open)
  -------------------------------------------------- */
  useEffect(() => {
    if (!open || reports.length) return;

    if (data) {
      const items = Array.isArray(data) ? data : [data];
      setReports(
        items.map((item) => ({
          row_id: nanoid(),
          applicable_from: item.applicable_from || today,
          nature_of_payment: item.nature_of_payment ?? null,
          nature_of_payment_label: item.nature_of_payment_label || "",
        }))
      );
    } else {
      setReports([
        {
          row_id: nanoid(),
          applicable_from: today,
          nature_of_payment: null,
          nature_of_payment_label: "",
        },
      ]);
    }
  }, [open, data, reports.length]);

  /* --------------------------------------------------
     UPDATE ROW BY ID (SAFE)
  -------------------------------------------------- */
  const updateByRowId = (rowId, fields) => {
    setReports((prev) => {
      const updated = prev.map((row) =>
        row.row_id === rowId ? { ...row, ...fields } : row
      );
      onSave?.(updated);
      return updated;
    });
  };

  /* --------------------------------------------------
     ADD NEW ROW
  -------------------------------------------------- */
  const addNewRow = () => {
    setReports((prev) => [
      ...prev,
      {
        row_id: nanoid(),
        applicable_from: today,
        nature_of_payment: null,
        nature_of_payment_label: "",
      },
    ]);
  };

  /* --------------------------------------------------
     SAVE
  -------------------------------------------------- */
  const handleSubmit = () => {
    onSave?.(reports);
    onClose();
  };

  return (
    <>
      {/* MAIN MODAL */}
      <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-40">
        <div className="bg-white rounded-2xl shadow-2xl w-[900px] max-h-[90vh] overflow-hidden">
          
          {/* HEADER */}
          <div className="flex items-center justify-between px-6 py-4 border-b">
            <h2 className="text-lg font-semibold">TDS Details (History)</h2>
            <button onClick={onClose} className="text-red-500 text-xl font-bold">
              ✕
            </button>
          </div>

          {/* TABLE */}
          <div className="overflow-auto max-h-[70vh]">
            <table className="w-full text-sm">
              <thead className="sticky top-0 bg-gray-100 text-center">
                <tr>
                  <th className="px-3 py-2">Applicable From</th>
                  <th className="px-3 py-2">Nature of Payment</th>
                  <th className="px-3 py-2">Action</th>
                </tr>
              </thead>

              <tbody>
                {reports.map((item) => (
                  <tr key={item.row_id}>
                    <td className="px-3 py-2">
                      <input
                        type="date"
                        min={today}
                        value={item.applicable_from}
                        onChange={(e) =>
                          updateByRowId(item.row_id, {
                            applicable_from: e.target.value,
                          })
                        }
                        className="border rounded-lg px-2 py-1 w-full"
                      />
                    </td>

                    <td className="px-3 py-2">
                      <input
                        type="text"
                        readOnly
                        value={item.nature_of_payment_label}
                        placeholder="Click to select"
                        onClick={() => {
                          setActiveRowId(item.row_id);
                          setPaymentModal(true);
                        }}
                        className="border rounded-lg px-2 py-1 w-full cursor-pointer bg-gray-50"
                      />
                    </td>

                    <td className="px-3 py-2 text-center">
                      {reports[reports.length - 1].row_id === item.row_id && (
                        <button
                          onClick={addNewRow}
                          className="text-blue-600 font-semibold hover:underline"
                        >
                          + Add
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* FOOTER */}
          <div className="px-6 py-3 border-t bg-gray-50 flex justify-end gap-2">
            <button
              onClick={handleSubmit}
              className="px-4 py-2 bg-emerald-600 text-white rounded-lg"
            >
              Save
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2 bg-gray-600 text-white rounded-lg"
            >
              Close
            </button>
          </div>
        </div>
      </div>

      {/* PAYMENT NATURE MODAL */}
      {paymentModal && (
        <ListofPaymentNature
          isOpen={paymentModal}
          onClose={() => {
            setPaymentModal(false);
            setActiveRowId(null);
          }}
          onSelect={(item) => {
            if (!activeRowId) return;

            updateByRowId(activeRowId, {
              nature_of_payment: item?.id ?? null,
              nature_of_payment_label: item?.name ?? "Any",
            });

            setPaymentModal(false);
            setActiveRowId(null);
          }}
        />
      )}
    </>
  );
}
