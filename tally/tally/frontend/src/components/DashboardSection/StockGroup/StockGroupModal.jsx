import React, { useEffect, useRef, useState } from "react";
import { MdOutlineClose } from "react-icons/md";
import ListOfGroup from "./ListOfGroup";
import Navbar from "../Navbar";
import Toolbar from "../Toolbar";
import CompanyModal from "../CompanyModal";
import PeriodModal from "../PeriodModal";
import ShutCompanyModal from "../ShutCompanyModal";
import SelectCompanyModal from "../SelectCompanyModal";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";
import config from "../../../../utils/config";
import { createPortal } from "react-dom";
import ListOfClassification from "./ListOfClassification";

export default function StockGroupModal() {
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showUnderList, setShowUnderList] = useState(false);

  const [showHsnDropdown, setShowHsnDropdown] = useState(false);
  const [showGstDropdown, setShowGstDropdown] = useState(false);
  const [showTaxDropdown, setShowTaxDropdown] = useState(false);

  const [showMoreHsn, setShowMoreHsn] = useState(false);
  const [showMoreGst, setShowMoreGst] = useState(false);
  const [showSlabModal, setShowSlabModal] = useState(false);
  const [showMoreDetails, setShowMoreDetails] = useState(false);

  const [gstClassification, setGstClassification] = useState([]);
  const [dropdownPosition, setDropdownPosition] = useState({
    top: 0,
    left: 0,
    width: 0,
  });

  const [showClassificationList, setShowClassificationList] = useState(false);
  const [showGstClassificationList, setShowGstClassificationList] = useState(false);

  const hsnRef = useRef();
  const gstRef = useRef();
  const taxRef = useRef();

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const [formData, setFormData] = useState({
    name: "",
    under: "Primary",
    group_id: null,
    should_qty: "No",
    hsn_source: "As per company/stock group",
    gst_rate_source: "As per company/stock group",
    hsn_source_details: 'Not Available',
    hsn_code: '',
    hsn_description: '',
    hsn_gst_classification: '',
    hsn_gst_classification_id: null,
    gst_source_details: 'Not Available',
    gst_classification: '',
    gst_classification_id: null,
    taxability_type: '',
    gst_rate: "0%"
  });

  const hsnOption = [
    "As per company/stock group",
    "Specify Details here",
    "Use GST classification",
    "Specify in voucher",
  ];

  const gstOption = [
    "As per company/stock group",
    "Specify Details here",
    "Use GST classification",
    "Specify Slab Based Rate",
    "Specify in voucher",
  ];

  const taxOption = [
    "Exempt",
    "Nil Rated",
    "Non GST",
    "Taxable"
  ];

  // ========== CONDITIONS ==========
  const disableGstCodeDesc =
    ["As per company/stock group", "Specify in voucher", "Use GST classification"].includes(
      formData.gst_rate_source
    ) ||
    ["Exempt", "Nil Rated", "Non GST"].includes(formData.taxability_type);
 
  const disableHsnCodeDesc = 
    ["As per company/stock group", "Specify in voucher", "Use GST classification"].includes(formData.hsn_source);

  const showClassification = formData.hsn_source === "Use GST classification";
  const showGstClassification = formData.gst_rate_source === "Use GST classification";
  const hideGstFields = formData.gst_rate_source === "Specify Slab Based Rate" || formData.gst_rate_source === "Specify in voucher"
  const disableTaxability = formData.gst_rate_source === "As per company/stock group"

  const updateDropdownPosition = (ref) => {
    if (!ref?.current) return;
    const rect = ref.current.getBoundingClientRect();
    setDropdownPosition({
      top: rect.bottom + window.scrollY,
      left: rect.left + window.scrollX,
      width: rect.width,
    });
  };

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // ========== GST SELECT ==========
  const handleGstSelect = (opt) => {
    updateField("gst_rate_source", opt);

    if (opt === "Specify Slab Based Rate") {
      updateField("gst_rate", "0%");
      updateField("taxability_type", "");
      setShowSlabModal(true);
    }

    setShowGstDropdown(false);
  };

const handleSave = (updatedData) => {
  const isHistoryUpdate =
    Array.isArray(updatedData) && typeof updatedData[0] === "object";

  // ===============================
  // 🟢 CASE 1: HISTORY UPDATE
  // ===============================
  if (isHistoryUpdate) {
    const historyData = updatedData[0];

    setFormData((prev) => ({
      ...prev,

      // 🔁 ONLY HSN / SAC (HISTORY)
      ...(historyData.hsn_source !== undefined && {
        hsn_source: historyData.hsn_source,
      }),
      ...(historyData.hsn_source_details !== undefined && {
        hsn_source_details: historyData.hsn_source_details,
      }),
      ...(historyData.hsn_code !== undefined && {
        hsn_code: historyData.hsn_code,
      }),
      ...(historyData.hsn_description !== undefined && {
        hsn_description: historyData.hsn_description,
      }),
      ...(historyData.hsn_gst_classification !== undefined && {
        hsn_gst_classification: historyData.hsn_gst_classification,
      }),
      ...(historyData.hsn_gst_classification_id !== undefined && {
        hsn_gst_classification_id:
          historyData.hsn_gst_classification_id,
      }),

      // 🔁 ONLY GST RATE (HISTORY)
      ...(historyData.gst_rate_source !== undefined && {
        gst_rate_source: historyData.gst_rate_source,
      }),
      ...(historyData.gst_source_details !== undefined && {
        gst_source_details: historyData.gst_source_details,
      }),
      ...(historyData.taxability_type !== undefined && {
        taxability_type: historyData.taxability_type,
      }),
      ...(historyData.gst_rate !== undefined && {
        gst_rate: historyData.gst_rate,
      }),
      ...(historyData.gst_classification !== undefined && {
        gst_classification: historyData.gst_classification,
      }),
      ...(historyData.gst_classification_id !== undefined && {
        gst_classification_id:
          historyData.gst_classification_id,
      }),
      ...(historyData.slab_rate !== undefined && {
        slab_rate: historyData.slab_rate,
      }),
    }));

    return; // ⛔ STOP here – no overwrite
  }

  // ===============================
  // 🟢 CASE 2: NORMAL UPDATE
  // ===============================
  setFormData((prev) => ({
    ...prev,
    ...updatedData, // SAFE: only non-history updates
  }));
};

  // ========== SUBMIT ==========
  const handleSubmit = async () => {
    if (!formData.name) {
      toast.error("Name is required");
      return;
    }

    try {
      const payload = {
        name: formData.name,
        under: formData.group_id || null,
        should_qty: formData.should_qty || 'No',
        hsn_source: formData.hsn_source || 'As per company/stock group',
        gst_rate_source: formData.gst_rate_source || 'As per company/stock group',
        hsn_code: formData.hsn_code || '',
        hsn_description: formData.hsn_description || '',
        hsn_gst_classification_id: formData.hsn_gst_classification_id || null,
        gst_classification_id: formData.gst_classification_id || null,
        gst_rate: formData.gst_rate || '0%',
        taxability_type: formData.taxability_type || '',
        slab_rate: formData.slab_rate || [],
      }
      const res = await axios.post(`${config.baseurl}create_stock_group/`, payload);

      if (res.status === 200 || res.status === 201) {
        toast.success("Group created successfully");
        navigate(-1);
      } else {
        toast.error("Failed to create group");
      }
    } catch (err) {
      toast.error("Error while creating group");
      console.log(err);
    }
  };

  // ========== PORTAL DROPDOWN ==========
  const DropdownPortal = ({ children }) =>
    createPortal(children, document.body);

  const fetchGST = async () => {
    try {
      const res = await axios.get(`${config.baseurl}get_list_of_classification`);
      if (res.status === 200) {
        setGstClassification(res.data.data);
      } else toast.error("Failed to fetch GST classification");
    } catch (e) {
      toast.error("Failed to fetch GST classification");
    }
  };

  useEffect(() => {
    fetchGST();
  }, []);
  console.log('gst classification', gstClassification)

  return (
    <div className="min-h-screen bg-gray-100">
      {/* NAVBAR */}
      <Navbar toggleSidebar={toggleSidebar} />

      <div className="flex">
        <div className="flex w-full justify-center px-4 py-8 overflow-y-auto">
          <div className="bg-white w-full rounded-2xl shadow-2xl overflow-hidden">
            {/* HEADER */}
            <div className="flex justify-between items-center bg-emerald-700 text-white px-6 py-3 shadow-sm">
              <h2 className="text-xl font-semibold tracking-wide">
                Stock Group Creation
              </h2>
              <button
                onClick={() => navigate(-1)}
                className="hover:text-gray-200"
              >
                <MdOutlineClose size={26} />
              </button>
            </div>

            {/* MAIN CONTENT */}
            <div className="flex w-full items-start justify-between h-full">
              {/* LEFT PANEL */}
              <div className="w-full border-r h-full flex flex-col">
                <div className="p-8 overflow-y-auto max-h-[75vh] bg-gray-50">
                  <div className="grid grid-cols-2 gap-8">
                    {/* NAME */}
                    <div className="col-span-2">
                      <label className="text-sm font-medium mb-1 block">
                        Name
                      </label>
                      <input
                        type="text"
                        className="w-full border rounded-lg px-4 py-2.5 bg-white"
                        placeholder="Enter stock group name"
                        value={formData.name}
                        onChange={(e) => updateField("name", e.target.value)}
                      />
                    </div>

                    {/* UNDER */}
                    <div className="col-span-2">
                      <label className="text-sm font-medium mb-1 block">
                        Under
                      </label>
                      <div
                        className="w-full border rounded-lg px-4 py-2.5 bg-gray-100 cursor-pointer"
                        onClick={() => setShowUnderList(true)}
                      >
                        {formData.under}
                      </div>
                    </div>

                    {/* SHOULD QTY */}
                    <div className="col-span-2">
                      <label className="text-sm font-medium mb-1 block">
                        Should quantities of items be added?
                      </label>
                      <select
                        className="w-full border rounded-lg px-4 py-2.5"
                        value={formData.should_qty}
                        onChange={(e) =>
                          updateField("should_qty", e.target.value)
                        }
                      >
                        <option value="Yes">Yes</option>
                        <option value="No">No</option>
                      </select>
                    </div>

                    {/* HSN/SAC & RELATED DETAILS */}
                    <div className="col-span-2 mt-6">
                        <h3 className="text-lg font-semibold text-emerald-700 mb-2">Statutory Details</h3>
                        <div className="h-px bg-emerald-200 mb-4"></div>
                    </div>

                    {/* ================= HSN/SAC & Related Details ================= */}
                    <div className="col-span-2">
                      <h4 className="font-semibold text-gray-700 mb-2 underline">HSN/SAC & Related Details</h4>
                     <label className="block text-sm font-medium mb-1">HSN/SAC Details</label>

                      {/* HSN DROPDOWN */}
                      <div
                        ref={hsnRef}
                        onClick={() => {
                          updateDropdownPosition(hsnRef);
                          setShowHsnDropdown(!showHsnDropdown);
                        }}
                        className="w-full border px-4 py-2.5 rounded bg-white cursor-pointer flex justify-between"
                      >
                        {formData.hsn_source}
                        {showHsnDropdown ? "▲" : "▼"}
                      </div>

                      {showHsnDropdown && (
                        <DropdownPortal>
                          <div
                            className="absolute bg-white border rounded shadow-md z-60 max-h-60 overflow-y-auto"
                            style={{ top: dropdownPosition.top, left: dropdownPosition.left, width: dropdownPosition.width }}
                          >
                            <div className="px-3 py-2 font-semibold text-gray-700 border-b bg-gray-100">
                              List of Actions
                            </div>

                            <div
                              className="px-3 py-2 text-blue-600 underline cursor-pointer text-sm"
                              onClick={() => setShowMoreHsn(!showMoreHsn)}
                            >
                              {showMoreHsn ? "Show Less" : "Show More"}
                            </div>

                            {(showMoreHsn ? hsnOption : hsnOption.slice(0, 3)).map((opt, idx) => (
                              <div
                                key={idx}
                                className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
                                onClick={() => {
                                  setFormData(prev => ({
                                    ...prev,
                                    hsn_source: opt,       // only update the string
                                  }));
                                  setShowHsnDropdown(false);
                                }}
                              >
                                {opt}
                              </div>
                            ))}
                          </div>
                        </DropdownPortal>
                      )}

                      {/* CLASSIFICATION SELECTOR */}
                      {showClassification && (
                        <div className="mt-2">
                          <label className="text-sm font-semibold">Classification</label>
                          <input
                            type="text"
                            value={formData.hsn_gst_classification}
                            readOnly
                            onClick={() => setShowClassificationList(true)}
                            className="w-full border px-3 py-2 rounded bg-white cursor-pointer"
                            placeholder="Select Classification"
                          />
                        </div>
                      )}

                      {/* HSN CODE / DESCRIPTION */}
                      {formData.hsn_source !== 'Specify in voucher' && (
                        <div className="mt-2">
                          <label className="text-sm font-semibold">Source of Details</label>
                          <input
                            disabled={disableHsnCodeDesc}
                            value={formData.hsn_source_details || formData.under}
                            onChange={(e) => setFormData(prev => ({ ...prev, hsn_source_details: e.target.value }))}
                            className={`w-full border px-3 py-2 rounded ${disableHsnCodeDesc ? 'bg-gray-200' : ''}`}
                            placeholder="Enter HSN/SAC Code"
                          />

                          <label className="text-sm font-semibold">HSN/SAC Code</label>
                          <input
                            disabled={disableHsnCodeDesc}
                            value={formData.hsn_code}
                            onChange={(e) => setFormData(prev => ({ ...prev, hsn_code: e.target.value }))}
                            className={`w-full border px-3 py-2 rounded ${disableHsnCodeDesc ? 'bg-gray-200' : ''}`}
                            placeholder="Enter HSN/SAC Code"
                          />

                          <label className="text-sm font-semibold mt-2">Description</label>
                          <input
                            disabled={disableHsnCodeDesc}
                            value={formData.hsn_description}
                            onChange={(e) => setFormData(prev => ({ ...prev, hsn_description: e.target.value }))}
                            className={`w-full border px-3 py-2 rounded ${disableHsnCodeDesc ? 'bg-gray-200' : ''}`}
                            placeholder="Enter Description"
                          />

                        </div>
                      )}
                    </div>

                    {/* ================= GST RATE & Related Details ================= */}
                    <div className="col-span-2 mt-4">
                      <h4 className="font-semibold text-gray-700 mb-2 underline">GST Rate & Related Details</h4>
                      <label className="block text-sm font-medium mb-1">GST Rate Details</label>

                      {/* GST DROPDOWN */}
                      <div
                        ref={gstRef}
                        className="w-full border px-4 py-2.5 rounded bg-white cursor-pointer flex justify-between"
                        onClick={() => {
                          updateDropdownPosition(gstRef);
                          setShowGstDropdown(!showGstDropdown);
                        }}
                      >
                        <span>{formData.gst_rate_source}</span>
                        <span>{showGstDropdown ? "▲" : "▼"}</span>
                      </div>

                      {showGstDropdown && (
                        <DropdownPortal>
                          <div
                            className="absolute bg-white border rounded shadow-md z-50"
                            style={{ top: dropdownPosition.top, left: dropdownPosition.left, width: dropdownPosition.width }}
                          >
                            <div className="px-3 py-2 font-semibold text-gray-700 border-b bg-gray-100">
                              List of Actions
                            </div>

                            <div
                              className="px-3 py-2 text-blue-600 underline cursor-pointer text-sm"
                              onClick={() => setShowMoreGst(!showMoreGst)}
                            >
                              {showMoreGst ? "Show Less" : "Show More"}
                            </div>

                            {(showMoreGst ? gstOption : gstOption.slice(0, 3)).map((opt, id) => (
                              <div
                                key={id}
                                className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
                                onClick={() => {
                                  // Handle string options
                                  if (opt === "Use GST classification") {
                                    setFormData(prev => ({ ...prev, gst_rate_source: opt }));
                                    setShowGstClassificationList(true);
                                  } else if (opt === "Specify Slab-Based Rate") {
                                    setFormData(prev => ({
                                      ...prev,
                                      gst_rate_source: opt,
                                      gst_rate: '0%',
                                      taxability_type: ''
                                    }));
                                    setShowSlabModal(true);
                                  } else {
                                    setFormData(prev => ({
                                      ...prev,
                                      gst_rate_source: opt,
                                      gst_rate: '0%',
                                      taxability_type: ''
                                    }));
                                  }
                                  setShowGstDropdown(false);
                                }}
                              >
                                {opt}
                              </div>
                            ))}
                          </div>
                        </DropdownPortal>
                      )}

                      {!hideGstFields && (
                        <>
                          <label className="font-medium text-sm mt-3 block">Source Details</label>
                          <input
                            type="text"
                            disabled={disableGstCodeDesc}
                            value={formData.gst_source_details}
                            onChange={(e) => updateField('gst_source_details', e.target.value)}
                            className={`border w-full px-3 py-2 rounded ${disableGstCodeDesc ? 'bg-gray-200' : ''}`}
                          />

                          {/* TAXABILITY */}
                          <label className="font-medium text-sm mt-3 block">Taxability Type</label>
                          <div
                            ref={taxRef}
                            className={`border px-4 py-2 rounded-lg bg-gray-200 mt-1 flex justify-between ${
                              disableTaxability ? 'bg-gray-200 cursor-not-allowed' : 'cursor-pointer'
                            }`}
                            onClick={() => {
                              if (!disableTaxability) {
                                updateDropdownPosition(taxRef);
                                setShowTaxDropdown(!showTaxDropdown);
                              }
                            }}
                          >
                            <span>{formData.taxability_type || 'Select Type'}</span>
                            <span>{showTaxDropdown ? "▲" : "▼"}</span>
                          </div>

                          {showTaxDropdown && !disableTaxability && (
                            <DropdownPortal>
                              <div className="absolute bg-white border rounded shadow-md z-50" style={dropdownPosition}>
                                {taxOption.map((item, id) => (
                                  <div
                                    key={id}
                                    className="px-3 py-2 hover:bg-gray-200 cursor-pointer"
                                    onClick={() => {
                                    updateField('taxability_type', item);
                                    setShowTaxDropdown(false);
                                    }}
                                  >
                                    {item}
                                  </div>
                                ))}
                              </div>
                            </DropdownPortal>
                          )}

                          {/* GST RATE INPUT */}
                          <label className="font-medium text-sm mt-3 block">GST Rate</label>
                          <input
                            type="text"
                            disabled={disableGstCodeDesc}
                            value={formData.gst_rate}
                            onChange={(e) => updateField('gst_rate', e.target.value)}
                            className={`border w-full px-3 py-2 rounded ${disableGstCodeDesc ? 'bg-gray-200' : ''}`}
                          />

                          {/* GST CLASSIFICATION SELECTOR */}
                          {showGstClassification && (
                            <div className="mt-2">
                              <label className="text-sm font-semibold">GST Classification</label>
                              <input
                                type="text"
                                value={formData.gst_classification}
                                readOnly
                                onClick={() => setShowGstClassificationList(true)}
                                className="w-full border px-3 py-2 rounded bg-white cursor-pointer"
                                placeholder="Select Classification"
                              />
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  </div>

                  {/* BUTTONS */}
                  <div className="flex gap-5 mt-10">
                    <button
                      onClick={handleSubmit}
                      className="flex-1 bg-emerald-600 text-white py-2.5 rounded-lg shadow hover:bg-emerald-700 transition"
                    >
                      Save
                    </button>

                    <button
                      onClick={() => navigate(-1)}
                      className="flex-1 bg-gray-500 text-white py-2.5 rounded-lg shadow hover:bg-gray-600 transition"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* TOOLBAR */}
        <Toolbar 
          isOpen={sidebarOpen} 
          toggleSidebar={toggleSidebar} 
          formDatas={formData}
          onUpdate = {handleSave}
        />
      </div>

      {/* UNDER LIST POPUP */}
      {showUnderList && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-between p-20"
          onClick={() => setShowUnderList(false)}
        >
          <div
            className="bg-white w-80 max-h-96 overflow-y-auto rounded-xl shadow-xl"
            onClick={(e) => e.stopPropagation()}
            style={{ marginLeft: "65%" }}
          >
            <ListOfGroup
              isOpen={showUnderList}
              onClose={() => setShowUnderList(false)}
              data={formData}
              onSelect={(list) => {
                updateField('under', list.name);
                updateField('group_id', list.id);
                updateField('hsn_source_details', list.name);
                updateField('gst_source_details', list.name);
                updateField('hsn_source', list.hsn_source);
                updateField('hsn_code', list.hsn_code);
                updateField('hsn_description', list.hsn_description);
                updateField('hsn_gst_classification_id',list.hsn_gst_classification_id)
                updateField('hsn_gst_classification',list.hsn_gst_classification)
                updateField('gst_rate_source', list.gst_rate_source);
                updateField('taxability_type', list.taxability_type);
                updateField('gst_classification_id', list.gst_classification_id);
                updateField('gst_classification', list.gst_classification);
                setShowUnderList(false);
              }}
            />
          </div>
        </div>
      )}

      {/* CLASSIFICATION LIST POPUP — FIXED */}
      {showClassificationList && (
        <div
            className="fixed inset-0 z-50 flex justify-center items-center bg-black/20 bg-opacity-10"
            onClick={() => setShowClassificationList(false)}
        >
            <div
                className="bg-white w-80 max-h-96 rounded-xl shadow-xl overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
            >
                <ListOfClassification
                    isOpen={showClassificationList}
                    onClose={() => setShowClassificationList(false)}
                    onSelect={(item) => {
                        setFormData(prev => ({
                            ...prev,
                            hsn_gst_classification: item.name,        // fixed
                            hsn_gst_classification_id: item.id,
                            hsn_code: item.hsn_code || prev.hsn_code,
                            hsn_description: item.hsn_description || prev.hsn_description,
                        }));
                        setShowClassificationList(false);
                    }}
                />
            </div>
        </div>
      )}

      {showGstClassificationList && (
          <div
            className="fixed inset-0 z-50 flex justify-center items-center bg-black/20 bg-opacity-10"
            onClick={() => setShowGstClassificationList(false)}
          >
            <div
              className="bg-white w-80 max-h-96 rounded-xl shadow-xl overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <ListOfClassification
                isOpen={showGstClassificationList}
                onClose={() => setShowGstClassificationList(false)}
                onSelect={(item) => {
                  setFormData(prev => ({
                    ...prev,
                    gst_classification: item.name,        // fixed
                    gst_classification_id: item.id,
                    taxability_type: item.taxability_type || prev.taxability_type,
                    gst_rate: item.gst_rate || prev.gst_rate,
                  }));
                  setShowGstClassificationList(false);
                }}
              />
            </div>
        </div>
      )}
    </div>
  );
}
