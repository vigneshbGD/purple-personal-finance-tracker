import React, { useState } from 'react';
import Icon from './common/Icon';
import ChangePinModal from './ChangePinModal';

interface SettingsScreenProps {
  pin: string;
  updatePin: (newPin: string) => void;
}

const SettingsScreen: React.FC<SettingsScreenProps> = ({ pin, updatePin }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="p-4 md:p-6 lg:p-8">
      <div className="flex items-center gap-3 mb-6">
        <Icon name="settings" className="w-8 h-8 text-primary-300" />
        <h1 className="text-2xl font-bold text-white">Settings</h1>
      </div>
      
      <div className="bg-primary-900/80 rounded-xl p-4 md:p-6 shadow-lg border border-primary-800">
        <h2 className="text-lg font-semibold text-white mb-4">Security</h2>
        <div className="flex items-center justify-between bg-primary-900 p-3 rounded-lg">
          <p className="font-medium text-primary-200">Change your application PIN</p>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-primary-600 hover:bg-primary-500 text-white font-bold py-2 px-4 rounded-lg transition-colors"
          >
            Change PIN
          </button>
        </div>
      </div>
      
      {isModalOpen && (
        <ChangePinModal
          currentPin={pin}
          onUpdatePin={updatePin}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </div>
  );
};

export default SettingsScreen;
