import React from "react";

export default function PeriodModal({
  tempPeriodFrom,
  setTempPeriodFrom,
  tempPeriodTo,
  setTempPeriodTo,
  onClose,
  onConfirm
}) {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-1000 bg-black/50">
      <div className="bg-white text-gray-800 rounded-lg p-6 w-80">
        <h2 className="text-lg font-semibold mb-4 text-center">Change Period</h2>

        <label className="block text-sm mb-1">From</label>
        <input
          type="date"
          value={tempPeriodFrom}
          onChange={(e) => setTempPeriodFrom(e.target.value)}
          className="w-full border border-gray-300 rounded-md p-2 mb-3"
        />

        <label className="block text-sm mb-1">To</label>
        <input
          type="date"
          value={tempPeriodTo}
          onChange={(e) => setTempPeriodTo(e.target.value)}
          className="w-full border border-gray-300 rounded-md p-2 mb-4"
        />

        <div className="flex justify-end gap-3">
          <button
            onClick={onConfirm}
            className="bg-emerald-600 text-white px-4 py-2 rounded-md hover:bg-emerald-700"
          >
            OK
          </button>
          <button
            onClick={onClose}
            className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
