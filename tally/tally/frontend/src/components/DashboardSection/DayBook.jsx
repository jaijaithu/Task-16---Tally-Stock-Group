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

export default function DayBook() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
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

      <div className="flex h-screen">
        <main className="flex-1 min-h-0 w-full bg-gray-100">
          <div className="flex flex-col h-full w-full max-w-7xl mx-auto">
            <div className="bg-emerald-700 text-white rounded-t-lg border border-gray-200 shadow-sm px-3 sm:px-5 py-3 w-full">
              <div className="flex items-center justify-between w-full">
                <div className="font-medium text-sm sm:text-md">Day Book</div>
                <button onClick={handleClose} className="hover:text-gray-200">
                  <FaTimes size={18} />
                </button>
              </div>
            </div>
            <div className="bg-white flex-1 min-h-0 rounded-b-lg border border-gray-200 border-t-0 shadow-sm w-full flex flex-col">
              <div className="flex-1 min-h-0 overflow-auto px-3 sm:px-6 py-4">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
                  <div className="flex items-center justify-center sm:justify-start">
                    <span className="text-gray-700 font-medium mr-2 text-lg">
                      Day Book
                    </span>
                  </div>
                  <div className="text-center sm:text-right">
                    <span>For </span>
                    <input
                      type="date"
                      value={selectedDate}
                      onChange={handleDateChange}
                      className="border border-gray-300 rounded px-3 py-1 mb-1 w-full sm:w-auto"
                    />
                  </div>
                </div>
                <div className="mb-6 overflow-x-auto">
                  <div className="min-w-max">
                    <div className="flex border-t border-b border-gray-300 font-medium text-gray-700 text-sm sm:text-base">
                      <div className="flex-1 text-left border-l border-gray-300">
                        Date
                      </div>
                      <div className="flex-1 text-left border-l border-gray-300">
                        Particulars
                      </div>
                      <div className="flex-1 text-left border-l border-gray-300">
                        Vch Type
                      </div>
                      <div className="flex-1 text-left border-l border-gray-300">
                        Vch No
                      </div>
                      <div className="flex-1 flex flex-col border-l border-r border-gray-300">
                        <div className="border-b border-gray-300 pb-1 text-left">
                          Debit Amount
                        </div>
                        <div className="text-left text-xs text-gray-500 pt-1">
                          Inward Qty
                        </div>
                      </div>
                      <div className="flex-1 flex flex-col border-l border-r border-gray-300">
                        <div className="border-b border-gray-300 pb-1 text-left">
                          Credit Amount
                        </div>
                        <div className="text-left text-xs text-gray-500 pt-1">
                          Outward Qty
                        </div>
                      </div>
                    </div>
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

        <Toolbar
          isOpen={sidebarOpen}
          toggleSidebar={toggleSidebar}
          setShowDateModal={setShowDateModal}
          setShowPeriodModal={setShowPeriodModal}
          setShowCompanyModal={setShowCompanyModal}
          setShowSelectCompanyModal={setShowSelectCompanyModal}
          setShowShutCompanyModal={setShowShutCompanyModal}
        />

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
    </div>
  );
}
