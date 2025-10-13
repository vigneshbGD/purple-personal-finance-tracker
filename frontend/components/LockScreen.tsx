import React, { useState, useEffect, useRef } from 'react';
import Icon from './common/Icon';
import { User } from '../types';

interface LockScreenProps {
  correctPin: string;
  onUnlock: () => void;
  user: User | null;
}

const LockScreen: React.FC<LockScreenProps> = ({ correctPin, onUnlock, user }) => {
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [shake, setShake] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (pin.length === 4) {
      if (pin === correctPin) {
        onUnlock();
      } else {
        setError('Incorrect PIN. Please try again.');
        setShake(true);
        setTimeout(() => {
          setPin('');
          setShake(false);
        }, 500);
      }
    }
  }, [pin, correctPin, onUnlock]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handlePinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (/^\d*$/.test(value) && value.length <= 4) {
      setPin(value);
      setError('');
    }
  };

  const pinDots = Array(4).fill(0).map((_, i) => (
    <div key={i} className={`w-4 h-4 rounded-full border-2 ${i < pin.length ? 'bg-primary-400 border-primary-400' : 'border-primary-600'}`}></div>
  ));
  
  const getInitials = (name: string) => {
    const names = name.split(' ');
    return names.map(n => n[0]).join('').toUpperCase();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-primary-900">
      <div className={`w-full max-w-xs text-center transition-transform duration-500 ${shake ? 'animate-shake' : ''}`}>
        <style>{`.animate-shake { animation: shake 0.5s cubic-bezier(.36,.07,.19,.97) both; } @keyframes shake { 10%, 90% { transform: translate3d(-1px, 0, 0); } 20%, 80% { transform: translate3d(2px, 0, 0); } 30%, 50%, 70% { transform: translate3d(-4px, 0, 0); } 40%, 60% { transform: translate3d(4px, 0, 0); } }`}</style>
        
        {user ? (
          <div className="mx-auto w-16 h-16 bg-primary-800 rounded-full flex items-center justify-center mb-4 text-primary-300 text-2xl font-bold">
            {getInitials(user.name)}
          </div>
        ) : (
          <div className="mx-auto w-16 h-16 bg-primary-800 rounded-full flex items-center justify-center mb-6">
            <Icon name="lock" className="w-8 h-8 text-primary-400" />
          </div>
        )}

        <h1 className="text-2xl font-bold text-white mb-2">{user ? `Welcome back, ${user.name.split(' ')[0]}` : 'Enter PIN'}</h1>
        <p className="text-primary-300 mb-6">Enter your 4-digit PIN to unlock.</p>
        
        <div className="flex justify-center space-x-4 mb-6">
            {pinDots}
        </div>
        
        <input
          ref={inputRef}
          type="password"
          value={pin}
          onChange={handlePinChange}
          className="absolute -left-[9999px]"
          maxLength={4}
          autoComplete="one-time-code"
          inputMode="numeric"
        />
        
        {error && <p className="text-red-400 text-sm h-5">{error}</p>}
      </div>
    </div>
  );
};

export default LockScreen;
