import React, { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { sendChatMessage, addMessage } from '../../store/interactionSlice';
import { Send, Bot, User } from 'lucide-react';

const InteractionChat = () => {
    const [input, setInput] = useState('');
    const dispatch = useDispatch();
    const messages = useSelector((state) => state.interaction.messages);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMessage = { role: 'user', content: input };
        dispatch(addMessage(userMessage));
        dispatch(sendChatMessage({ message: input, threadId: 'demo-thread' }));
        setInput('');
    };

    return (
        <div className="bg-white rounded-xl shadow-lg max-w-2xl mx-auto border border-gray-100 flex flex-col h-[600px]">
            <div className="p-4 border-b border-gray-100 bg-gray-50 rounded-t-xl">
                <h2 className="text-lg font-semibold text-gray-800 flex items-center">
                    <Bot className="mr-2 text-blue-600" size={24} />
                    AI Assistant
                </h2>
                <p className="text-sm text-gray-500 ml-8">
                    I can help you log interactions, schedule follow-ups, or find medical info.
                </p>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.length === 0 && (
                    <div className="text-center text-gray-400 mt-10">
                        <p>Start a conversation...</p>
                        <p className="text-xs mt-2">Try: "Log a call with Dr. Smith about X"</p>
                    </div>
                )}
                {messages.map((msg, index) => (
                    <div
                        key={index}
                        className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                        <div
                            className={`max-w-[80%] p-3 rounded-2xl ${msg.role === 'user'
                                    ? 'bg-blue-600 text-white rounded-br-none'
                                    : 'bg-gray-100 text-gray-800 rounded-bl-none'
                                }`}
                        >
                            <div className="flex items-start">
                                {msg.role !== 'user' && <Bot size={16} className="mr-2 mt-1 flex-shrink-0" />}
                                <p className="text-sm leading-relaxed">{msg.content}</p>
                            </div>
                        </div>
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>

            <div className="p-4 border-t border-gray-100">
                <form onSubmit={handleSend} className="flex gap-2">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        className="flex-1 px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white"
                        placeholder="Type your message..."
                    />
                    <button
                        type="submit"
                        className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-xl transition-all shadow-md hover:shadow-lg"
                    >
                        <Send size={20} />
                    </button>
                </form>
            </div>
        </div>
    );
};

export default InteractionChat;
