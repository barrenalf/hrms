import { useState } from 'react';
import { User } from '../App';
import { Lock, Mail, Users } from 'lucide-react';

interface LoginPageProps {
  onLogin: (user: User) => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const mockUsers = [
    {
      email: 'hr@company.com',
      password: 'hr123',
      user: {
        id: '1',
        name: 'HR Manager',
        email: 'hr@company.com',
        role: 'hr' as const,
      },
    },
    {
      email: 'employee@company.com',
      password: 'emp123',
      user: {
        id: '101',
        name: 'John Doe',
        email: 'employee@company.com',
        role: 'employee' as const,
        employeeId: 'EMP001',
      },
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const foundUser = mockUsers.find(
      (u) => u.email === email && u.password === password
    );

    if (foundUser) {
      onLogin(foundUser.user);
    } else {
      setError('Invalid email or password');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-red-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-8">
        <div className="flex justify-center mb-6">
          <div className="bg-red-600 p-4 rounded-full">
            <Users className="w-8 h-8 text-white" />
          </div>
        </div>

        <h1 className="text-center text-gray-800 mb-2">HR Management System</h1>
        <p className="text-center text-gray-600 mb-8">
          Sign in to access your account
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-gray-700 mb-2">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                placeholder="Enter your email"
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="password" className="block text-gray-700 mb-2">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                placeholder="Enter your password"
                required
              />
            </div>
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg text-center">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition-colors"
          >
            Sign In
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-gray-200">
          <p className="text-center text-gray-600 mb-3">Demo Credentials:</p>
          <div className="space-y-2 text-sm">
            <div className="bg-red-50 p-3 rounded-lg">
              <p className="text-gray-700">
                <span className="font-medium">HR Manager:</span> hr@company.com / hr123
              </p>
            </div>
            <div className="bg-red-50 p-3 rounded-lg">
              <p className="text-gray-700">
                <span className="font-medium">Employee:</span> employee@company.com / emp123
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
