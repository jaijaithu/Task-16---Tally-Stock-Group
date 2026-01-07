import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Toolbar from "./Toolbar";
import { toast } from "react-toastify";
import { FaTimes } from "react-icons/fa";
import "react-toastify/dist/ReactToastify.css";
import MasterModal from "./MasterModal";
import VoucherModal from "./Voucher";
import DayBookModal from "./DayBook";
import Modal from "./Modal";
import DateModal from "./DateModal";
import PeriodModal from "./PeriodModal";
import CompanyModal from "./CompanyModal";
import SelectCompanyModal from "./SelectCompanyModal";
import ShutCompanyModal from "./ShutCompanyModal";

export default function Gateway() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedItem, setSelectedItem] = useState(null);
  const navigate = useNavigate();
  const [showDateModal, setShowDateModal] = useState(false);
  const [showPeriodModal, setShowPeriodModal] = useState(false);
  const [showCompanyModal, setShowCompanyModal] = useState(null);
  const [showSelectCompanyModal, setShowSelectCompanyModal] = useState(null);
  const [showShutCompanyModal, setShowShutCompanyModal] = useState(null);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [selectedCompanies, setSelectedCompanies] = useState([]);
  const [tempSelectedCompany, setTempSelectedCompany] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [showQuitModal, setShowQuitModal] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const [currentDate, setCurrentDate] = useState(
    new Date().toISOString().slice(0, 10)
  );
  const [periodFrom, setPeriodFrom] = useState("2025-10-01");
  const [periodTo, setPeriodTo] = useState("2025-10-31");

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const [showMastersModal, setShowMastersModal] = useState(false);
  const [mastersOptionValue, setMastersOptionValue] = useState("");
  const [modalValue, setModalValue] = useState("");

  const [activeMenu, setActiveMenu] = useState("Gateway");
  const [activeSubMenu, setActiveSubMenu] = useState(null);
  const [activeStatutorySubMenu, setActiveStatutorySubMenu] = useState(null);

  const handleItemClick = (category, item) => {
    if (category === "Transactions") {
      setSelectedItem({ section: category, item });
      if (item === "Vouchers") navigate("/vouchers");
      if (item === "Day Book") navigate("/daybook");
      return;
    } else if (category === "Masters") {
      setMastersOptionValue(item);
      setShowMastersModal(true);
    } else if (category === "Utilities" && item === "Banking") {
      setActiveMenu("Banking");
      setActiveSubMenu(null);
    } else if (category === "Reconciliation") {
      if (item === "Banking Activities") {
        navigate("/banking_activities");
      } else if (item === "Imported Bank Data") {
        setModalValue("Imported Bank Data");
        setShowModal(true);
      }
    } else if (category === "Cheque") {
      if (item === "Cheque Printing") {
        setModalValue("Cheque Printing");
        setShowModal(true);
      } else if (item === "Cheque Register") {
        navigate("/cheque_register");
      } else if (item === "Post-dated Summary") {
        setModalValue("Post-dated Summary");
        setShowModal(true);
      }
    } else if (category === "Other Reports") {
      if (item === "Deposit Slip") {
        setModalValue("Deposit Slip");
        setShowModal(true);
      } else if (item === "Payment Advice") {
        setModalValue("Payment Advice");
        setShowModal(true);
      } else if (item === "Payment Gateway Reconciliation") {
        setModalValue("Payment Gateway Reconciliation");
        setShowModal(true);
      }
    } else if (category === "Reports") {
      if (item === "Day Book") {
        navigate("/daybook");
      } else if (item === "Trial Balance") {
        navigate("/trial_balance");
      } else if (item === "Cash Flow" || item === "Funds Flow") {
        navigate("/cash_fund_flow", { state: { reportType: item } });
      } else if (
        item === "Balance Sheet" ||
        item === "Profit & Loss A/c" ||
        item === "Ratio Analysis"
      ) {
        navigate("/balance_profit_ratio", { state: { reportType: item } });
      } else if (item === "Stock Summary") {
        navigate("/stock_summary");
      } else if (item === "Account Books") {
        setActiveSubMenu("AccountBooks");
      } else if (item === "Statements of Accounts") {
        setActiveSubMenu("StatementsofAccounts");
      } else if (item === "Inventory Books") {
        setActiveSubMenu("InventoryBooks");
      } else if (item === "Statement of Inventory") {
        setActiveSubMenu("StatementofInventory");
      } else if (item === "Statutory Reports") {
        setActiveSubMenu("StatutoryReports");
      } else if (item === "Payroll Reports") {
        setActiveSubMenu("PayrollReports");
      } else if (item === "Exception Reports") {
        setActiveSubMenu("ExceptionReports");
      } else if (item === "Analysis & Verification") {
        setActiveSubMenu("AnalysisVerification");
      } else {
        setActiveSubMenu(null);
      }
    } else if (category === "AccountBooks") {
      if (item === "Ledger") {
        setModalValue("Ledger");
        setShowModal(true);
      } else if (item === "Group Summary") {
        setModalValue("Group Summary");
        setShowModal(true);
      } else if (item === "Group Vouchers") {
        setModalValue("Group Vouchers");
        setShowModal(true);
      } else {
        // You can handle other AccountBooks items here if needed
      }
    }
  };

  const handleStatutoryClick = (item) => {
    if (item === "GST Reports") setActiveStatutorySubMenu("GST");
    else if (item === "TDS Reports") setActiveStatutorySubMenu("TDS");
    else if (item === "MSME Reports") setActiveStatutorySubMenu("MSME");
  };

  // const closeAllModals = () => {
  //   setShowDateModal(false);
  //   setShowPeriodModal(false);
  //   setShowCompanyModal(null);
  // };

  const filteredCompanies = selectedCompanies.filter((company) =>
    company.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "2-digit",
    });
  };

  const formatDateWithWeekday = (dateStr) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    const weekday = date.toLocaleDateString("en-GB", { weekday: "long" });
    const formatted = date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
    return `${weekday}, ${formatted}`;
  };

  const [tempDate, setTempDate] = useState(currentDate);
  const [tempPeriodFrom, setTempPeriodFrom] = useState(periodFrom);
  const [tempPeriodTo, setTempPeriodTo] = useState(periodTo);

  const companydetail1 = [
    { id: "100001", name: "TechNova Pvt Ltd", date: "2022-05-14" },
    { id: "100002", name: "GreenField Solutions", date: "2023-02-10" },
    { id: "100003", name: "BluePeak Systems", date: "2021-09-25" },
    { id: "100004", name: "SilverLine Softwares", date: "2024-01-02" },
  ];

  const companydetail2 = [
    {
      id: "100001",
      name: "TechNova Pvt Ltd",
      date: "2022-05-14",
      period: "1-Oct-25 to 31-Nov-25",
    },
    {
      id: "100002",
      name: "GreenField Solutions",
      date: "2023-02-10",
      period: "1-Oct-25 to 31-Nov-25",
    },
    {
      id: "100003",
      name: "BluePeak Systems",
      date: "2021-09-25",
      period: "1-Oct-25 to 31-Nov-25",
    },
    {
      id: "100004",
      name: "SilverLine Softwares",
      date: "2024-01-02",
      period: "1-Oct-25 to 31-Nov-25",
    },
  ];

  const handleClose = () => navigate("/dashboard");

  const handleLogout = () => {
    localStorage.removeItem("user_id");
    localStorage.removeItem("user_email");
    toast.success("Logged out successfully!", { position: "top-right" });
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar toggleSidebar={toggleSidebar} />
      <div className="flex">
        <main className="flex-1 min-h-0 w-full bg-gray-100">
          <div className="flex flex-col h-screen w-full max-w-7xl mx-auto">
            <div className="bg-emerald-700 text-white rounded-t-lg border border-gray-200 shadow-sm px-3 sm:px-5 py-3 w-full">
              <div className="flex items-center justify-between w-full">
                <div className="font-medium text-sm sm:text-md">
                  Gateway of Tally
                </div>
                <button onClick={handleClose} className="hover:text-gray-200">
                  <FaTimes size={18} />
                </button>
              </div>
            </div>

            <div className="bg-white flex-1 min-h-0 rounded-b-lg border border-gray-200 border-t-0 shadow-sm w-full flex flex-col lg:flex-row">
              <div className="w-full lg:flex-1 p-3">
                <div className="bg-white h-full rounded border border-gray-300 shadow-sm p-4">
                  <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-4">
                    <div>
                      <div className="text-sm font-semibold text-blue-700 mb-1">
                        CURRENT PERIOD
                      </div>
                      <div className="text-xs text-black font-medium">
                        {formatDate(periodFrom)} to {formatDate(periodTo)}
                      </div>
                    </div>
                    <div className="text-left sm:text-right">
                      <div className="text-sm font-semibold text-blue-700 mb-1">
                        CURRENT DATE
                      </div>
                      <div className="text-xs text-black font-medium">
                        {formatDateWithWeekday(currentDate)}
                      </div>
                    </div>
                  </div>
                  <div className="mt-6">
                    <table className="w-full text-sm border-collapse">
                      <thead>
                        <tr className="border-t border-b border-gray-300">
                          <th className="text-left font-semibold py-2 px-2 text-blue-700">
                            NAME OF COMPANY
                          </th>
                          <th className="text-right font-semibold py-2 pr-2 text-blue-700">
                            DATE OF LAST ENTRY
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedCompanies.length === 0 ? (
                          <tr className="border-b border-gray-200">
                            <td
                              className="py-3 px-2 font-semibold text-gray-800"
                              colSpan={2}
                            >
                              No Company Selected
                            </td>
                          </tr>
                        ) : (
                          selectedCompanies.map((company) => (
                            <tr
                              key={company.id}
                              className="border-b border-gray-200"
                            >
                              <td className="py-3 px-2 font-semibold text-gray-800">
                                {company.name}
                              </td>
                              <td className="py-3 pr-2 text-right font-medium text-black">
                                {formatDate(periodTo)}
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              <div className="w-full lg:flex-1 flex items-center justify-center p-3 lg:p-6">
                <div className="bg-white rounded border-2 border-gray-400 shadow-md w-full max-w-80">
                  {activeMenu === "Gateway" && (
                    <>
                      <div className="bg-emerald-700">
                        <h2 className="text-xl font-bold text-white mb-4 text-center py-2">
                          Gateway of Tally
                        </h2>
                      </div>
                      <div className="space-y-4 p-4">
                        <div>
                          <h3 className="text-sm font-bold text-gray-800 mb-1 uppercase">
                            MASTERS
                          </h3>
                          <ul className="space-y-0.5 ml-2">
                            {["Create", "Alter", "Chart of Accounts"].map(
                              (item) => (
                                <li
                                  key={item}
                                  onClick={() =>
                                    handleItemClick("Masters", item)
                                  }
                                  className="text-gray-700 hover:text-emerald-600 cursor-pointer text-xs py-0.5"
                                >
                                  {item}
                                </li>
                              )
                            )}
                          </ul>
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-gray-800 mb-1 uppercase">
                            TRANSACTIONS
                          </h3>
                          <ul className="space-y-0.5 ml-2">
                            {["Vouchers", "Day Book"].map((item) => (
                              <li
                                key={item}
                                onClick={() =>
                                  handleItemClick("Transactions", item)
                                }
                                className="text-gray-700 hover:text-emerald-600 cursor-pointer text-xs py-0.5"
                              >
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-gray-800 mb-1 uppercase">
                            UTILITIES
                          </h3>
                          <ul className="space-y-0.5 ml-2">
                            <li
                              onClick={() => setActiveMenu("Banking")}
                              className="text-gray-700 hover:text-emerald-600 cursor-pointer text-xs py-0.5"
                            >
                              Banking
                            </li>
                          </ul>
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-gray-800 mb-1 uppercase">
                            REPORTS
                          </h3>
                          <ul className="space-y-0.5 ml-2">
                            {[
                              "Balance Sheet",
                              "Profit & Loss A/c",
                              "Stock Summary",
                              "Ratio Analysis",
                            ].map((item) => (
                              <li
                                key={item}
                                onClick={() => handleItemClick("Reports", item)}
                                className="text-gray-700 hover:text-emerald-600 cursor-pointer text-xs py-0.5"
                              >
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="space-y-0.5 ml-2">
                          <div
                            onClick={() => setActiveMenu("Reports")}
                            className="text-gray-700 hover:text-emerald-600 cursor-pointer text-xs py-0.5"
                          >
                            Display More Reports
                          </div>
                          <div
                            onClick={() => navigate("/dashboard")}
                            className="text-gray-700 hover:text-emerald-600 cursor-pointer text-xs py-0.5"
                          >
                            Dashboard
                          </div>
                        </div>
                        <div className="ml-2 mt-4">
                          <div
                            className="text-gray-700 hover:text-emerald-600 cursor-pointer text-xs py-0.5"
                            onClick={() => setShowQuitModal(true)}
                          >
                            Quit
                          </div>
                        </div>
                      </div>
                    </>
                  )}

                  {activeMenu === "Banking" && (
                    <>
                      <div className="bg-emerald-700">
                        <h2 className="text-xl font-bold text-white mb-4 text-center py-2">
                          Banking
                        </h2>
                      </div>
                      <div className="space-y-4 p-4">
                        <div>
                          <h3 className="text-sm font-bold text-gray-800 mb-1 uppercase">
                            RECONCILIATION
                          </h3>
                          <ul className="space-y-0.5 ml-2">
                            {["Banking Activities", "Imported Bank Data"].map(
                              (item) => (
                                <li
                                  key={item}
                                  onClick={() =>
                                    handleItemClick("Reconciliation", item)
                                  }
                                  className="text-gray-700 hover:text-emerald-600 cursor-pointer text-xs py-0.5"
                                >
                                  {item}
                                </li>
                              )
                            )}
                          </ul>
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-gray-800 mb-1 uppercase">
                            CHEQUE
                          </h3>
                          <ul className="space-y-0.5 ml-2">
                            {[
                              "Cheque Printing",
                              "Cheque Register",
                              "Post-dated Summary",
                            ].map((item) => (
                              <li
                                key={item}
                                onClick={() => handleItemClick("Cheque", item)}
                                className="text-gray-700 hover:text-emerald-600 cursor-pointer text-xs py-0.5"
                              >
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-gray-800 mb-1 uppercase">
                            OTHER REPORTS
                          </h3>
                          <ul className="space-y-0.5 ml-2">
                            {[
                              "Deposit Slip",
                              "Payment Advice",
                              "Payment Gateway Reconciliation",
                            ].map((item) => (
                              <li
                                key={item}
                                onClick={() =>
                                  handleItemClick("Other Reports", item)
                                }
                                className="text-gray-700 hover:text-emerald-600 cursor-pointer text-xs py-0.5"
                              >
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="ml-2 mt-4">
                          <div
                            className="text-gray-700 hover:text-emerald-600 cursor-pointer text-xs py-0.5"
                            onClick={() => setActiveMenu("Gateway")}
                          >
                            Quit
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                  {activeMenu === "Reports" && !activeSubMenu && (
                    <>
                      <div className="bg-emerald-700">
                        <h2 className="text-xl font-bold text-white mb-4 text-center py-2">
                          Display More Details
                        </h2>
                      </div>
                      <div className="space-y-4 p-4">
                        <div>
                          <h3 className="text-sm font-bold text-gray-800 mb-1 uppercase">
                            ACCOUNTING
                          </h3>
                          <ul className="space-y-0.5 ml-2">
                            {[
                              "Trial Balance",
                              "Day Book",
                              "Cash Flow",
                              "Funds Flow",
                              "",
                              "Account Books",
                              "Statements of Accounts",
                            ].map((item) => (
                              <li
                                key={item}
                                onClick={() => handleItemClick("Reports", item)}
                                className="text-gray-700 hover:text-emerald-600 cursor-pointer text-xs py-0.5"
                              >
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-gray-800 mb-1 uppercase">
                            INVENTORY
                          </h3>
                          <ul className="space-y-0.5 ml-2">
                            {["Inventory Books", "Statement of Inventory"].map(
                              (item) => (
                                <li
                                  key={item}
                                  onClick={() =>
                                    handleItemClick("Reports", item)
                                  }
                                  className="text-gray-700 hover:text-emerald-600 cursor-pointer text-xs py-0.5"
                                >
                                  {item}
                                </li>
                              )
                            )}
                          </ul>
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-gray-800 mb-1 uppercase">
                            STATUTORY
                          </h3>
                          <ul className="space-y-0.5 ml-2">
                            {["Statutory Reports"].map((item) => (
                              <li
                                key={item}
                                onClick={() => handleItemClick("Reports", item)}
                                className="text-gray-700 hover:text-emerald-600 cursor-pointer text-xs py-0.5"
                              >
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-gray-800 mb-1 uppercase">
                            PAYROLL
                          </h3>
                          <ul className="space-y-0.5 ml-2">
                            {["Payroll Reports"].map((item) => (
                              <li
                                key={item}
                                onClick={() => handleItemClick("Reports", item)}
                                className="text-gray-700 hover:text-emerald-600 cursor-pointer text-xs py-0.5"
                              >
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-gray-800 mb-1 uppercase">
                            EXCEPTION
                          </h3>
                          <ul className="space-y-0.5 ml-2">
                            {[
                              "Exception Reports",
                              "Analysis & Verification",
                            ].map((item) => (
                              <li
                                key={item}
                                onClick={() => handleItemClick("Reports", item)}
                                className="text-gray-700 hover:text-emerald-600 cursor-pointer text-xs py-0.5"
                              >
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="ml-2 mt-4">
                          <div
                            className="text-gray-700 hover:text-emerald-600 cursor-pointer text-xs py-0.5"
                            onClick={() => setActiveMenu("Gateway")}
                          >
                            Quit
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                  {activeSubMenu === "AccountBooks" && (
                    <>
                      <div className="bg-emerald-700">
                        <h2 className="text-xl font-bold text-white mb-4 text-center py-2">
                          Account Books
                        </h2>
                      </div>
                      <div className="space-y-4 p-4">
                        <div>
                          <h3 className="text-sm font-bold text-gray-800 mb-1 uppercase">
                            SUMMARY
                          </h3>
                          <ul className="space-y-0.5 ml-2">
                            {[
                              "Cash/Bank Books",
                              "Ledger",
                              "Group Summary",
                              "Group Vouchers",
                            ].map((item) => (
                              <li
                                key={item}
                                onClick={() =>
                                  handleItemClick("AccountBooks", item)
                                }
                                className="text-gray-700 hover:text-emerald-600 cursor-pointer text-xs py-0.5"
                              >
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-gray-800 mb-1 uppercase">
                            REGISTERS
                          </h3>
                          <ul className="space-y-0.5 ml-2">
                            {[
                              "Contra Register",
                              "Payment Register",
                              "Receipt Register",
                              "",
                              "Sales Register",
                              "Purchase Register",
                              "",
                              "Journal Register",
                              "Debit Note Register",
                              "Credit Note Register",
                              "",
                              "Voucher Clarification",
                            ].map((item) => (
                              <li
                                key={item}
                                onClick={() =>
                                  handleItemClick("AccountBooks", item)
                                }
                                className="text-gray-700 hover:text-emerald-600 cursor-pointer text-xs py-0.5"
                              >
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="ml-2 mt-4">
                          <div
                            className="text-gray-700 hover:text-emerald-600 cursor-pointer text-xs py-0.5"
                            onClick={() => setActiveSubMenu(null)}
                          >
                            Quit
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                  {activeSubMenu === "StatementsofAccounts" && (
                    <>
                      <div className="bg-emerald-700">
                        <h2 className="text-xl font-bold text-white mb-4 text-center py-2">
                          Statements of Accounts
                        </h2>
                      </div>
                      <div className="space-y-4 p-4">
                        <div>
                          <ul className="space-y-0.5 ml-2">
                            {[
                              "Outstanding",
                              "",
                              "Cost Centres",
                              "",
                              "Statistics",
                            ].map((item) => (
                              <li
                                key={item}
                                className="text-gray-700 hover:text-emerald-600 cursor-pointer text-xs py-0.5"
                              >
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="ml-2 mt-4">
                          <div
                            className="text-gray-700 hover:text-emerald-600 cursor-pointer text-xs py-0.5"
                            onClick={() => setActiveSubMenu(null)}
                          >
                            Quit
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                  {activeSubMenu === "InventoryBooks" && (
                    <>
                      <div className="bg-emerald-700">
                        <h2 className="text-xl font-bold text-white mb-4 text-center py-2">
                          Inventory Books
                        </h2>
                      </div>
                      <div className="space-y-4 p-4">
                        <div>
                          <h3 className="text-sm font-bold text-gray-800 mb-1 uppercase">
                            SUMMARY
                          </h3>
                          <ul className="space-y-0.5 ml-2">
                            {[
                              "Stock Item",
                              "Godowns",
                              "",
                              "Stack Group Summary",
                              "Stock Category Summary",
                            ].map((item) => (
                              <li
                                key={item}
                                className="text-gray-700 hover:text-emerald-600 cursor-pointer text-xs py-0.5"
                              >
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-gray-800 mb-1 uppercase">
                            REGISTERS
                          </h3>
                          <ul className="space-y-0.5 ml-2">
                            {[
                              "Sales Orders Book",
                              "",
                              "Stock Transfer Journal Register",
                              "Physical Stock Register",
                            ].map((item) => (
                              <li
                                key={item}
                                className="text-gray-700 hover:text-emerald-600 cursor-pointer text-xs py-0.5"
                              >
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="ml-2 mt-4">
                          <div
                            className="text-gray-700 hover:text-emerald-600 cursor-pointer text-xs py-0.5"
                            onClick={() => setActiveSubMenu(null)}
                          >
                            Quit
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                  {activeSubMenu === "StatementofInventory" && (
                    <>
                      <div className="bg-emerald-700">
                        <h2 className="text-xl font-bold text-white mb-4 text-center py-2">
                          Statement of Inventory
                        </h2>
                      </div>
                      <div className="space-y-4 p-4">
                        <div>
                          <h3 className="text-sm font-bold text-gray-800 mb-1 uppercase">
                            Stock
                          </h3>
                          <ul className="space-y-0.5 ml-2">
                            {[
                              "Stock Query",
                              "",
                              "Movement Analysis",
                              "Aging Analysis",
                              "",
                              "Cost Estimation",
                            ].map((item) => (
                              <li
                                key={item}
                                className="text-gray-700 hover:text-emerald-600 cursor-pointer text-xs py-0.5"
                              >
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-gray-800 mb-1 uppercase">
                            STOCK OUTSTANDINGS
                          </h3>
                          <ul className="space-y-0.5 ml-2">
                            {["Sales Orders Outstandings"].map((item) => (
                              <li
                                key={item}
                                className="text-gray-700 hover:text-emerald-600 cursor-pointer text-xs py-0.5"
                              >
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="ml-2 mt-4">
                          <div
                            className="text-gray-700 hover:text-emerald-600 cursor-pointer text-xs py-0.5"
                            onClick={() => setActiveSubMenu(null)}
                          >
                            Quit
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                  {activeSubMenu === "StatutoryReports" &&
                    !activeStatutorySubMenu && (
                      <>
                        <div className="bg-emerald-700">
                          <h2 className="text-xl font-bold text-white mb-4 text-center py-2">
                            Statutory Reports
                          </h2>
                        </div>
                        <div className="space-y-4 p-4">
                          <div>
                            <ul className="space-y-0.5 ml-2">
                              {[
                                "GST Reports",
                                "",
                                "TDS Reports",
                                "",
                                "MSME Reports",
                              ].map((item) => (
                                <li
                                  key={item}
                                  onClick={() => handleStatutoryClick(item)}
                                  className="text-gray-700 hover:text-emerald-600 cursor-pointer text-xs py-0.5"
                                >
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="ml-2 mt-4">
                            <div
                              className="text-gray-700 hover:text-emerald-600 cursor-pointer text-xs py-0.5"
                              onClick={() => setActiveSubMenu(null)}
                            >
                              Quit
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                  {activeStatutorySubMenu === "GST" && (
                    <>
                      <div className="bg-emerald-700">
                        <h2 className="text-xl font-bold text-white mb-4 text-center py-2">
                          GST Reports
                        </h2>
                      </div>
                      <div className="space-y-4 p-4">
                        <div>
                          <h3 className="text-sm font-bold text-gray-800 mb-1 uppercase">
                            GST RETURN / COMPUTATIONS
                          </h3>
                          <ul className="space-y-0.5 ml-2">
                            {[
                              "Track GST Return Activities",
                              "GSTR-1",
                              "GSTR-3B",
                              "",
                              "Annual Computation",
                            ].map((item) => (
                              <li
                                key={item}
                                className="text-gray-700 hover:text-emerald-600 cursor-pointer text-xs py-0.5"
                              >
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-gray-800 mb-1 uppercase">
                            EXCHANGE REPORTS
                          </h3>
                          <ul className="space-y-0.5 ml-2">
                            {["e-Invoice", "e-Way Bill"].map((item) => (
                              <li
                                key={item}
                                className="text-gray-700 hover:text-emerald-600 cursor-pointer text-xs py-0.5"
                              >
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-gray-800 mb-1 uppercase">
                            RECONCILIATION REPORTS
                          </h3>
                          <ul className="space-y-0.5 ml-2">
                            {[
                              "GSTR-1 Reconciliation",
                              "GSTR-2A Reconciliation",
                              "GSTR-2B Reconciliation",
                              "Challan Reconciliation",
                              "",
                              "GST Utilities",
                              "",
                              "Other Reports",
                            ].map((item) => (
                              <li
                                key={item}
                                className="text-gray-700 hover:text-emerald-600 cursor-pointer text-xs py-0.5"
                              >
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="ml-2 mt-4">
                          <div
                            className="text-gray-700 hover:text-emerald-600 cursor-pointer text-xs py-0.5"
                            onClick={() => setActiveStatutorySubMenu(null)}
                          >
                            Quit
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                  {activeStatutorySubMenu === "TDS" && (
                    <>
                      <div className="bg-emerald-700">
                        <h2 className="text-xl font-bold text-white mb-4 text-center py-2">
                          TDS Reports
                        </h2>
                      </div>
                      <div className="space-y-4 p-4">
                        <div>
                          <ul className="space-y-0.5 ml-2">
                            {[
                              "Challan Reconciliation",
                              "FOrm 26Q",
                              "Form 27Q",
                              "",
                              "Return Transaction Book",
                              "",
                              "TDS Outstandings",
                              "Ledgers Without PAN",
                            ].map((item) => (
                              <li
                                key={item}
                                className="text-gray-700 hover:text-emerald-600 cursor-pointer text-xs py-0.5"
                              >
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="ml-2 mt-4">
                          <div
                            className="text-gray-700 hover:text-emerald-600 cursor-pointer text-xs py-0.5"
                            onClick={() => setActiveStatutorySubMenu(null)}
                          >
                            Quit
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                  {activeStatutorySubMenu === "MSME" && (
                    <>
                      <div className="bg-emerald-700">
                        <h2 className="text-xl font-bold text-white mb-4 text-center py-2">
                          MSME Reports
                        </h2>
                      </div>
                      <div className="space-y-4 p-4">
                        <div>
                          <ul className="space-y-0.5 ml-2">
                            {[
                              "MSME Form 1 Statement",
                              "Update Party MSME Details",
                            ].map((item) => (
                              <li
                                key={item}
                                className="text-gray-700 hover:text-emerald-600 cursor-pointer text-xs py-0.5"
                              >
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="ml-2 mt-4">
                          <div
                            className="text-gray-700 hover:text-emerald-600 cursor-pointer text-xs py-0.5"
                            onClick={() => setActiveStatutorySubMenu(null)}
                          >
                            Quit
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                  {activeSubMenu === "PayrollReports" && (
                    <>
                      <div className="bg-emerald-700">
                        <h2 className="text-xl font-bold text-white mb-4 text-center py-2">
                          Payroll Reports
                        </h2>
                      </div>
                      <div className="space-y-4 p-4">
                        <div>
                          <h3 className="text-sm font-bold text-gray-800 mb-1 uppercase">
                            SUMMARY
                          </h3>
                          <ul className="space-y-0.5 ml-2">
                            {[
                              "Pay Slip",
                              "Pay Sheet",
                              "Attendance Sheet",
                              "Payment Advice",
                              "Employees Without E-maail IDs",
                              "",
                              "Payroll Statement",
                              "Employee Pay Head Breakup",
                              "Pay Head employee Breakup",
                              "",
                              "Gratuity",
                            ].map((item) => (
                              <li
                                key={item}
                                className="text-gray-700 hover:text-emerald-600 cursor-pointer text-xs py-0.5"
                              >
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-gray-800 mb-1 uppercase">
                            REGISTER
                          </h3>
                          <ul className="space-y-0.5 ml-2">
                            {["Payroll Register", "Attendance Register"].map(
                              (item) => (
                                <li
                                  key={item}
                                  className="text-gray-700 hover:text-emerald-600 cursor-pointer text-xs py-0.5"
                                >
                                  {item}
                                </li>
                              )
                            )}
                          </ul>
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-gray-800 mb-1 uppercase">
                            EMPLOYEES
                          </h3>
                          <ul className="space-y-0.5 ml-2">
                            {[
                              "Employee Profile",
                              "Employee Head Count",
                              "Expat Report",
                            ].map((item) => (
                              <li
                                key={item}
                                className="text-gray-700 hover:text-emerald-600 cursor-pointer text-xs py-0.5"
                              >
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="ml-2 mt-4">
                          <div
                            className="text-gray-700 hover:text-emerald-600 cursor-pointer text-xs py-0.5"
                            onClick={() => setActiveSubMenu(null)}
                          >
                            Quit
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                  {activeSubMenu === "ExceptionReports" && (
                    <>
                      <div className="bg-emerald-700">
                        <h2 className="text-xl font-bold text-white mb-4 text-center py-2">
                          Exception Reports
                        </h2>
                      </div>
                      <div className="space-y-4 p-4">
                        <div>
                          <h3 className="text-sm font-bold text-gray-800 mb-1 uppercase">
                            REGISTER
                          </h3>
                          <ul className="space-y-0.5 ml-2">
                            {[
                              "Optional Vouchers",
                              "Cancelled Vouchers",
                              "",
                              "Post-Dated Vouchers",
                            ].map((item) => (
                              <li
                                key={item}
                                className="text-gray-700 hover:text-emerald-600 cursor-pointer text-xs py-0.5"
                              >
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-gray-800 mb-1 uppercase">
                            REPORTS
                          </h3>
                          <ul className="space-y-0.5 ml-2">
                            {[
                              "Negative Ledgers",
                              "Negative Stock",
                              "",
                              "Overdue Receivables",
                              "Overdue Payables",
                            ].map((item) => (
                              <li
                                key={item}
                                className="text-gray-700 hover:text-emerald-600 cursor-pointer text-xs py-0.5"
                              >
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="ml-2 mt-4">
                          <div
                            className="text-gray-700 hover:text-emerald-600 cursor-pointer text-xs py-0.5"
                            onClick={() => setActiveSubMenu(null)}
                          >
                            Quit
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                  {activeSubMenu === "AnalysisVerification" && (
                    <>
                      <div className="bg-emerald-700">
                        <h2 className="text-xl font-bold text-white mb-4 text-center py-2">
                          Analysis & Verification
                        </h2>
                      </div>
                      <div className="space-y-4 p-4">
                        <div>
                          <ul className="space-y-0.5 ml-2">
                            {["Data Analysis", "Voucher Verification"].map(
                              (item) => (
                                <li
                                  key={item}
                                  className="text-gray-700 hover:text-emerald-600 cursor-pointer text-xs py-0.5"
                                >
                                  {item}
                                </li>
                              )
                            )}
                          </ul>
                        </div>
                        <div className="ml-2 mt-4">
                          <div
                            className="text-gray-700 hover:text-emerald-600 cursor-pointer text-xs py-0.5"
                            onClick={() => setActiveSubMenu(null)}
                          >
                            Quit
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </main>

        <Toolbar
          isOpen={sidebarOpen}
          toggleSidebar={toggleSidebar}
          selectedItem={selectedItem}
          setShowDateModal={setShowDateModal}
          setShowPeriodModal={setShowPeriodModal}
          setShowCompanyModal={setShowCompanyModal}
          setShowSelectCompanyModal={setShowSelectCompanyModal}
          setShowShutCompanyModal={setShowShutCompanyModal}
        />
      </div>

      {showDateModal && (
        <DateModal
          tempDate={tempDate}
          setTempDate={setTempDate}
          onClose={() => setShowDateModal(false)}
          onConfirm={() => {
            setCurrentDate(tempDate);
            setShowDateModal(false);
          }}
        />
      )}

      {showPeriodModal && (
        <PeriodModal
          tempPeriodFrom={tempPeriodFrom}
          setTempPeriodFrom={setTempPeriodFrom}
          tempPeriodTo={tempPeriodTo}
          setTempPeriodTo={setTempPeriodTo}
          onClose={() => setShowPeriodModal(false)}
          onConfirm={() => {
            setPeriodFrom(tempPeriodFrom);
            setPeriodTo(tempPeriodTo);
            setShowPeriodModal(false);
          }}
        />
      )}

      {showCompanyModal && (
        <CompanyModal
          selectedCompany={selectedCompany}
          setSelectedCompany={setSelectedCompany}
          companies={companydetail1}
          onClose={() => setShowCompanyModal(false)}
          onConfirm={() => {
            console.log("Selected Company:", selectedCompany);
            setShowCompanyModal(false);
          }}
        />
      )}

      {showSelectCompanyModal && (
        <SelectCompanyModal
          tempSelectedCompany={tempSelectedCompany}
          setTempSelectedCompany={setTempSelectedCompany}
          selectedCompanies={selectedCompanies}
          setSelectedCompanies={setSelectedCompanies}
          companies={companydetail2}
          onClose={() => setShowSelectCompanyModal(false)}
          onConfirm={() => {
            setSelectedCompanies((prev) => {
              if (prev.some((c) => c.id === tempSelectedCompany.id))
                return prev;
              return [...prev, tempSelectedCompany];
            });
            setShowSelectCompanyModal(false);
            setTempSelectedCompany(null);
          }}
        />
      )}

      {showShutCompanyModal && (
        <ShutCompanyModal
          companies={selectedCompanies}
          selectedCompanies={selectedCompanies}
          setSelectedCompanies={setSelectedCompanies}
          selectedCompany={selectedCompany}
          onClose={() => setShowShutCompanyModal(false)}
          onShutSuccess={(company) => console.log("Shut:", company.name)}
        />
      )}

      {showQuitModal && (
        <div className="fixed inset-0 flex items-center justify-center z-1000 bg-black/50">
          <div className="bg-white text-gray-800 rounded-lg p-6 w-80 shadow-lg">
            <h2 className="text-lg font-semibold mb-4 text-center">
              Do you want to quit?
            </h2>
            <div className="flex justify-center gap-4 mt-4">
              <button
                onClick={handleLogout}
                className="bg-emerald-600 text-white px-4 py-2 rounded-md hover:bg-emerald-700"
              >
                Yes
              </button>
              <button
                onClick={() => setShowQuitModal(false)}
                className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400"
              >
                No
              </button>
            </div>
          </div>
        </div>
      )}
      {showMastersModal && (
        <MasterModal
          mastersOptionValue={mastersOptionValue}
          companyName="ABC Pvt Ltd"
          onClose={() => setShowMastersModal(false)}
        />
      )}
      {showModal && (
        <Modal
          modalValue={modalValue}
          companyName="ABC Pvt Ltd"
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
}
