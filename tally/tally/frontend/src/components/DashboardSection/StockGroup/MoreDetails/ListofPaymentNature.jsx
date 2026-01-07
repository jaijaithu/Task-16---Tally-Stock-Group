import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import config from '../../../../../utils/config';
import NatureOfPayment from './NatureOfPayment';

export default function ListofPaymentNature({ isOpen, onClose, onSelect }) {
    if (!isOpen) return null;

    const [payment, setPayment] = useState([]);
    const [showCreateModal, setShowCreateModal] = useState(false);   // ⭐ NEW STATE

    const fetchPaymentNature = async () => {
        try {
            const res = await axios.get(`${config.baseurl}get_tds_payment_details/`);
            if (res.status === 200) {
                setPayment(res.data.data);
            } else {
                toast.error("Failed to fetch the data");
            }
        } catch (error) {
            toast.error("Failed to fetch data");
        }
    };

    useEffect(() => {
        fetchPaymentNature();
    }, []);

    return (
        <>
            {/* MAIN LIST MODAL */}
            <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
                <div className="bg-white p-6 rounded-xl w-[450px] shadow-xl">

                    <div className='flex justify-between items-center mb-4'>
                        <h3 className='font-bold text-xl text-gray-800'>List of Nature of Payment</h3>
                        <button className='text-gray-500 hover:text-gray-700' onClick={onClose}>
                            ✕
                        </button>
                    </div>

                    {/* CREATE BUTTON */}
                    <button
                        className='w-full mb-4 py-2 px-3 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-lg'
                        onClick={() => setShowCreateModal(true)}     // ⭐ OPEN SECOND MODAL
                    >
                        + Create
                    </button>

                    <ul className='divide-y rounded-lg border border-gray-200 bg-white shadow-sm'>

                        {/* Default Options */}
                        <li
                            className='p-3 cursor-pointer hover:bg-blue-50'
                            onClick={() => {
                                onSelect("Any");
                                onClose();
                            }}
                        >
                            <span className='text-gray-700 font-medium'>Any</span>
                        </li>

                        <li
                            className='p-3 cursor-pointer hover:bg-blue-50'
                            onClick={() => {
                                onSelect("Undefined");
                                onClose();
                            }}
                        >
                            <span className='text-gray-700 font-medium'>Undefined</span>
                        </li>

                        {/* Dynamic Options from API */}
                        {payment.map((items, index) => (
                            <li
                                key={index}
                                className='p-3 cursor-pointer hover:bg-blue-50'
                                onClick={() => {
                                    onSelect({
                                        id:items.id,
                                        name:items.name,
                                    });
                                    onClose();
                                }}
                            >
                                <span className='text-gray-700 font-medium'>{items.name}</span>
                            </li>
                        ))}

                    </ul>
                </div>
            </div>

            {/* SECOND MODAL (CREATE PAYMENT NATURE) */}
            <NatureOfPayment
                isOpen={showCreateModal}
                onClose={() => setShowCreateModal(false)}   // ⭐ Close second modal
                refreshList={fetchPaymentNature}            // OPTIONAL: refresh after save
            />
        </>
    );
}
