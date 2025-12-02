import React from 'react';
import { useSelector } from 'react-redux';
import ToggleSwitch from './components/LogInteraction/ToggleSwitch';
import InteractionForm from './components/LogInteraction/InteractionForm';
import InteractionChat from './components/LogInteraction/InteractionChat';
import { Activity } from 'lucide-react';

function App() {
  const mode = useSelector((state) => state.interaction.mode);

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Activity className="h-8 w-8 text-blue-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">HCP Connect</span>
            </div>
            <div className="flex items-center">
              <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                JD
              </div>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900">Interaction Log</h1>
          <p className="mt-2 text-gray-600">Record your recent engagements with healthcare professionals.</p>
        </div>

        <ToggleSwitch />

        <div className="transition-all duration-300 ease-in-out">
          {mode === 'form' ? <InteractionForm /> : <InteractionChat />}
        </div>
      </main>
    </div>
  );
}

export default App;
