import React, { useEffect, useRef, useState } from 'react'
import { MdOutlineClose } from 'react-icons/md'
import { createPortal } from 'react-dom'
import axios from 'axios'
import { toast } from 'react-toastify'
import config from '../../../../utils/config'
import SlabGstRate from './SlabGstRate'

export default function GSTClassification({ isOpen, onClose, onSave }) {
  if (!isOpen) return null

  const hsnRef = useRef()
  const gstRef = useRef()
  const taxRef = useRef()

  const [showHsnDropdown, setShowHsnDropdown] = useState(false)
  const [showGstDropdown, setShowGstDropdown] = useState(false)
  const [showTaxDropdown, setShowTaxDropdown] = useState(false)
  const [showSlabModal, setShowSlabModal] = useState(false)
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0, width: 0 })

  const [formData, setFormData] = useState({
    name: '',
    hsn_source: 'Not Defined',
    gst_rate_source: 'Not Defined',
    hsn_code: '',
    hsn_description: '',
    gst_classification: null,
    taxability_type: 'Taxable',
    gst_rate: '0%',
    slab_rate: []
  })

  const HSN_OPTIONS = ['Not Defined', 'Specify Details here']
  const GST_OPTIONS = [{id:1, name:'Not Defined'}, {id:2, name:'Specify Details here'}, {id:3, name:'Specify Slab Based Rates'}]
  const TAX_OPTIONS = ['Exempt', 'Nil Rated', 'Non GST', 'Taxable']

  const disableHsnCodeDesc = formData.hsn_source === 'Not Defined'
  const disableGstSection =
    formData.gst_rate_source === 'Not Defined' || formData.taxability_type !== 'Taxable'

  const disableTaxability = formData.gst_rate_source === 'Not Defined'
  const hideGstFields = formData.gst_rate_source === 'Specify Slab Based Rates'

  useEffect(() => {
    if (disableGstSection) {
      setFormData((prev) => ({ ...prev, gst_rate: '0%' }))
    }
  }, [disableGstSection])

  const updatePosition = (ref) => {
    if (ref?.current) {
      const rect = ref.current.getBoundingClientRect()
      setDropdownPosition({
        top: rect.bottom + window.scrollY,
        left: rect.left + window.scrollX,
        width: rect.width
      })
    }
  }

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleHsnSelect = (opt) => {
    if (opt === 'Not Defined') {
      setFormData((prev) => ({
        ...prev,
        hsn_source: opt,
        hsn_code: '',
        hsn_description: ''
      }))
    } else {
      updateField('hsn_source', opt)
    }
    setShowHsnDropdown(false)
  }

  const handleGstSelect = (opt) => {
    updateField("gst_rate_source", opt.name)

    if (opt.name === 'Not Defined' || opt.name === 'Specify Slab Based Rates') {
      updateField("gst_classification", null)
    } else {
      updateField("gst_classification",opt.id)
    }

    setShowGstDropdown(false)

    if (opt.name === 'Specify Slab Based Rates') {
      setTimeout(() => setShowSlabModal(true), 0)
    }
  }

const handleSubmit = async () => {
  if (!formData.name.trim()) {
    toast.error("Name is required")
    return
  }

  if (
    formData.gst_rate_source === 'Specify Slab Based Rates' &&
    (!formData.slab_rate || formData.slab_rate.length === 0)
  ) {
    toast.error('Please add atleast one slab rate')
    return
  }

  try {
    const payload = {
      name: formData.name.trim(),
      hsn_source: formData.hsn_source,
      hsn_code: formData.hsn_code.trim(),
      hsn_description: formData.hsn_description.trim(),
      gst_rate_source: formData.gst_rate_source,
      taxability_type: formData.taxability_type,
      gst_rate: (formData.gst_rate || "0").toString().replace("%", ""),
      slab_rate: formData.slab_rate,
    }

    await axios.post(
      `${config.baseurl}create_list_of_classification/`,
      payload
    )

    toast.success("GST Classification created successfully")

    // ✅ fetch latest classification
    const listRes = await axios.get(
      `${config.baseurl}get_list_of_classification/`
    )

    const latestItem = listRes.data.data.at(-1) // last created

    onSave(latestItem) // ✅ now parent gets {id, name, ...}

  } catch (err) {
    console.error("Error creating GST Classification:", err)
    toast.error(
      err.response?.data?.detail ||
      "Error while creating GST Classification"
    )
  }
}

  const DropdownPortal = ({ children }) => createPortal(children, document.body)

  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 bg-black/50 z-40" onClick={onClose}></div>

      {/* Modal */}
      <div className="fixed inset-0 flex items-center justify-center z-50 px-4">
        <div
          className="bg-white rounded-2xl shadow-xl w-full max-w-3xl overflow-y-auto max-h-[90vh] relative"
          onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
        >
          {/* Header */}
          <div className="flex justify-between items-center bg-emerald-700 text-white px-6 py-3 rounded-t-2xl">
            <h2 className="text-xl font-semibold">GST Classification</h2>
            <button onClick={onClose}><MdOutlineClose size={26} /></button>
          </div>

          {/* Body */}
          <div className="flex w-full items-start justify-between h-full">
            <div className="w-full border-r h-full flex flex-col">
              <div className="p-8 overflow-y-auto max-h-[75vh] bg-gray-50">
                <div className="grid grid-cols-2 gap-8">
                  {/* NAME */}
                  <div className="col-span-2">
                    <label className="text-sm font-medium mb-1 block">Name</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => updateField('name', e.target.value)}
                      className="w-full border rounded-lg px-4 py-2 bg-white"
                      placeholder="Enter GST classification name"
                    />
                  </div>

                  {/* HSN SECTION */}
                  <div className="col-span-2">
                    <h4 className="font-semibold underline mb-2">HSN/SAC & Related Details</h4>

                    <label className="font-medium text-sm">HSN/SAC Details</label>
                    <div
                      ref={hsnRef}
                      className="border px-4 py-2 rounded-lg bg-white mt-1 cursor-pointer flex justify-between"
                      onClick={() => {
                        updatePosition(hsnRef)
                        setShowHsnDropdown(!showHsnDropdown)
                      }}
                    >
                      <span>{formData.hsn_source}</span>
                      <span>{showHsnDropdown ? '▲' : '▼'}</span>
                    </div>

                    {showHsnDropdown && (
                      <DropdownPortal>
                        <div
                          className="absolute bg-white border rounded shadow-md z-50"
                          style={dropdownPosition}
                        >
                          <div className="px-3 py-2 font-semibold text-gray-700 border-b bg-gray-100">
                            List of Actions
                          </div>

                          {HSN_OPTIONS.map((opt, idx) => (
                            <div
                              key={idx}
                              className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
                              onClick={() => handleHsnSelect(opt)}
                            >
                              {opt}
                            </div>
                          ))}
                        </div>
                      </DropdownPortal>
                    )}

                    <div className="mt-3">
                      <label className="font-medium text-sm">HSN Code</label>
                      <input
                        type="text"
                        disabled={disableHsnCodeDesc}
                        value={formData.hsn_code}
                        onChange={(e) => updateField('hsn_code', e.target.value)}
                        className={`border w-full px-3 py-2 rounded ${disableHsnCodeDesc ? 'bg-gray-200' : ''}`}
                      />
                      <label className="font-medium text-sm mt-2 block">Description</label>
                      <input
                        type="text"
                        disabled={disableHsnCodeDesc}
                        value={formData.hsn_description}
                        onChange={(e) => updateField('hsn_description', e.target.value)}
                        className={`border w-full px-3 py-2 rounded ${disableHsnCodeDesc ? 'bg-gray-200' : ''}`}
                      />
                    </div>
                  </div>

                  {/* GST SECTION */}
                  <div className="col-span-2 mt-4">
                    <h4 className="font-semibold underline mb-2">GST Rate & Related Details</h4>

                    <label className="text-sm font-medium">GST Rate Details</label>
                    <div
                      ref={gstRef}
                      className="border px-4 py-2 rounded-lg bg-white mt-1 cursor-pointer flex justify-between"
                      onClick={() => {
                        updatePosition(gstRef)
                        setShowGstDropdown(!showGstDropdown)
                      }}
                    >
                      <span>{formData.gst_rate_source}</span>
                      <span>{showGstDropdown ? '▲' : '▼'}</span>
                    </div>

                    {showGstDropdown && (
                      <DropdownPortal>
                        <div
                          className="absolute bg-white border rounded shadow-md z-50"
                          style={dropdownPosition}
                        >
                          <div className="px-3 py-2 font-semibold text-gray-700 border-b bg-gray-100">
                            List of Actions
                          </div>

                          {GST_OPTIONS.map((opt) => (
                            <div
                              key={opt.id}
                              className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
                              onClick={() => handleGstSelect(opt)}
                            >
                              {opt.name}
                            </div>
                          ))}
                        </div>
                      </DropdownPortal>
                    )}

                    {!hideGstFields && (
                      <>
                        <label className="font-medium text-sm mt-3 block">Taxability Type</label>
                        <div
                          ref={taxRef}
                          className={`border px-4 py-2 rounded-lg bg-white mt-1 flex justify-between ${disableTaxability ? 'bg-gray-300 cursor-not-allowed' : 'cursor-pointer'}`}
                          onClick={() => {
                            if (!disableTaxability) {
                              updatePosition(taxRef)
                              setShowTaxDropdown(!showTaxDropdown)
                            }
                          }}
                        >
                          <span>{formData.taxability_type || 'Select Type'}</span>
                          <span>{showTaxDropdown ? '▲' : '▼'}</span>
                        </div>

                        {showTaxDropdown && !disableTaxability && (
                          <DropdownPortal>
                            <div
                              className="absolute bg-white border rounded shadow-md z-50"
                              style={dropdownPosition}
                            >
                              {TAX_OPTIONS.map((opt, idx) => (
                                <div
                                  key={idx}
                                  className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
                                  onClick={() => {
                                    updateField('taxability_type', opt)
                                    setShowTaxDropdown(false)
                                  }}
                                >
                                  {opt}
                                </div>
                              ))}
                            </div>
                          </DropdownPortal>
                        )}

                        <label className="font-medium text-sm mt-3 block">GST Rate</label>
                        <input
                          type="text"
                          disabled={disableGstSection}
                          value={formData.gst_rate}
                          onChange={(e) => updateField('gst_rate', e.target.value)}
                          className={`border w-full px-3 py-2 rounded ${disableGstSection ? 'bg-gray-200' : ''}`}
                        />
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex gap-4 px-6 pb-6">
            <button
              onClick={handleSubmit}
              className="bg-emerald-600 text-white w-full py-2 rounded-lg hover:bg-emerald-700"
            >
              Save
            </button>
            <button
              onClick={onClose}
              className="bg-gray-600 text-white w-full py-2 rounded-lg hover:bg-gray-700"
            >
              Cancel
            </button>
          </div>

          {/* Slab Modal */}
          <SlabGstRate
            isOpen={showSlabModal}
            onClose={() => setShowSlabModal(false)}
            classification={formData.name || "Unnamed Group"}
            onSave={(slabs) => {
              updateField('slab_rate', slabs)
              setShowSlabModal(false)
            }}
          />
        </div>
      </div>
    </>
  )
}
