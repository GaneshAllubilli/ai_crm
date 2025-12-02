import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = 'http://localhost:8000';

export const logInteraction = createAsyncThunk(
    'interaction/log',
    async (interactionData) => {
        // In a real app, this would call the backend API to save the structured form
        // For this demo, we might just use the chat agent or a direct DB call
        // Let's assume a direct endpoint for form submission if we had one, 
        // or we can use the agent to "log" it.
        // For now, let's just simulate a successful save or call a hypothetical endpoint
        // const response = await axios.post(`${API_URL}/interactions`, interactionData);
        // return response.data;
        return interactionData; // Mock return
    }
);

export const sendChatMessage = createAsyncThunk(
    'interaction/chat',
    async ({ message, threadId }) => {
        const response = await axios.post(`${API_URL}/chat`, { message, thread_id: threadId });
        return response.data;
    }
);

const interactionSlice = createSlice({
    name: 'interaction',
    initialState: {
        mode: 'form', // 'form' or 'chat'
        messages: [],
        status: 'idle',
        error: null,
    },
    reducers: {
        toggleMode: (state) => {
            state.mode = state.mode === 'form' ? 'chat' : 'form';
        },
        addMessage: (state, action) => {
            state.messages.push(action.payload);
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(sendChatMessage.fulfilled, (state, action) => {
                state.messages.push({ role: 'agent', content: action.payload.response });
            })
            .addCase(sendChatMessage.rejected, (state, action) => {
                state.error = action.error.message;
            });
    },
});

export const { toggleMode, addMessage } = interactionSlice.actions;
export default interactionSlice.reducer;
