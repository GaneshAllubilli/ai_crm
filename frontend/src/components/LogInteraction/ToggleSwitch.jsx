import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleMode } from '../../store/interactionSlice';
import { MessageSquare, FileText } from 'lucide-react';

const ToggleSwitch = () => {
    const dispatch = useDispatch();
    const mode = useSelector((state) => state.interaction.mode);

    return (
        <div className="flex justify-center mb-6">
            <div className="bg-white p-1 rounded-lg shadow-sm border border-gray-200 flex">
                <button
                    onClick={() => mode === 'chat' && dispatch(toggleMode())}
                    className={`flex items-center px-4 py-2 rounded-md transition-all ${mode === 'form'
                            ? 'bg-blue-600 text-white shadow-md'
                            : 'text-gray-500 hover:text-gray-700'
                        }`}
                >
                    <FileText size={18} className="mr-2" />
                    Form View
                </button>
                <button
                    onClick={() => mode === 'form' && dispatch(toggleMode())}
                    className={`flex items-center px-4 py-2 rounded-md transition-all ${mode === 'chat'
                            ? 'bg-blue-600 text-white shadow-md'
                            : 'text-gray-500 hover:text-gray-700'
                        }`}
                >
                    <MessageSquare size={18} className="mr-2" />
                    Chat Assistant
                </button>
            </div>
        </div>
    );
};

export default ToggleSwitch;
