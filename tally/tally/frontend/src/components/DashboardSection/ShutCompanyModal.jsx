import React, { useState, useMemo } from "react";

export default function ShutCompanyModal({
  companies,
  selectedCompanies,
  setSelectedCompanies,
  selectedCompany,
  onClose,
  onShutSuccess,
}) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredCompanies = useMemo(() => {
    return companies.filter((company) =>
      company.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [companies, searchTerm]);

  const handleShutCompany = (company) => {
    if (window.confirm(`Do you want to shut the company "${company.name}"?`)) {
      setSelectedCompanies((prev) => prev.filter((c) => c.id !== company.id));
      if (selectedCompany?.id === company.id) {
        // reset selectedCompany if needed
      }
      if (onShutSuccess) onShutSuccess(company);
      alert(`Company "${company.name}" shut successfully!`);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center z-1000 bg-black/50">
      <div className="bg-white text-gray-800 rounded-lg p-6 w-96 shadow-lg">
        <h2 className="text-xl font-semibold mb-4 text-center">Shut Company</h2>

        <div className="mb-4">
          <input
            type="text"
            placeholder="Search company..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <h3 className="text-md font-medium mb-2 border-b pb-1">List of Companies</h3>

        <div className="max-h-48 overflow-y-auto border rounded-md">
          {filteredCompanies.length === 0 ? (
            <p className="p-3 text-sm text-gray-500 text-center">No companies found</p>
          ) : (
            filteredCompanies.map((company) => (
              <div
                key={company.id}
                onClick={() => handleShutCompany(company)}
                className="flex justify-between items-center px-3 py-2 cursor-pointer border-b last:border-none hover:bg-red-50"
              >
                <div>
                  <p className="font-medium text-red-700">{company.name}</p>
                  <p className="text-xs text-gray-500">{company.date}</p>
                </div>
                <p className="text-xs font-semibold text-gray-700">{company.id}</p>
              </div>
            ))
          )}
        </div>

        <div className="flex justify-end gap-3 mt-5">
          <button
            onClick={onClose}
            className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
