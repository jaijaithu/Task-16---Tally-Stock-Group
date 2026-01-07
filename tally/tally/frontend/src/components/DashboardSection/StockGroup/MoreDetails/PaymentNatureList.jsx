import React from "react";

export default function PaymentNatureModal({ open, onClose, payments, onSelect }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white w-[500px] rounded-xl shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="flex justify-between items-center px-5 py-3 border-b">
          <h3 className="font-semibold text-gray-800">
            Select Nature of Payment
          </h3>
          <button
            onClick={onClose}
            className="text-red-500 font-bold text-lg"
          >
            ✕
          </button>
        </div>

        {/* List */}
        <div className="max-h-[350px] overflow-auto">
          {payments.length > 0 ? (
            payments.map((item) => (
              <div
                key={item.id}
                onClick={() => {
                  onSelect(item);
                  onClose();
                }}
                className="px-5 py-3 border-b cursor-pointer hover:bg-blue-50"
              >
                <p className="font-medium text-gray-700">{item.name}</p>
              </div>
            ))
          ) : (
            <p className="p-5 text-center text-gray-500">
              No records found
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
