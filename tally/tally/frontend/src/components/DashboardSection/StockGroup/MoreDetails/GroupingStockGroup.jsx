import React, { useEffect, useState } from 'react'
import ListOfGroup from '../ListOfGroup'

export default function GroupingStockGroup({open, onClose, data, onSave}) {
    if (!open) return null

    console.log('data', data)
    const [formData, setFormData] = useState({under:'',})
    const [groupListModal, setGroupListModal] = useState(false)

    useEffect(() => {
        if (data) {
            setFormData({under:data.under || ''})
        }
    },[data])

    const handleSubmit = (e) => {
        onSave(formData)
        onClose()
    }

    const handleChange = (e) => {
        setFormData({...formData, [e.target.name]:e.target.value})
    }

  return (
    <div className='fixed inset-0 bg-black/40 flex justify-center items-center z-50'>
        <div className='bg-white p-6 rounded-xl shadow-xl w-[500px] relative'>

            {/* Close Button */}
            <button
                onClick={onClose}
                className='absolute top-3 right-3 text-red-500 hover:text-red-600 font-bold text-lg'
            >
              ✕
            </button>

            <h2 className='text-xl font-semibold mb-4'>Grouping of Stock Group</h2>

            {/* Show only selected group */}
            <div className='space-y-4'>
                <div>
                    <label className="font-medium">Under</label>
                    <input
                        type='text'
                        name='under'
                        className='w-full p-2 border rounded cursor-pointer'
                        value={formData.under}
                        onChange={handleChange}
                        onClick={() => setGroupListModal(true)}
                    />
                </div>
            </div>
            <div className='flex gap-5 mt-10'>
                <button
                    onClick={handleSubmit}
                    className='flex-1 bg-emerald-600 text-white py-2.5 rounded-lg shadow hover:bg-emerald-700'
                >
                    Save
                </button>

                <button
                    onClick={onClose}
                    className='flex-1 bg-emerald-600 text-white py-2.5 rounded-lg shadow hover:bg-emerald-700'
                >
                    Cancel
                </button>
            </div>
        </div>

        {groupListModal && (
            <div
                className='fixed inset-0 z-50 flex items-center justify-center bg-black/40'
                onClick={(e) => setGroupListModal(false)}
            >
                <div
                    className='bg-white w-80 nax-h-96 rounded-xl shadow-xl overflow-y-auto'
                    onClick={(e) => e.stopPropagation()}
                >
                    <ListOfGroup
                        isOpen={groupListModal}
                        onClose={() => setGroupListModal(false)}
                        onSelect={(group) => {
                            setFormData(prev => ({
                                ...prev,
                                under:group.name
                            }))
                            setGroupListModal(false)
                        }}
                    />
                </div>
            </div>
        )}
    </div>
  )
}
