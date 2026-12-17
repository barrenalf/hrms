import { useState } from 'react';
import { User } from '../App';
import {
  LogOut,
  User as UserIcon,
  Calendar,
  Clock,
  FileText,
  Home,
  Bell,
} from 'lucide-react';

interface EmployeeDashboardProps {
  user: User;
  onLogout: () => void;
}

type TabType = 'overview' | 'profile' | 'leave' | 'attendance';

export function EmployeeDashboard({ user, onLogout }: EmployeeDashboardProps) {
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  const employeeData = {
    employeeId: 'EMP001',
    department: 'Engineering',
    position: 'Software Developer',
    joinDate: '2023-01-15',
    manager: 'Sarah Johnson',
    leaveBalance: {
      annual: 15,
      sick: 10,
      personal: 5,
    },
    recentAttendance: [
      { date: '2024-12-09', checkIn: '08:45 AM', checkOut: '05:30 PM', status: 'Present' },
      { date: '2024-12-06', checkIn: '09:00 AM', checkOut: '05:45 PM', status: 'Present' },
      { date: '2024-12-05', checkIn: '08:30 AM', checkOut: '05:15 PM', status: 'Present' },
      { date: '2024-12-04', checkIn: '-', checkOut: '-', status: 'Leave' },
      { date: '2024-12-03', checkIn: '08:50 AM', checkOut: '05:20 PM', status: 'Present' },
    ],
    leaveRequests: [
      { id: 1, type: 'Annual Leave', startDate: '2024-12-20', endDate: '2024-12-27', status: 'Approved', days: 6 },
      { id: 2, type: 'Sick Leave', startDate: '2024-12-04', endDate: '2024-12-04', status: 'Approved', days: 1 },
      { id: 3, type: 'Personal Leave', startDate: '2024-11-15', endDate: '2024-11-16', status: 'Approved', days: 2 },
    ],
  };

  const navItems: { key: TabType; label: string; icon: React.ReactNode }[] = [
    { key: 'overview', label: 'Overview', icon: <Home className="w-5 h-5" /> },
    { key: 'profile', label: 'Profile', icon: <UserIcon className="w-5 h-5" /> },
    { key: 'leave', label: 'Leave', icon: <Calendar className="w-5 h-5" /> },
    { key: 'attendance', label: 'Attendance', icon: <Clock className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen bg-red-50">
      {/* Header */}
      <header className="bg-red-600 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-2 rounded-lg">
                <UserIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-white">Employee Portal</h1>
                <p className="text-sm text-red-100">{user.name}</p>
              </div>
            </div>
            <button
              onClick={onLogout}
              className="flex items-center gap-2 px-4 py-2 text-white hover:bg-white/20 rounded-lg transition-colors"
            >
              <LogOut className="w-5 h-5" />
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="bg-white border-b border-red-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex gap-1">
            {navItems.map(({ key, label, icon }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`flex items-center gap-2 py-4 px-3 border-b-2 transition-colors ${
                  activeTab === key
                    ? 'border-red-600 text-red-600'
                    : 'border-transparent text-gray-600 hover:text-red-500'
                }`}
              >
                {icon}
                {label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-red-100">
                <div className="flex items-center justify-between mb-4">
                  <div className="bg-green-100 p-3 rounded-lg">
                    <Calendar className="w-6 h-6 text-green-600" />
                  </div>
                </div>
                <p className="text-gray-600 mb-1">Annual Leave Balance</p>
                <p className="text-gray-800">{employeeData.leaveBalance.annual} days</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-red-100">
                <div className="flex items-center justify-between mb-4">
                  <div className="bg-red-100 p-3 rounded-lg">
                    <FileText className="w-6 h-6 text-red-600" />
                  </div>
                </div>
                <p className="text-gray-600 mb-1">Sick Leave Balance</p>
                <p className="text-gray-800">{employeeData.leaveBalance.sick} days</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-red-100">
                <div className="flex items-center justify-between mb-4">
                  <div className="bg-orange-100 p-3 rounded-lg">
                    <Clock className="w-6 h-6 text-orange-600" />
                  </div>
                </div>
                <p className="text-gray-600 mb-1">Personal Leave Balance</p>
                <p className="text-gray-800">{employeeData.leaveBalance.personal} days</p>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-red-100">
              <div className="flex items-center gap-2 mb-4">
                <Bell className="w-5 h-5 text-red-600" />
                <h2 className="text-gray-800">Recent Updates</h2>
              </div>
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                  <div>
                    <p className="text-gray-800">Leave Request Approved</p>
                    <p className="text-sm text-gray-600">Your annual leave from Dec 20-27 has been approved</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-red-50 rounded-lg">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                  <div>
                    <p className="text-gray-800">Attendance Recorded</p>
                    <p className="text-sm text-gray-600">Check-in recorded at 08:45 AM today</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="bg-white rounded-xl shadow-sm p-6 border border-red-100">
            <h2 className="text-gray-800 mb-6">Employee Profile</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-600 mb-2">Full Name</label>
                <p className="text-gray-800">{user.name}</p>
              </div>
              <div>
                <label className="block text-gray-600 mb-2">Employee ID</label>
                <p className="text-gray-800">{employeeData.employeeId}</p>
              </div>
              <div>
                <label className="block text-gray-600 mb-2">Email</label>
                <p className="text-gray-800">{user.email}</p>
              </div>
              <div>
                <label className="block text-gray-600 mb-2">Department</label>
                <p className="text-gray-800">{employeeData.department}</p>
              </div>
              <div>
                <label className="block text-gray-600 mb-2">Position</label>
                <p className="text-gray-800">{employeeData.position}</p>
              </div>
              <div>
                <label className="block text-gray-600 mb-2">Join Date</label>
                <p className="text-gray-800">{employeeData.joinDate}</p>
              </div>
              <div>
                <label className="block text-gray-600 mb-2">Manager</label>
                <p className="text-gray-800">{employeeData.manager}</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'leave' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-6 border border-red-100">
              <h2 className="text-gray-800 mb-4">Leave Balance Summary</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-green-50 rounded-lg">
                  <p className="text-gray-600 mb-1">Annual Leave</p>
                  <p className="text-gray-800">{employeeData.leaveBalance.annual} days remaining</p>
                </div>
                <div className="p-4 bg-red-50 rounded-lg">
                  <p className="text-gray-600 mb-1">Sick Leave</p>
                  <p className="text-gray-800">{employeeData.leaveBalance.sick} days remaining</p>
                </div>
                <div className="p-4 bg-orange-50 rounded-lg">
                  <p className="text-gray-600 mb-1">Personal Leave</p>
                  <p className="text-gray-800">{employeeData.leaveBalance.personal} days remaining</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6 border border-red-100">
              <h2 className="text-gray-800 mb-4">Leave History</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-red-600">
                      <th className="text-left py-3 px-4 text-white font-medium">Type</th>
                      <th className="text-left py-3 px-4 text-white font-medium">Start Date</th>
                      <th className="text-left py-3 px-4 text-white font-medium">End Date</th>
                      <th className="text-left py-3 px-4 text-white font-medium">Days</th>
                      <th className="text-left py-3 px-4 text-white font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {employeeData.leaveRequests.map((leave) => (
                      <tr key={leave.id} className="border-t border-red-50 hover:bg-red-50">
                        <td className="py-3 px-4 text-gray-800">{leave.type}</td>
                        <td className="py-3 px-4 text-gray-600">{leave.startDate}</td>
                        <td className="py-3 px-4 text-gray-600">{leave.endDate}</td>
                        <td className="py-3 px-4 text-gray-600">{leave.days}</td>
                        <td className="py-3 px-4">
                          <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                            {leave.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'attendance' && (
          <div className="bg-white rounded-xl shadow-sm p-6 border border-red-100">
            <h2 className="text-gray-800 mb-4">Attendance Records</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-red-600">
                    <th className="text-left py-3 px-4 text-white font-medium">Date</th>
                    <th className="text-left py-3 px-4 text-white font-medium">Check In</th>
                    <th className="text-left py-3 px-4 text-white font-medium">Check Out</th>
                    <th className="text-left py-3 px-4 text-white font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {employeeData.recentAttendance.map((record, index) => (
                    <tr key={index} className="border-t border-red-50 hover:bg-red-50">
                      <td className="py-3 px-4 text-gray-800">{record.date}</td>
                      <td className="py-3 px-4 text-gray-600">{record.checkIn}</td>
                      <td className="py-3 px-4 text-gray-600">{record.checkOut}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-3 py-1 rounded-full text-sm ${
                            record.status === 'Present'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-orange-100 text-orange-700'
                          }`}
                        >
                          {record.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
