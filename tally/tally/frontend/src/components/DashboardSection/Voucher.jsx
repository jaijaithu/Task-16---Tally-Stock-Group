import { useState } from "react";
import Navbar from "./Navbar";
import Toolbar from "./Toolbar";
import { FaTimes } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

import DateModal from "./DateModal";
import PeriodModal from "./PeriodModal";
import CompanyModal from "./CompanyModal";
import SelectCompanyModal from "./SelectCompanyModal";
import ShutCompanyModal from "./ShutCompanyModal";

export default function Voucher() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [paymentNo, setPaymentNo] = useState("1");
  const [selectedDate, setSelectedDate] = useState("");
  const navigate = useNavigate();

  const [showDateModal, setShowDateModal] = useState(false);
  const [showPeriodModal, setShowPeriodModal] = useState(false);
  const [showCompanyModal, setShowCompanyModal] = useState(false);
  const [showSelectCompanyModal, setShowSelectCompanyModal] = useState(false);
  const [showShutCompanyModal, setShowShutCompanyModal] = useState(false);

  const [tempDate, setTempDate] = useState("");
  const [tempPeriodFrom, setTempPeriodFrom] = useState("");
  const [tempPeriodTo, setTempPeriodTo] = useState("");
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [tempSelectedCompany, setTempSelectedCompany] = useState(null);
  const [selectedCompanies, setSelectedCompanies] = useState([]);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const handleDateChange = (e) => setSelectedDate(e.target.value);

  const getDayFromDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    const days = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];
    return days[date.getDay()];
  };

  const handleClose = () => navigate(-1);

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

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar toggleSidebar={toggleSidebar} />

      <div className="flex">
        <main className="flex-1 min-h-0 w-full bg-gray-100">
          <div className="flex flex-col h-screen w-full max-w-7xl mx-auto">
            {/* Header */}
            <div className="bg-emerald-700 text-white rounded-t-lg border border-gray-200 shadow-sm px-3 sm:px-5 py-3 w-full">
              <div className="text-center font-medium text-sm sm:text-md sm:hidden">
                Accounting Voucher Creation
              </div>
              <div className="flex justify-between items-center sm:hidden mt-2">
                <div className="font-medium text-sm sm:text-md">
                  Company Name
                </div>
                <button onClick={handleClose} className="hover:text-gray-200">
                  <FaTimes size={16} />
                </button>
              </div>
              <div className="hidden sm:flex sm:items-center w-full">
                <div className="flex-1 font-medium text-sm sm:text-md">
                  Accounting Voucher Creation
                </div>
                <div className="flex-1 text-center font-medium text-sm sm:text-md">
                  Company Name
                </div>
                <div className="flex-1 text-right">
                  <button onClick={handleClose} className="hover:text-gray-200">
                    <FaTimes size={18} />
                  </button>
                </div>
              </div>
            </div>

            {/* Main content */}
            <div className="bg-white flex-1 min-h-0 rounded-b-lg border border-gray-200 border-t-0 shadow-sm w-full flex flex-col">
              <div className="flex-1 min-h-0 overflow-auto px-3 sm:px-6 py-4">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-6">
                  <div className="flex items-center justify-center sm:justify-start">
                    <span className="text-gray-700 font-medium mr-2">
                      Payment
                    </span>
                    <span className="text-gray-700 mr-2">No.</span>
                    <input
                      type="text"
                      value={paymentNo}
                      onChange={(e) => setPaymentNo(e.target.value)}
                      className="border border-gray-300 rounded px-2 py-1 w-12 text-center"
                    />
                  </div>
                  <div className="text-center sm:text-right">
                    <input
                      type="date"
                      value={selectedDate}
                      onChange={handleDateChange}
                      className="border border-gray-300 rounded px-3 py-1 mb-1 w-full sm:w-auto"
                    />
                    {selectedDate && (
                      <div className="text-gray-600 text-sm">
                        {getDayFromDate(selectedDate)}
                      </div>
                    )}
                  </div>
                </div>

                <div className="mb-4">
                  <div className="text-left mb-2">
                    <span className="text-gray-700">Account :</span>
                  </div>
                  <div className="text-left mb-4">
                    <span className="text-gray-700">Current balance :</span>
                  </div>
                </div>

                <div className="mb-6">
                  <div className="flex border-t border-b border-gray-300 py-2 font-medium">
                    <div className="flex-1 text-left text-gray-700 text-sm sm:text-base">
                      Particulars
                    </div>
                    <div className="w-24 sm:w-32 text-right text-gray-700 text-sm sm:text-base">
                      Amount
                    </div>
                  </div>
                  <div className="flex py-3 min-h-12">
                    <div className="flex-1 text-left"></div>
                    <div className="w-24 sm:w-32 text-right"></div>
                  </div>
                </div>
              </div>

              {/* Narration */}
              <div className="border-t border-gray-200 px-3 sm:px-6 py-4 mt-auto">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
                  <div className="text-left">
                    <span className="text-gray-700 text-sm sm:text-base">
                      Narration:
                    </span>
                  </div>
                  <div className="w-full sm:w-64">
                    <input
                      type="text"
                      className="w-full border border-gray-300 rounded px-3 py-1 text-sm sm:text-base"
                      placeholder="Enter narration"
                    />
                  </div>
                </div>
              </div>
              <div className="flex justify-end gap-3 px-3 sm:px-6 py-3">
                <button
                  type="button"
                  className="bg-gray-300 hover:bg-gray-400 text-gray-800 text-sm sm:text-base font-medium py-1.5 px-4 rounded"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm sm:text-base font-medium py-1.5 px-4 rounded"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </main>

        {/* Toolbar with modal triggers */}
        <Toolbar
          isOpen={sidebarOpen}
          toggleSidebar={toggleSidebar}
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
            setSelectedDate(tempDate);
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
          onConfirm={() => setShowPeriodModal(false)}
        />
      )}

      {showCompanyModal && (
        <CompanyModal
          selectedCompany={selectedCompany}
          companies={companydetail1}
          setSelectedCompany={setSelectedCompany}
          onClose={() => setShowCompanyModal(false)}
          onConfirm={() => setShowCompanyModal(false)}
        />
      )}

      {showSelectCompanyModal && (
        <SelectCompanyModal
          tempSelectedCompany={tempSelectedCompany}
          setTempSelectedCompany={setTempSelectedCompany}
          selectedCompanies={selectedCompanies}
          companies={companydetail2}
          setSelectedCompanies={setSelectedCompanies}
          onClose={() => setShowSelectCompanyModal(false)}
          onConfirm={() => setShowSelectCompanyModal(false)}
        />
      )}

      {showShutCompanyModal && (
        <ShutCompanyModal
          companies={companydetail2}
          selectedCompanies={selectedCompanies}
          setSelectedCompanies={setSelectedCompanies}
          selectedCompany={selectedCompany}
          onClose={() => setShowShutCompanyModal(false)}
        />
      )}
    </div>
  );
}
