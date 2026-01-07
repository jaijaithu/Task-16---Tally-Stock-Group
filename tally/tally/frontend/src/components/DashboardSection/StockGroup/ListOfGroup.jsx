import React, { useEffect, useState } from 'react';
import config from '../../../../utils/config';
import axios from 'axios';
import { toast } from 'react-toastify';
import StockGroupSecondary from './StockGroupSecondary';
import { useNavigate } from 'react-router-dom';

export default function ListOfGroup({ isOpen, onClose, onSelect, data, gstClassification = [] }) {
  if (!isOpen) return null;

  const navigate = useNavigate();
  const [groupList, setGroupList] = useState([]);
  const [showStockGroupModal, setShowStockGroupModal] = useState(false);

  // Fetch all stock groups
  const fetchGroupList = async () => {
    try {
      const res = await axios.get(`${config.baseurl}get_list_of_group/`);
      if (res.status === 200) {
        setGroupList(res.data.data);
      } else {
        toast.error('Failed to fetch the group list');
      }
    } catch (error) {
      console.error('Error fetching group list:', error);
      toast.error('Failed to fetch the data');
    }
  };

  useEffect(() => {
    fetchGroupList();
  }, []);

  // Map HSN classification ID from GST classification list
  const handleGroupSelect = (list) => {
    const selectedHsn = gstClassification.find(
      g => g.name === list.hsn_gst_classification
    );

    const selectedGst = gstClassification.find(
      g => g.name === list.gst_classification
    );

    onSelect({
      ...list,
      hsn_gst_classification_id: selectedHsn?.id || null,
      gst_classification_id: selectedGst?.id || null,
    });

    onClose(); // close the modal
  };

  return (
    <>
      <div className="p-6 bg-gray-50 border-l shadow-lg rounded-r-lg flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-xl text-gray-800">List of Groups</h3>
          <button
            className="text-gray-500 hover:text-gray-700 focus:outline-none"
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        {/* Create Button */}
        <button
          className="w-full mb-4 py-2 px-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
          onClick={() => setShowStockGroupModal(true)}
        >
          + Create New Group
        </button>

        {/* Group List */}
        <div className="flex-1 overflow-y-auto">
          {groupList.length === 0 ? (
            <p className="text-gray-400 text-center mt-6">No groups available</p>
          ) : (
            <ul className="divide-y rounded-lg border border-gray-200 bg-white shadow-sm">
              {groupList.map((list, index) => (
                <li
                  key={index}
                  className="p-3 cursor-pointer hover:bg-blue-50 flex justify-between items-center transition-colors"
                  onClick={() => handleGroupSelect(list)}
                >
                  <span className="text-gray-700 font-medium">{list.name}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Create New Group Modal */}
      {showStockGroupModal && (
        <StockGroupSecondary
          formData={data}
          gstClassification={gstClassification} // pass GST list
          onClose={() => setShowStockGroupModal(false)}
          onSave={(item) => {
            // Map HSN classification ID from GST list
            const selectedHsn = gstClassification.find(
              g => g.name === item.hsn_gst_classification
            );

             // Map GST classification ID from GST list
            const selectedGst = gstClassification.find(
              g => g.name === item.gst_classification
            );
            const newItem = {
              ...item,
              hsn_gst_classification_id: selectedHsn?.id || null,
              gst_classification_id: selectedGst?.id || null,
            };

            setGroupList(prev => [...prev, newItem]);

            if (onSelect) onSelect(newItem);
            setShowStockGroupModal(false);
            toast.success('New group created successfully');
          }}
        />
      )}
    </>
  );
}
