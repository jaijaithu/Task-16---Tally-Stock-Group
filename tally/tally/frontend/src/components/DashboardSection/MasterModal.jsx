import React, { useState, useMemo } from "react";
import { MdOutlineClose } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import StockGroupModal from "./StockGroup/StockGroupModal";

export default function MasterModal({
  mastersOptionValue,
  companyName,
  onClose,
}) {
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState("");
  const [showAllItems, setShowAllItems] = useState(false);
  const [openStockGroupModal, setOpenStockGroupModal] = useState(false);

  const masterLists = useMemo(() => {
    if (mastersOptionValue === "Create" || mastersOptionValue === "Alter") {
      return {
        "Accounting Masters": [
          "Group",
          "Ledger",
          "Cost Category",
          "Cost Centre",
          "Cost Centre Class",
          "Currency",
          "Rates of Exchange",
          "Budget",
          "Scenario",
          "Voucher Type",
          "Credit Limit",
        ],
        "Inventory Masters": [
          "Stock Group",
          "Stock Category",
          "Stock Item",
          "Unit",
          "Godown",
          "Price Levels",
          "Price List (Stock Group)",
          "Price List (Stock Category)",
          "Location",
        ],
        "Payroll Masters": [
          "Employee Category",
          "Employee Group",
          "Employee",
          "Units (Work)",
          "Location",
          "Pay head",
          "Attendance or production type",
          "Payroll voucher type",
        ],
        "Statutory Masters": ["GST Registration", "GST Classification"],
        "Statutory Details": ["Company GST Details", "PAN/CIN Details"],
      };
    } else if (mastersOptionValue === "Chart of Accounts") {
      return {
        "Accounting Masters": [
          "Group",
          "Ledger",
          "Voucher type",
          "Cost Categories",
          "Cost Centers",
          "Currencies",
          "Budgets",
          "Scenarios",
        ],
        "Inventory Masters": [
          "Stock Group",
          "Stock Category",
          "Stock Item",
          "Unit",
          "Godown",
        ],
        "Payroll Masters": [
          "Employee Category",
          "Employee Group",
          "Employee",
          "Pay head",
          "Attendance or production type",
        ],
      };
    } else {
      return {};
    }
  }, [mastersOptionValue]);

  const allSubheadings = Object.entries(masterLists);

  const visibleSubheadings = showAllItems
    ? allSubheadings
    : allSubheadings.slice(0, 3);

  // ⬇️ Navigation on clicking menu item
  const handleNavigate = (item) => {
    if (item === "Stock Group") {
      const path = item.toLowerCase().replace(/\s+/g, "_");
      navigate(`/${path}`);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50 p-4">
      <div className="bg-white rounded shadow-lg w-full max-w-md relative max-h-[90vh] flex flex-col">
        <div className="flex justify-center items-center bg-emerald-700 text-white p-4 rounded-t relative">
          <h1 className="text-xl md:text-2xl font-bold text-center">{companyName}</h1>
          <button
            onClick={onClose}
            className="absolute right-4"
          >
            <MdOutlineClose size={24} />
          </button>
        </div>
        <div className="p-4 overflow-y-auto flex-1">
          <p className=" text-xl font-medium mb-4 text-center">
            {mastersOptionValue === "Create"
              ? "Master Creation"
              : mastersOptionValue === "Alter"
              ? "Master Alteration"
              : "Chart of Accounts"}
          </p>
          <div className="mb-4">
            <input
              type="text"
              placeholder="Search items..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <hr className="mb-2" />
          <div className="mb-2 flex justify-between items-center">
            <h3 className="font-semibold text-gray-800">List of Masters</h3>
          </div>
          <hr className="mb-2" />
          <div className="flex justify-end space-x-2 mb-2">
            <button className="text-blue-600 text-sm hover:underline">
              Change Company
            </button>
          </div>
          {(mastersOptionValue === "Create" || mastersOptionValue === "Alter") && (
            <div className="flex justify-end space-x-2 mb-4">
              <button
                className="text-blue-600 text-sm hover:underline"
                onClick={() => setShowAllItems(!showAllItems)}
              >
                {showAllItems ? "Show Less" : "Show More"}
              </button>
            </div>
          )}
          <hr className="mb-4" />
          <div className="space-y-6">
            {visibleSubheadings.map(([subheading, items]) => {
              const filteredItems = items.filter((item) =>
                item.toLowerCase().includes(searchTerm.toLowerCase())
              );

              return (
                <div key={subheading}>
                  <h3 className="font-semibold text-gray-700 text-sm mb-2">
                    {subheading}
                  </h3>
                  <ul className="space-y-1 ml-2">
                    {filteredItems.map((item, index) => (
                      <li
                        key={index}
                        className="text-gray-700 text-sm cursor-pointer hover:text-blue-600"
                        onClick={() => handleNavigate(item)}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>

    </div>
  );
}
