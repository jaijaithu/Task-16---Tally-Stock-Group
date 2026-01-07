import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify';
import config from '../../../../utils/config';
import { useNavigate } from 'react-router-dom';

export default function GroupList({isOpen, onClose, onSelect}) {
  if (!isOpen) return null;

  const navigate = useNavigate()
  const [groupList, setGroupList] = useState([]);

  const fetchGroupList = async () => {
    try {
      const res = await axios.get(`${config.baseurl}get_list_of_group/`);
      console.log('res', res.data);

      if (res.status === 200) {
        setGroupList(res.data.data);
      } else {
        toast.error('Failed to fetch the data');
      }
    } catch (error) {
      console.error('Error fetching the data from list of group');
      toast.error('Failed to fetch data');
    }
  };

  useEffect(() => {
    fetchGroupList();
  }, []);

  console.log('group list', groupList);

  const handleCreate = () => {
    navigate('/stock_group_creation(Sec)')
    fetchGroupList()
  }


  return (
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
                onClick={() => onSelect(list)}
              >
                <span className="text-gray-700 font-medium">{list.name}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

    </div>
  );
}
