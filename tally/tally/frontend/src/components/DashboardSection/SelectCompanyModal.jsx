import React from "react";

export default function SelectCompanyModal({
  tempSelectedCompany,
  setTempSelectedCompany,
  selectedCompanies,
  setSelectedCompanies,
  companies,
  onClose,
  onConfirm
}) {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-1000 bg-black/50">
      <div className="bg-white text-gray-800 rounded-lg p-6 w-[550px] shadow-lg">
        <h2 className="text-xl font-semibold mb-4 text-center">Select Company</h2>

        <div className="mb-4">
          <input
            type="text"
            placeholder="Select company"
            value={tempSelectedCompany ? tempSelectedCompany.name : ""}
            readOnly
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <h3 className="text-md font-medium mb-2 border-b pb-1">List of Companies</h3>

        <div className="flex flex-col items-end gap-2 mb-3">
          <button className="text-sm text-emerald-700 hover:underline">Create Company</button>
          <button className="text-sm text-emerald-700 hover:underline">Select Remote Company</button>
          <button className="text-sm text-emerald-700 hover:underline">Specific Path</button>
          <button className="text-sm text-emerald-700 hover:underline">Select From Drive</button>
        </div>

        <div className="grid grid-cols-3 text-sm font-semibold text-gray-700 border-b pb-1 mb-1">
          <span>Date PathName</span>
          <span className="text-center">Number</span>
          <span className="text-right">Period</span>
        </div>

        <p className="text-xs text-gray-600 mb-2">
          Path: <span className="text-gray-800 font-medium">C:\User\public\TallyReact\data</span>
        </p>

        <div className="max-h-48 overflow-y-auto border rounded-md">
          {companies.map((company) => (
            <div
              key={company.id}
              onClick={() => setTempSelectedCompany(company)}
              className={`grid grid-cols-3 px-3 py-2 cursor-pointer border-b last:border-none items-center hover:bg-emerald-50 ${
                tempSelectedCompany?.id === company.id ? "bg-emerald-100" : "bg-white"
              }`}
            >
              <div className="flex flex-col">
                <span className="font-medium">{company.name}</span>
                <span className="text-xs text-gray-500">{company.date}</span>
              </div>
              <p className="text-xs text-center font-semibold text-gray-700">{company.id}</p>
              <p className="text-xs text-right text-gray-600">{company.period}</p>
            </div>
          ))}
        </div>

        <div className="flex justify-end gap-3 mt-5">
          {tempSelectedCompany && (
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
