import React, { useState, useRef, useEffect } from 'react';   
import { MdOutlineClose } from 'react-icons/md';
import axios from 'axios';
import config from '../../../../utils/config';
import { toast } from 'react-toastify';
import GroupList from './GroupList';
import { createPortal } from 'react-dom';
import ListOfClassification from './ListOfClassification';
import Toolbar from '../Toolbar';
import SlabGstRateDetails from './SlabGstRateDetails';

export default function StockGroupSecondary({ formData: initialData, onClose, onSave }) {

    const [sidebarOpen, setSidebarOpen] = useState(false);
    const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

    const [showUnderList, setShowUnderList] = useState(false);
    const [showClassificationList, setShowClassificationList] = useState(false);
    const [showGstClassificationList, setShowGstClassificationList] = useState(false);
    const [showHsnDropdown, setShowHsnDropdown] = useState(false);
    const [showGstDropdown, setShowGstDropdown] = useState(false);
    const [showTaxDropdown, setShowTaxDropdown] = useState(false);
    const [showSlabModal, setShowSlabModal] = useState(false);
    const [showMoreHsn, setShowMoreHsn] = useState(false);
    const [showMoreGst, setShowMoreGst] = useState(false);
    const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0, width: 0 });

    const hsnRef = useRef();
    const gstRef = useRef();
    const taxRef = useRef();

    const [gstClassification, setGstClassification] = useState([]);
    const [formData, setFormData] = useState({
        name: '',
        under: 'Primary',
        group_id: null,
        should_qty: 'No',
        hsn_source: 'As per company/stock group',
        gst_rate_source: 'As per company/stock group',
        hsn_code: '',
        hsn_description: '',
        hsn_gst_classification_id: null,
        gst_classification_id: null,
        taxability_type: '',
        gst_rate: '0%',
        slab_rate: []
    });

    const hsnOption = [
        'As per company/stock group',
        'Specify Details here',
        'Use GST classification',
        'Specify in voucher',
    ];

    const gstOption = [
        'As per company/stock group',
        'Specify Details here',
        'Use GST classification',
        'Specify Slab Based Rate',
        "Specify in voucher"
    ];

    const taxOption = ['Exempt', 'Nil Rated', 'Non GST', 'Taxable'];

    const disableHsnCodeDesc = ["As per company/stock group", "Specify in voucher", "Use GST classification"].includes(formData.hsn_source);
    const disableGstCodeDesc = ["As per company/stock group", "Specify in voucher", "Use GST classification"].includes(formData.gst_rate_source) || ["Exempt", "Nil Rated", "Non GST"].includes(formData.taxability_type);
    const showClassification = formData.hsn_source === "Use GST classification";
    const showGstClassification = formData.gst_rate_source === "Use GST classification";
    const hideGstFields = formData.gst_rate_source === "Specify Slab Based Rate" || formData.gst_rate_source === "Specify in voucher";
    const disableTaxability = formData.gst_rate_source === "As per company/stock group";
    console.log('formData stock group sec', formData)

    const updatePosition = (ref) => {
        if (ref?.current) {
            const rect = ref.current.getBoundingClientRect();
            setDropdownPosition({
                top: rect.bottom + window.scrollY,
                left: rect.left + window.scrollX,
                width: rect.width
            });
        }
    };

    const updateField = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const fetchGST = async () => {
        try {
            const res = await axios.get(`${config.baseurl}get_list_of_classification`);
            if (res.status === 200) {
                setGstClassification(res.data.data);
            }
        } catch (error) {
            toast.error('Failed to fetch data');
        }
    };

    useEffect(() => {
        fetchGST();
    }, []);

    // Save handler for modal
    const handleSave = async () => {
        if (!formData.name) {
            toast.error("Name is required");
            return;
        }

        try {
            const payload = { ...formData };
            const res = await axios.post(`${config.baseurl}create_list_of_group/`, payload);

            if (res.status === 200 || res.status === 201) {
                toast.success("Group created successfully");
                // Return data to parent
                if (onSave) onSave(res.data); 
                if (onClose) onClose();
            } else {
                toast.error("Failed to create group");
            }
        } catch (err) {
            toast.error("Error while creating group");
            console.log(err.response?.data || err.message);
        }
    };

    const DropdownPortal = ({ children }) => createPortal(children, document.body);

    return (
        <div className="fixed inset-0 z-50 flex justify-center items-center bg-black/20">
            <div className="bg-white w-[90%] max-w-4xl rounded-2xl shadow-2xl overflow-hidden relative">
                {/* Header */}
                <div className='flex justify-between items-center bg-emerald-700 text-white px-6 py-3'>
                    <h2 className='text-xl font-semibold tracking-wide'>Stock Group Creation (Secondary)</h2>
                    <button onClick={onClose} className="hover:text-gray-200"><MdOutlineClose /></button>
                </div>

                {/* Form Content */}
                <div className="flex w-full items-start justify-between h-full">
                    <div className="w-full border-r h-full flex flex-col">
                        <div className="p-8 overflow-y-auto max-h-[75vh] bg-gray-50">
                            <div className="grid grid-cols-2 gap-8">

                                {/* NAME */}
                                <div className="col-span-2">
                                    <label className="block text-sm font-medium mb-1">Name</label>
                                    <input
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className='w-full border rounded-lg px-4 py-2.5 bg-white focus:ring-2 focus:ring-emerald-600'
                                        placeholder='Enter stock group name'
                                    />
                                </div>

                                {/* UNDER LIST */}
                                <div className="col-span-2">
                                    <label className="block text-sm font-medium mb-1">Under</label>
                                    <div
                                        onClick={() => setShowUnderList(true)}
                                        className="w-full border rounded-lg px-4 py-2.5 bg-gray-100 cursor-pointer"
                                    >
                                        {formData.under}
                                    </div>
                                </div>

                                {/* SHOULD QTY */}
                                <div className='col-span-2'>
                                    <label className="block text-sm font-medium mb-1">Should quantities of items be added</label>
                                    <select
                                        value={formData.should_qty}
                                        onChange={(e) => setFormData({ ...formData, should_qty: e.target.value })}
                                        className="w-full border rounded-lg px-4 py-2.5 bg-white cursor-pointer"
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
                                    updatePosition(hsnRef);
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
                                            className='w-full border px-3 py-2 rounded bg-white cursor-pointer'
                                            placeholder='Select Classification'
                                        />
                                    </div>
                                )}
                                
                                {/* HSN CODE / DESCRIPTION */}
                                {formData.hsn_source !== 'Specify in voucher' && (
                                    <div className="mt-2">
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
                                    updatePosition(gstRef);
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
                                            } else if (opt === "Specify Slab Based Rate") {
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

                                {!hideGstFields && (
                                    <>
                                    {/* TAXABILITY */}
                                    <label className="font-medium text-sm mt-3 block">Taxability Type</label>
                                    <div
                                        ref={taxRef}
                                        className={`border px-4 py-2 rounded-lg bg-white mt-1 flex justify-between ${
                                        disableTaxability ? 'bg-gray-200 cursor-not-allowed' : 'cursor-pointer'
                                        }`}
                                        onClick={() => {
                                        if (!disableTaxability) {
                                            updatePosition(taxRef);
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
                                                className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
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

                                    </>
                                )}
                                </div>
                            </div>
                            

                            {/* SAVE BUTTON */}
                            <div className="flex gap-5 mt-10">
                                <button
                                    className="flex-1 bg-emerald-600 text-white py-2.5 rounded-lg shadow hover:bg-emerald-700"
                                    onClick={handleSave}
                                >
                                    Save
                                </button>
                                <button
                                    className="flex-1 bg-gray-500 text-white py-2.5 rounded-lg shadow hover:bg-gray-600"
                                    onClick={() => navigate(-1)}
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Under List Popup */}
            {showUnderList && (
                <div className="fixed inset-0 z-50 flex justify-center items-center bg-black/20" onClick={() => setShowUnderList(false)}>
                    <div className="bg-white w-80 max-h-96 rounded-xl shadow-xl overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                        <GroupList
                            isOpen={showUnderList}
                            onClose={() => setShowUnderList(false)}
                            onSelect={(list) => {
                                updateField('under', list.name);
                                updateField('group_id', list.id);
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

            {showSlabModal && (
                <SlabGstRateDetails
                    isOpen={showSlabModal}
                    onClose={() => setShowSlabModal(false)}
                    classification={formData.name}
                    onSave={handleSave}
                />
            )}
        </div>
    );
}
