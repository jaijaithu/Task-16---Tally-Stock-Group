import React, { useState } from "react";
import { MdOutlineClose } from "react-icons/md";

export default function Modal({ modalValue, companyName, onClose }) {
  const [searchTerm, setSearchTerm] = useState("");

  const getTitle = () => {
    switch (modalValue) {
      case "Imported Bank Data":
        return "Name of Bank Ledgers";
      case "Cheque Printing":
      case "Deposit Slip":
        return "Name of Bank";
      case "Post-dated Summary":
      case "Payment Advice":
      case "Ledger":
        return "Name of Ledger";
      case "Payment Gateway Reconciliation":
        return "Name of Payment Gateway Ledger";
      case "Group Summary":
      case "Group Vouchers":
        return "Name of Group";
      default:
        return "";
    }
  };

  const getListTitle = () => {
    switch (modalValue) {
      case "Imported Bank Data":
        return "List of Bank Ledgers";
      case "Cheque Printing":
      case "Deposit Slip":
        return "List of Banks";
      case "Payment Advice":
      case "Ledger":
        return "List of Ledgers";
      case "Payment Gateway Reconciliation":
        return "List of Gateway Ledgers";
      case "Group Summary":
      case "Group Vouchers":
        return "List of Groups";
      default:
        return "List of Items";
    }
  };

  const showTableHeadings = modalValue === "Imported Bank Data";

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50 p-4">
      <div className="bg-white rounded shadow-lg w-full max-w-md relative max-h-[90vh] flex flex-col">
        <div className="flex justify-center items-center bg-blue-500 text-white p-4 rounded-t relative">
          <h1 className="text-lg md:text-xl font-semibold text-center">
            {companyName}
          </h1>
        </div>

        <div className="p-4 overflow-y-auto flex-1">
          <p className="text-lg font-semibold mb-4 text-center text-gray-800">
            {getTitle()}
          </p>
          <div className="mb-4">
            <input
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <div className="flex justify-between items-center mb-1 text-gray-600 border-b border-gray-300">
              <h3 className="font-semibold text-gray-800 text-sm">
                {getListTitle()}
              </h3>
            </div>
            {showTableHeadings && (
              <div className="flex justify-between text-xs font-medium text-gray-600 border-b border-gray-300 pb-1 mb-2">
                <span>Ledger Name</span>
                <span>Account No</span>
              </div>
            )}
            <div className="flex justify-end mb-4">
              <button className="text-blue-600 text-sm hover:underline">
                Create
              </button>
            </div>
            <div className="text-gray-600 border-b border-t border-gray-300">
              <h4 className="font-semibold text-gray-700 text-sm mb-2">
                All Items
              </h4>
              <div className="h-40 overflow-y-auto">
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end space-x-3 border-t border-gray-200 p-3 bg-gray-50 rounded-b">
          <button className="px-4 py-1.5 text-sm bg-blue-500 text-white rounded hover:bg-blue-600">
            OK
          </button>
          <button
            onClick={onClose}
            className="px-4 py-1.5 text-sm border border-gray-400 rounded hover:bg-gray-100"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
