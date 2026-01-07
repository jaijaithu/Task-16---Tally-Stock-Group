import axios from 'axios' 
import React, { useEffect, useState } from 'react'
import config from '../../../../utils/config'
import { toast } from 'react-toastify'
import GSTClassification from './GSTClassification' // Import your GST modal

export default function ListOfClassification({ isOpen, onClose, onSelect }) {
    if (!isOpen) 
        return null
    const [classification, setClassification] = useState([])
    const [showCreateModal, setShowCreateModal] = useState(false)

    const fetchClassificationList = async () => {
        try {
            const res = await axios.get(`${config.baseurl}get_list_of_classification/`)
            if (res.status === 200) {
                setClassification(res.data.data)
            } else {
                toast.error('Failed to fetch the data')
            }
        } catch(error) {
            console.error('Error fetching classification data', error)
            toast.error('Failed to fetch data')
        }
    }

    useEffect(() => {
        fetchClassificationList()
    }, [])

    const handleSave = (item) => {
        if (!item || !item.name) {
            console.warn("Invalid classification returned:", item);
            fetchClassificationList();
            setShowCreateModal(false);
            return;
        }

        setClassification(prev => [item, ...prev]);
        onSelect(item);
        setShowCreateModal(false);
    };

    return (
        <>
            {/* Main List Modal */}
            <div className='p-6 bg-gray-50 border-l shadow-lg rounded-r-lg flex flex-col'>
                <div className='flex justify-between items-center mb-4'>
                    <h3 className='font-bold text-xl text-gray-800'>List of Classifications</h3>
                    <button
                        className="text-gray-500 hover:text-gray-700 focus:outline-none"
                        onClick={onClose}
                    >
                        ✕
                    </button>
                </div>

                <button
                    onClick={() => setShowCreateModal(true)}
                    className="w-full mb-4 py-2 px-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
                >
                    + Create New Classification
                </button>

                <div className="flex-1 overflow-y-auto">
                    {classification.length === 0 ? (
                        <p className="text-gray-400 text-center mt-6">No groups available</p>
                    ) : (
                        <ul className="divide-y rounded-lg border border-gray-200 bg-white shadow-sm">
                            {classification.map((list, index) => (
                                <li
                                    key={index}
                                    className="p-3 cursor-pointer hover:bg-blue-50 flex justify-between items-center transition-colors"
                                    onClick={() => onSelect(list)}
                                >
                                    <span className="text-gray-700 font-medium">{list.name}</span>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>

            {/* GST Classification Modal */}
            {showCreateModal && (
                <GSTClassification
                    isOpen={showCreateModal}
                    onClose={() => setShowCreateModal(false)}
                    onSave={handleSave}
                />
            )}
        </>
    )
}
