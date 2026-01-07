import React from "react";

export default function CompanyModal({
  selectedCompany,
  setSelectedCompany,
  companies,
  onClose,
  onConfirm
}) {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-1000 bg-black/50">
      <div className="bg-white text-gray-800 rounded-lg p-6 w-96 shadow-lg">
        <h2 className="text-xl font-semibold mb-4 text-center">Change Company</h2>

        <div className="mb-4">
          <input
            type="text"
            placeholder="Select company"
            value={selectedCompany ? selectedCompany.name : ""}
            readOnly
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <h3 className="text-md font-medium mb-2 border-b pb-1">List of Companies</h3>

        <div className="flex flex-col items-end gap-2 mb-3">
          <button className="text-sm text-emerald-700 hover:underline">Create Company</button>
          <button className="text-sm text-emerald-700 hover:underline">Alter Company</button>
          <button className="text-sm text-emerald-700 hover:underline">Select Company</button>
          <button className="text-sm text-emerald-700 hover:underline">Shut Company</button>
        </div>

        <div className="max-h-48 overflow-y-auto border rounded-md">
          {companies.map((company) => (
            <div
              key={company.id}
              onClick={() => setSelectedCompany(company)}
              className={`flex justify-between items-center px-3 py-2 cursor-pointer border-b last:border-none hover:bg-emerald-50 ${
                selectedCompany?.id === company.id ? "bg-emerald-100" : "bg-white"
              }`}
            >
              <div>
                <p className="font-medium">{company.name}</p>
                <p className="text-xs text-gray-500">{company.date}</p>
              </div>
              <p className="text-xs font-semibold text-gray-700">{company.id}</p>
            </div>
          ))}
        </div>

        <div className="flex justify-end gap-3 mt-5">
          {selectedCompany && (
            <button
              onClick={onConfirm}
              className="bg-emerald-600 text-white px-4 py-2 rounded-md hover:bg-emerald-700"
            >
              OK
            </button>
          )}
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
