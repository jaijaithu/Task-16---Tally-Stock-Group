import React, { useState, useEffect } from "react"; 
import Navbar from "../../Navbar";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import config from "../../../../../utils/config";
import NameAlias from "./NameAlias";
import GroupingStockGroup from "./GroupingStockGroup";
import AddQuantities from "./AddQuantities";
import GstRateHis from "./GstRateHis";
import GstRate from "./GstRate";
import HsnDetailsHis from "./HsnDetailsHis";
import HsnDetails from "./HsnDetails";
import Toolbar from "../../Toolbar";
import TdsDetails from "./TdsDetails";
import TdsDetailsHis from "./TdsDetailsHis";

export default function MoreDetails({ isOpen, onClose, data, onSave }) {
  if (!isOpen) return null;

  const navigate = useNavigate();
  const location = useLocation();

  const [search, setSearch] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [active, setActive] = useState(true);

  const [moreDetails, setMoreDetails] = useState(data || {});
  const [formData, setFormData] = useState(data || {}); // ✅ Added formData state
  const [filteredGroup, setFilteredGroup] = useState(null);
  const [modal, setModal] = useState(null);

  const handleToggle = (type) => {
    if (type === "showAll") setShowAll((p) => !p);
    if (type === "active") setActive((p) => !p);
  };

  useEffect(() => {
    setMoreDetails(data);
    setFormData(data || {}); // keep formData in sync with incoming data
  }, [data]);

  console.log("moreDetails", moreDetails);

  // ✅ Updated handleSave
  const handleSave = (updatedData) => {
    console.log("Modal:", modal);
    console.log("Updated Data Received:", updatedData);

    // ✅ HISTORY MODALS → use updatedData directly
    if (modal === "GstRateHisData" || modal === "HsnDetailsHisData") {
      setFormData(updatedData);
      onSave?.(updatedData);
      return;
    }

    // ✅ ALL OTHER MODALS → merge
    const newFormData = { ...formData, ...updatedData };
    setFormData(newFormData);
    onSave?.(newFormData);
  };
  
  
  return (
    <>
      {/* DARK OVERLAY + MODAL */}
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div className="bg-white w-[90%] max-w-5xl max-h-[90vh] rounded-xl shadow-xl overflow-y-auto relative">

          {/* CLOSE BUTTON */}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 text-gray-500 hover:text-red-600 text-2xl"
          >
            ✕
          </button>

          {/* CONTENT */}
          <div className="p-6">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">
              More Details
            </h2>

            {/* SEARCH */}
            <div className="mb-6">
              <input
                type="text"
                placeholder="Search Stock Group..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-xl bg-white shadow-sm
                focus:ring-2 focus:ring-blue-500 outline-none transition"
              />
            </div>

            {/* GENERAL DETAILS */}
            <div className="bg-white shadow-lg rounded-xl border mb-6">
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                  General Details
                </h3>

                <div className="space-y-2">
                  <div
                    className="cursor-pointer px-4 py-3 rounded-lg border hover:bg-blue-50"
                    onClick={() => setModal("aliasData")}
                  >
                    Name and Alias
                  </div>

                  <div
                    className="cursor-pointer px-4 py-3 rounded-lg border hover:bg-blue-50"
                    onClick={() => setModal("groupData")}
                  >
                    Grouping of Stock Group
                  </div>

                  <div
                    className="cursor-pointer px-4 py-3 rounded-lg border hover:bg-blue-50"
                    onClick={() => setModal("quantityData")}
                  >
                    Add quantities of items
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                  Statutary Details
                </h3>

                <div className="space-y-2">
                  <div
                    className="cursor-pointer px-4 py-3 rounded-lg border hover:bg-blue-50"
                    onClick={() => setModal("HsnDetailsData")}
                  >
                    GST HSN/SAC Related details
                  </div>

                  <div
                    className="cursor-pointer px-4 py-3 rounded-lg border hover:bg-blue-50"
                    onClick={() => setModal("HsnDetailsHisData")}
                  >
                    GST HSN/SAC Related details (History)
                  </div>

                  <div
                    className="cursor-pointer px-4 py-3 rounded-lg border hover:bg-blue-50"
                    onClick={() => setModal("GstRateData")}
                  >
                    GST Rate and Related Details
                  </div>

                  <div
                    className="cursor-pointer px-4 py-3 rounded-lg border hover:bg-blue-50"
                    onClick={() => setModal("GstRateHisData")}
                  >
                    GST Rate and Related Details (History)
                  </div>

                  <div
                    className="cursor-pointer px-4 py-3 rounded-lg border hover:bg-blue-50 flex justify-between items-center"
                    onClick={() => setModal("TdsDetailsData")}
                  >
                    <span>TDS Details</span>
                    {formData.nature_of_payment && (
                      <span className=" text-gray-600 font-medium">{formData.nature_of_payment}</span>
                    )}
                  </div>

                  <div
                    className="cursor-pointer px-4 py-3 rounded-lg border hover:bg-blue-50"
                    onClick={() => setModal("TdsDetailsHisData")}
                  >
                    TDS Details (History)
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CHILD MODALS */}
          {modal === "aliasData" && (
            <NameAlias
              open={true}
              onClose={() => setModal(null)}
              data={formData}
              onSave={handleSave}
            />
          )}

          {modal === "groupData" && (
            <GroupingStockGroup
              open={true}
              onClose={() => setModal(null)}
              data={formData}
              onSave={handleSave}
            />
          )}

          {modal === "quantityData" && (
            <AddQuantities
              open={true}
              onClose={() => setModal(null)}
              data={formData}
              onSave={handleSave}
            />
          )}

          {modal === "HsnDetailsData" && (
            <HsnDetails
              open={true}
              onClose={() => setModal(null)}
              data={formData}
              onSave={handleSave}
            />
          )}

          {modal === "HsnDetailsHisData" && (
            <HsnDetailsHis
              open={true}
              onClose={() => setModal(null)}
              data={formData}
              onSave={handleSave}
            />
          )}

          {modal === "GstRateData" && (
            <GstRate
              open={true}
              onClose={() => setModal(null)}
              data={formData}
              onSave={handleSave}
            />
          )}

          {modal === "GstRateHisData" && (
            <GstRateHis
              open={true}
              onClose={() => setModal(null)}
              data={formData}
              onSave={handleSave}
            />
          )}

          {modal === "TdsDetailsData" && (
            <TdsDetails
              open={true}
              onClose={() => setModal(null)}
              data={formData}
              onSave={handleSave}
            />
          )}

          {modal === "TdsDetailsHisData" && (
            <TdsDetailsHis
              open={true}
              onClose={() => setModal(null)}
              data={formData}
              onSave={handleSave}
            />
          )}
        </div>
      </div>
    </>
  );
}
