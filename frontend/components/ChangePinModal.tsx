import React, { useState } from 'react';
import Modal from './common/Modal';

interface ChangePinModalProps {
  currentPin: string;
  onUpdatePin: (newPin: string) => void;
  onClose: () => void;
}

const ChangePinModal: React.FC<ChangePinModalProps> = ({ currentPin, onUpdatePin, onClose }) => {
  const [oldPin, setOldPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [confirmNewPin, setConfirmNewPin] = useState('');
  const [error, setError] = useState('');

  const handlePinInputChange = (setter: React.Dispatch<React.SetStateAction<string>>) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (/^\d*$/.test(value) && value.length <= 4) {
      setter(value);
      setError('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (oldPin !== currentPin) {
      setError('Incorrect current PIN.');
      return;
    }
    if (newPin.length !== 4) {
      setError('New PIN must be 4 digits.');
      return;
    }
    if (newPin !== confirmNewPin) {
      setError('New PINs do not match.');
      return;
    }
    if (newPin === oldPin) {
      setError('New PIN cannot be the same as the old PIN.');
      return;
    }

    onUpdatePin(newPin);
    onClose();
  };
  
  const commonInputClasses = "w-full bg-primary-800 border border-primary-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary-500";

  return (
    <Modal title="Change PIN" onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="current-pin" className="block text-sm font-medium text-primary-200 mb-1">Current PIN</label>
          <input
            id="current-pin"
            type="password"
            value={oldPin}
            onChange={handlePinInputChange(setOldPin)}
            className={commonInputClasses}
            maxLength={4}
            autoComplete="off"
            autoFocus
            required
            inputMode="numeric"
          />
        </div>
        <div>
          <label htmlFor="new-pin" className="block text-sm font-medium text-primary-200 mb-1">New PIN</label>
          <input
            id="new-pin"
            type="password"
            value={newPin}
            onChange={handlePinInputChange(setNewPin)}
            className={commonInputClasses}
            maxLength={4}
            autoComplete="new-password"
            required
            inputMode="numeric"
          />
        </div>
        <div>
          <label htmlFor="confirm-new-pin" className="block text-sm font-medium text-primary-200 mb-1">Confirm New PIN</label>
          <input
            id="confirm-new-pin"
            type="password"
            value={confirmNewPin}
            onChange={handlePinInputChange(setConfirmNewPin)}
            className={commonInputClasses}
            maxLength={4}
            autoComplete="new-password"
            required
            inputMode="numeric"
          />
        </div>
        
        {error && <p className="text-red-400 text-sm">{error}</p>}

        <div className="pt-2 flex justify-end gap-3">
          <button type="button" onClick={onClose} className="px-4 py-2 rounded-lg bg-primary-700 hover:bg-primary-600 text-white font-semibold">Cancel</button>
          <button type="submit" className="px-4 py-2 rounded-lg bg-primary-600 hover:bg-primary-500 text-white font-semibold">Update PIN</button>
        </div>
      </form>
    </Modal>
  );
};

export default ChangePinModal;
