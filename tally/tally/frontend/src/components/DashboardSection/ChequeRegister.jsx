import { useState } from "react";
import Navbar from "./Navbar";
import Toolbar from "./Toolbar";
import { FaTimes } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

import PeriodModal from "./PeriodModal";
import CompanyModal from "./CompanyModal";
import SelectCompanyModal from "./SelectCompanyModal";
import ShutCompanyModal from "./ShutCompanyModal";

export default function ChequeRegister() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleClose = () => {
    navigate(-1);
  };

  const [showPeriodModal, setShowPeriodModal] = useState(false);
  const [showCompanyModal, setShowCompanyModal] = useState(false);
  const [showSelectCompanyModal, setShowSelectCompanyModal] = useState(false);
  const [showShutCompanyModal, setShowShutCompanyModal] = useState(false);
  const [tempPeriodFrom, setTempPeriodFrom] = useState("");
  const [tempPeriodTo, setTempPeriodTo] = useState("");
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [tempSelectedCompany, setTempSelectedCompany] = useState(null);
  const [selectedCompanies, setSelectedCompanies] = useState([]);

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
            <div className="bg-emerald-700 text-white rounded-t-lg border border-gray-200 shadow-sm px-3 sm:px-5 py-3 w-full">
              <div className="text-center font-medium text-sm sm:text-md sm:hidden">
                Cheque Register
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
                  Cheque Register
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

            <div className="bg-white flex-1 min-h-0 rounded-b-lg border border-gray-200 border-t-0 shadow-sm w-full flex flex-col">
              <div className="flex-1 min-h-0 overflow-auto px-3 sm:px-1 py-4 flex flex-col justify-between">
                <div>
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-6">
                    <div className="flex items-center justify-center sm:justify-start">
                      <span className="text-gray-700 font-medium mr-2 pl-1">
                        Bank wise Register
                      </span>
                    </div>
                  </div>
                  <div className="overflow-x-auto mb-6">
                    <div className="min-w-max">
                      <div className="flex border-t border-b border-gray-300 text-gray-700 text-sm sm:text-base">
                        <div className="flex-1 text-left font-medium py-2 px-2">
                          Particulars
                        </div>
                        <div className="flex-1 text-left border-l border-gray-300 font-medium py-2 px-2">
                          Available Cheques
                        </div>
                        <div className="flex flex-col items-center justify-center border-l border-gray-300 w-[350px]">
                          <div className="text-center border-b border-gray-300 w-full py-1">
                            <div className="font-semibold text-gray-800 leading-tight text-sm">
                              For 1-Apr-25
                            </div>
                          </div>
                          <div className="flex w-full text-center text-[12px] font-medium">
                            <div className="flex-1 border-r border-gray-300 py-1">
                              <div>Unreconciled</div>
                            </div>
                            <div className="flex-1 border-r border-gray-300 py-1">
                              <div>Reconciled</div>
                            </div>
                            <div className="flex-1 border-r border-gray-300 py-1">
                              <div>Bank</div>
                            </div>
                            <div className="flex-1 border-r border-gray-300 py-1">
                              <div>Cancelled</div>
                            </div>
                          </div>
                        </div>
                        <div className="flex-1 text-left border-l border-gray-300 font-medium py-2 px-2">
                          Out of Period
                        </div>
                        <div className="flex-1 text-left border-l border-gray-300 font-medium py-2 px-2">
                          Total Cheques
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="text-gray-500 text-sm italic text-center py-10"></div>
                </div>
                <div className="flex justify-between items-center border-t border-gray-300 pt-3 mt-4">
                  <div className="font-semibold text-gray-800">Grand Total</div>
                  <input
                    type="text"
                    value="0.00"
                    readOnly
                    className="border border-gray-300 rounded-md px-3 py-1 w-32 text-right bg-gray-100 text-gray-700"
                  />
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
          setShowPeriodModal={setShowPeriodModal}
          setShowCompanyModal={setShowCompanyModal}
          setShowSelectCompanyModal={setShowSelectCompanyModal}
          setShowShutCompanyModal={setShowShutCompanyModal}
        />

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
