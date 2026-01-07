import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTimes,
  faChevronLeft,
  faChevronDown,
} from "@fortawesome/free-solid-svg-icons";
import MoreDetails from "./StockGroup/MoreDetails/MoreDetails";

export default function Toolbar({
  isOpen,
  toggleSidebar,
  setShowDateModal,
  setShowPeriodModal,
  setShowCompanyModal,
  setShowSelectCompanyModal,
  setShowShutCompanyModal,
  formDatas,
  onUpdate,
}) {
  console.log('formDatas', formDatas)
  const [showMoreDetails, setShowMoreDetails] = useState(false)
  const [selectedOption, setSelectedOption] = useState('')
  const [openDropdown, setOpenDropdown] = useState(null);
  const [selectedDateOption, setSelectedDateOption] = useState("Date");
  const [selectedCompanyOption, setSelectedCompanyOption] = useState("Company");
  const [selectedMonthlyOption, setSelectedMonthlyOption] = useState("Monthly");
  const [showProfit, setShowProfit] = useState(true);
  const [showStockGroupModal, setShowStockGroupModal] = useState(false);
  const [showStockItemSub, setShowStockItemSub] = useState(false);
  const [showGroupWiseSub, setShowGroupWiseSub] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const location = useLocation();
  const navigate = useNavigate()

  const isVoucher = location.pathname === "/vouchers";
  const isDayBook = location.pathname === "/daybook";
  const isBanking = location.pathname === "/banking_activities";
  const isChequeRegister = location.pathname === "/cheque_register";
  const isBalanceProfitRatio = location.pathname === "/balance_profit_ratio";
  const isStockSummary = location.pathname === "/stock_summary";
  const isCashFundFlow = location.pathname === "/cash_fund_flow";
  const isTrailBalance = location.pathname === "/trial_balance";
  const isStockGroup = location.pathname === "/stock_group";
  const isStockGroupCreation = location.pathname === "/stock_group_creation(Sec)";
  const isGstClassification = location.pathname === "/gst_classification_creation";

  const toggleDropdown = (menu) =>
    setOpenDropdown((prev) => (prev === menu ? null : menu));

  const handleSelect = (menu, option) => {
    if (menu === "date") {
      setSelectedDateOption(option);
      if (option === "Date") setShowDateModal(true);
      if (option === "Period") setShowPeriodModal(true);
    } else if (menu === "company") {
      setSelectedCompanyOption(option);
      if (option === "Company") setShowCompanyModal(true);
      if (option === "Select Company") setShowSelectCompanyModal(true);
      if (option === "Shut Company") setShowShutCompanyModal(true);
    } else if (menu === "monthly") {
      setSelectedMonthlyOption(option);
    }
    setOpenDropdown(null);
  };

  const companyOptions = ["Company", "Select Company", "Shut Company"];
  const monthlyOptions = ["Monthly", "Quarterly", "Daily"];

  const getToolbarExtras = () => {
    if (isVoucher) {
      return [
        "Contra",
        "Payment",
        "Receipt",
        "Journal",
        "Sales",
        "Purchase",
        "Other Vouchers",
        "Change Mode",
        "More Details",
      ];
    } else if (isDayBook) {
      return ["Voucher Type"];
    } else if (isBanking) {
      return ["Bank Ledger"];
    } else if (isStockGroup) {
      return ["Other Vouchers", "More Details"];
    } else if (isStockGroupCreation) {
      return ["Other Vouchers", "More Details"];
    } else if (isGstClassification) {
      return ["Other Vouchers", "More Details"];
    }
    return [];
  };

  const navigateToNavOption = (option) => {
    if (option === 'More Details' && isStockGroup) {
      setShowMoreDetails(true)
    }
  }
  const toolbarExtras = getToolbarExtras();

  return (
    <>
      <div
        className={`fixed md:static top-[60px] inset-y-0 right-0 transform ${
          isOpen ? "translate-x-0" : "translate-x-full"
        } md:translate-x-0 transition-transform duration-300 ease-in-out bg-linear-to-b from-teal-800 to-emerald-700 text-white w-64 z-20 min-h-[calc(100vh-60px)] shadow-lg`}
      >
        <div className="p-4 h-full font-inter">
          <div className="flex justify-between items-center mb-4 md:hidden">
            <div></div>
            <FontAwesomeIcon
              icon={faTimes}
              className="w-6 h-6 cursor-pointer hover:text-emerald-300"
              onClick={toggleSidebar}
            />
          </div>

          <ul className="space-y-3">
            {isBanking ||
            isChequeRegister ||
            isBalanceProfitRatio ||
            isStockSummary ||
            isCashFundFlow ||
            isTrailBalance ||
            isStockGroup ||
            isStockGroupCreation ||
            isGstClassification
             ? (
              <li>
                <button
                  onClick={() => setShowPeriodModal(true)}
                  className="flex items-center justify-between w-full px-4 py-2 rounded-md text-left font-medium hover:bg-emerald-600 transition-colors duration-200"
                >
                  <span>Period</span>
                </button>
              </li>
            ) : (
              <li>
                <button
                  onClick={() => toggleDropdown("date")}
                  className={`flex items-center justify-between w-full px-4 py-2 rounded-md text-left font-medium hover:bg-emerald-600 transition-colors duration-200 ${
                    openDropdown === "date" ? "bg-emerald-700" : ""
                  }`}
                >
                  <span>{selectedDateOption}</span>
                  <FontAwesomeIcon
                    icon={
                      openDropdown === "date" ? faChevronDown : faChevronLeft
                    }
                    className="text-emerald-200"
                  />
                </button>
                {openDropdown === "date" && (
                  <ul className="mt-2 ml-4">
                    {["Date", "Period"].map((option) => (
                      <li key={option}>
                        <button
                          onClick={() => handleSelect("date", option)}
                          className={`block w-full text-left px-3 py-2 rounded-md text-sm transition-colors duration-200 ${
                            selectedDateOption === option
                              ? "bg-emerald-700 text-white"
                              : "hover:bg-emerald-500"
                          }`}
                        >
                          {option}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            )}

            <li>
              <button
                onClick={() => toggleDropdown("company")}
                className={`flex items-center justify-between w-full px-4 py-2 rounded-md text-left font-medium hover:bg-emerald-600 transition-colors duration-200 ${
                  openDropdown === "company" ? "bg-emerald-700" : ""
                }`}
              >
                <span>{selectedCompanyOption}</span>
                <FontAwesomeIcon
                  icon={
                    openDropdown === "company" ? faChevronDown : faChevronLeft
                  }
                  className="text-emerald-200"
                />
              </button>
              {openDropdown === "company" && (
                <ul className="mt-2 ml-4">
                  {companyOptions.map((option) => (
                    <li key={option}>
                      <button
                        onClick={() => handleSelect("company", option)}
                        className={`block w-full text-left px-3 py-2 rounded-md text-sm transition-colors duration-200 ${
                          selectedCompanyOption === option
                            ? "bg-emerald-700 text-white"
                            : "hover:bg-emerald-500"
                        }`}
                      >
                        {option}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </li>

            {(toolbarExtras.length > 0 || isVoucher || isBanking || isStockGroup ||isStockGroupCreation || isGstClassification) && (
              <li>
                <ul className="space-y-1">
                  {toolbarExtras.map((option) => (
                    <li key={option}>
                      <button
                        onClick={() => {navigateToNavOption(option)}}
                        className="block w-full text-left px-4 py-2 rounded-md text-md font-medium hover:bg-emerald-600 transition-colors duration-200"
                      >
                        {option}
                      </button>
                    </li>
                  ))}
                </ul>
              </li>
            )}

            {isStockSummary && (
              <>
                <li>
                  <button
                    onClick={() => setShowStockGroupModal(true)}
                    className="flex items-center justify-between w-full px-4 py-2 rounded-md text-left font-medium hover:bg-emerald-600 transition-colors duration-200"
                  >
                    Stock Group
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setShowStockItemSub((prev) => !prev)}
                    className="flex items-center justify-between w-full px-4 py-2 rounded-md text-left font-medium hover:bg-emerald-600 transition-colors duration-200"
                  >
                    Stock Item-wise
                    <FontAwesomeIcon
                      icon={showStockItemSub ? faChevronDown : faChevronLeft}
                      className="text-emerald-200"
                    />
                  </button>
                  {showStockItemSub && (
                    <ul className="mt-2 ml-4">
                      <li>
                        <button className="block w-full text-left px-3 py-2 rounded-md text-sm hover:bg-emerald-500">
                          Stock Group-wise
                        </button>
                      </li>
                    </ul>
                  )}
                </li>

                <li>
                  <button
                    onClick={() => toggleDropdown("monthly")}
                    className={`flex items-center justify-between w-full px-4 py-2 rounded-md text-left font-medium hover:bg-emerald-600 transition-colors duration-200 ${
                      openDropdown === "monthly" ? "bg-emerald-700" : ""
                    }`}
                  >
                    {selectedMonthlyOption}
                    <FontAwesomeIcon
                      icon={
                        openDropdown === "monthly"
                          ? faChevronDown
                          : faChevronLeft
                      }
                      className="text-emerald-200"
                    />
                  </button>
                  {openDropdown === "monthly" && (
                    <ul className="mt-2 ml-4">
                      {monthlyOptions.map((option) => (
                        <li key={option}>
                          <button
                            onClick={() => handleSelect("monthly", option)}
                            className="block w-full text-left px-3 py-2 rounded-md text-sm hover:bg-emerald-500"
                          >
                            {option}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>

                <li>
                  <button
                    onClick={() => setShowProfit((prev) => !prev)}
                    className="flex items-center justify-between w-full px-4 py-2 rounded-md text-left font-medium hover:bg-emerald-600 transition-colors duration-200"
                  >
                    {showProfit ? "Hide Profit" : "Show Profit"}
                  </button>
                </li>
              </>
            )}

            {isTrailBalance && (
              <>
                <li>
                  <button
                    onClick={() => setShowStockGroupModal(true)}
                    className="flex items-center justify-between w-full px-4 py-2 rounded-md text-left font-medium hover:bg-emerald-600 transition-colors duration-200"
                  >
                    Group
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => toggleDropdown("monthly")}
                    className={`flex items-center justify-between w-full px-4 py-2 rounded-md text-left font-medium hover:bg-emerald-600 transition-colors duration-200 ${
                      openDropdown === "monthly" ? "bg-emerald-700" : ""
                    }`}
                  >
                    {selectedMonthlyOption}
                    <FontAwesomeIcon
                      icon={
                        openDropdown === "monthly"
                          ? faChevronDown
                          : faChevronLeft
                      }
                      className="text-emerald-200"
                    />
                  </button>
                  {openDropdown === "monthly" && (
                    <ul className="mt-2 ml-4">
                      {monthlyOptions.map((option) => (
                        <li key={option}>
                          <button
                            onClick={() => handleSelect("monthly", option)}
                            className="block w-full text-left px-3 py-2 rounded-md text-sm hover:bg-emerald-500"
                          >
                            {option}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
                <li>
                  <button
                    onClick={() => setShowGroupWiseSub((prev) => !prev)}
                    className="flex items-center justify-between w-full px-4 py-2 rounded-md text-left font-medium hover:bg-emerald-600 transition-colors duration-200"
                  >
                    Group-wise
                    <FontAwesomeIcon
                      icon={showGroupWiseSub ? faChevronDown : faChevronLeft}
                      className="text-emerald-200"
                    />
                  </button>
                  {showGroupWiseSub && (
                    <ul className="mt-2 ml-4">
                      <li>
                        <button className="block w-full text-left px-3 py-2 rounded-md text-sm hover:bg-emerald-500">
                          Ledger-wise
                        </button>
                      </li>
                    </ul>
                  )}
                </li>
              </>
            )}
          </ul>
        </div>
      </div>

      {/* STOCK / GROUP MODAL */}
      {showStockGroupModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50 p-4">
          <div className="bg-white rounded shadow-lg w-full max-w-md relative max-h-[90vh] flex flex-col">
            <div className="flex justify-center items-center bg-blue-500 text-white p-4 rounded-t relative">
              <h1 className="text-lg md:text-xl font-semibold text-center">
                ABC company
              </h1>
            </div>

            <div className="p-4 overflow-y-auto flex-1">
              <p className="text-lg font-semibold mb-4 text-center text-gray-800">
                Name of Group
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
                    List of Group
                  </h3>
                </div>
                <div className="flex justify-end mb-4">
                  <button className="text-blue-600 text-sm hover:underline">
                    Create
                  </button>
                </div>
                <div className="text-gray-600 border-b border-t border-gray-300">
                  <h4 className="font-semibold text-gray-700 text-sm mb-2">
                    Primary
                  </h4>
                  <div className="h-40 overflow-y-auto"></div>
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-3 border-t border-gray-200 p-3 bg-gray-50 rounded-b">
              <button className="px-4 py-1.5 text-sm bg-blue-500 text-white rounded hover:bg-blue-600">
                OK
              </button>
              <button
                onClick={() => setShowStockGroupModal(false)}
                className="px-4 py-1.5 text-sm border border-gray-400 rounded hover:bg-gray-100"
              >
                Cancel
              </button>
            </div>
          </div>

        </div>
      )}

          {isStockGroup && showMoreDetails && (
            <MoreDetails
              isOpen={showMoreDetails}
              onClose={() => setShowMoreDetails(false)}
              data = {formDatas}
              onSave = {(updatedData) => {
                onUpdate(updatedData)
              }
            }
            />
          )}

    </>
  );
}
