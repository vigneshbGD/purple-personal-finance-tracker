import React, { useState } from 'react';
import { User } from '../types';

interface RegistrationScreenProps {
  onSetPin: (pin: string) => void;
  user: User;
}

const RegistrationScreen: React.FC<RegistrationScreenProps> = ({ onSetPin, user }) => {
  const [pin, setPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [error, setError] = useState('');

  const handlePinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (/^\d*$/.test(value) && value.length <= 4) {
      setPin(value);
      setError('');
    }
  };
  
  const handleConfirmPinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (/^\d*$/.test(value) && value.length <= 4) {
      setConfirmPin(value);
      setError('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin.length !== 4) {
      setError('PIN must be 4 digits.');
      return;
    }
    if (pin !== confirmPin) {
      setError('PINs do not match.');
      return;
    }
    onSetPin(pin);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-primary-900">
      <div className="w-full max-w-xs text-center">
        <h1 className="text-3xl font-bold text-white mb-2">Welcome, {user.name.split(' ')[0]}!</h1>
        <p className="text-primary-300 mb-8">Set up your 4-digit PIN to secure your wallet.</p>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="pin" className="block text-sm font-medium text-primary-200 mb-2">Create PIN</label>
            <input
              id="pin"
              type="password"
              value={pin}
              onChange={handlePinChange}
              className="w-full px-4 py-3 text-center text-lg tracking-[1em] bg-primary-800 border border-primary-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
              maxLength={4}
              autoComplete="new-password"
            />
          </div>
          <div>
            <label htmlFor="confirm-pin" className="block text-sm font-medium text-primary-200 mb-2">Confirm PIN</label>
            <input
              id="confirm-pin"
              type="password"
              value={confirmPin}
              onChange={handleConfirmPinChange}
              className="w-full px-4 py-3 text-center text-lg tracking-[1em] bg-primary-800 border border-primary-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
              maxLength={4}
              autoComplete="new-password"
            />
          </div>
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <button
            type="submit"
            className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-300 disabled:bg-primary-800 disabled:cursor-not-allowed"
            disabled={pin.length !== 4 || confirmPin.length !== 4}
          >
            Create PIN
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegistrationScreen;
