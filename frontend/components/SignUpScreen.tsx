import React, { useState } from 'react';
import { User } from '../types';
import Icon from './common/Icon';

interface SignUpScreenProps {
  onRegister: (user: User) => void;
}

const SignUpScreen: React.FC<SignUpScreenProps> = ({ onRegister }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!validateEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    onRegister({ name: name.trim(), email });
  };

  const commonInputClasses = "w-full bg-primary-800 border border-primary-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary-500";

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-primary-900">
      <div className="w-full max-w-sm text-center">
        <div className="flex justify-center items-center gap-3 mb-6">
            <Icon name="piggy-bank" className="w-10 h-10 text-primary-400" />
            <h1 className="text-3xl font-bold text-white">Purple Finance</h1>
        </div>
        <p className="text-primary-300 mb-8">Your personal finance journey starts here. <br/> Create your account.</p>
        <form onSubmit={handleSubmit} className="space-y-6 text-left">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-primary-200 mb-2">Full Name</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={commonInputClasses}
              placeholder="John Doe"
              autoComplete="name"
              required
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-primary-200 mb-2">Email Address</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={commonInputClasses}
              placeholder="you@example.com"
              autoComplete="email"
              required
            />
          </div>
          {error && <p className="text-red-400 text-sm text-center">{error}</p>}
          <button
            type="submit"
            className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-300 disabled:bg-primary-800 disabled:cursor-not-allowed"
            disabled={!name || !email}
          >
            Continue
          </button>
        </form>
      </div>
    </div>
  );
};

export default SignUpScreen;
