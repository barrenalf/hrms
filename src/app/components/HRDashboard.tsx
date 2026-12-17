import { useState } from 'react';
import { User } from '../App';
import {
  LogOut,
  LayoutDashboard,
  Users,
  UserPlus,
  Clock,
  Calendar,
  TrendingUp,
  Search,
  Filter,
  CheckCircle,
  XCircle,
} from 'lucide-react';

interface HRDashboardProps {
  user: User;
  onLogout: () => void;
}

type TabType = 'overview' | 'employees' | 'recruitment' | 'attendance' | 'leave';

export function HRDashboard({ user, onLogout }: HRDashboardProps) {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [searchTerm, setSearchTerm] = useState('');

  const dashboardStats = {
    totalEmployees: 156,
    activeRecruitments: 8,
    pendingLeaves: 5,
    todayAttendance: 142,
    attendanceRate: 91,
  };

  const employees = [
    { id: 'EMP001', name: 'John Doe', department: 'Engineering', position: 'Software Developer', status: 'Active', joinDate: '2023-01-15' },
    { id: 'EMP002', name: 'Jane Smith', department: 'Marketing', position: 'Marketing Manager', status: 'Active', joinDate: '2022-06-20' },
    { id: 'EMP003', name: 'Mike Johnson', department: 'Sales', position: 'Sales Executive', status: 'Active', joinDate: '2023-03-10' },
    { id: 'EMP004', name: 'Sarah Williams', department: 'HR', position: 'HR Specialist', status: 'Active', joinDate: '2021-11-05' },
    { id: 'EMP005', name: 'Tom Brown', department: 'Engineering', position: 'Senior Developer', status: 'Active', joinDate: '2020-08-15' },
    { id: 'EMP006', name: 'Emma Davis', department: 'Finance', position: 'Accountant', status: 'Active', joinDate: '2023-02-28' },
  ];

  const recruitments = [
    { id: 1, position: 'Frontend Developer', department: 'Engineering', applicants: 24, status: 'In Progress', posted: '2024-11-15' },
    { id: 2, position: 'Product Manager', department: 'Product', applicants: 18, status: 'Screening', posted: '2024-11-20' },
    { id: 3, position: 'UX Designer', department: 'Design', applicants: 31, status: 'Interviewing', posted: '2024-11-10' },
    { id: 4, position: 'Data Analyst', department: 'Analytics', applicants: 15, status: 'In Progress', posted: '2024-12-01' },
    { id: 5, position: 'Sales Manager', department: 'Sales', applicants: 22, status: 'Screening', posted: '2024-11-25' },
  ];

  const leaveRequests = [
    { id: 1, employee: 'John Doe', type: 'Annual Leave', startDate: '2024-12-20', endDate: '2024-12-27', days: 6, status: 'Pending' },
    { id: 2, employee: 'Jane Smith', type: 'Sick Leave', startDate: '2024-12-11', endDate: '2024-12-11', days: 1, status: 'Pending' },
    { id: 3, employee: 'Mike Johnson', type: 'Personal Leave', startDate: '2024-12-15', endDate: '2024-12-16', days: 2, status: 'Pending' },
    { id: 4, employee: 'Emma Davis', type: 'Annual Leave', startDate: '2024-12-18', endDate: '2024-12-19', days: 2, status: 'Approved' },
    { id: 5, employee: 'Tom Brown', type: 'Sick Leave', startDate: '2024-12-09', endDate: '2024-12-09', days: 1, status: 'Approved' },
  ];

  const attendanceToday = [
    { employee: 'John Doe', checkIn: '08:45 AM', checkOut: '-', status: 'Present' },
    { employee: 'Jane Smith', checkIn: '09:00 AM', checkOut: '-', status: 'Present' },
    { employee: 'Mike Johnson', checkIn: '08:30 AM', checkOut: '-', status: 'Present' },
    { employee: 'Sarah Williams', checkIn: '-', checkOut: '-', status: 'Absent' },
    { employee: 'Tom Brown', checkIn: '08:50 AM', checkOut: '-', status: 'Present' },
    { employee: 'Emma Davis', checkIn: '09:15 AM', checkOut: '-', status: 'Late' },
  ];

  const filteredEmployees = employees.filter(
    (emp) =>
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const navItems: { key: TabType; label: string; icon: React.ReactNode }[] = [
    { key: 'overview', label: 'Overview', icon: <LayoutDashboard className="w-5 h-5" /> },
    { key: 'employees', label: 'Employees', icon: <Users className="w-5 h-5" /> },
    { key: 'recruitment', label: 'Recruitment', icon: <UserPlus className="w-5 h-5" /> },
    { key: 'attendance', label: 'Attendance', icon: <Clock className="w-5 h-5" /> },
    { key: 'leave', label: 'Leave Management', icon: <Calendar className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen bg-red-50">
      {/* Header */}
      <header className="bg-red-600 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-2 rounded-lg">
                <LayoutDashboard className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-white">HR Manager Dashboard</h1>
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
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-red-100">
                <div className="flex items-center justify-between mb-4">
                  <div className="bg-red-100 p-3 rounded-lg">
                    <Users className="w-6 h-6 text-red-600" />
                  </div>
                </div>
                <p className="text-gray-600 mb-1">Total Employees</p>
                <p className="text-gray-800">{dashboardStats.totalEmployees}</p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-red-100">
                <div className="flex items-center justify-between mb-4">
                  <div className="bg-green-100 p-3 rounded-lg">
                    <UserPlus className="w-6 h-6 text-green-600" />
                  </div>
                </div>
                <p className="text-gray-600 mb-1">Active Recruitments</p>
                <p className="text-gray-800">{dashboardStats.activeRecruitments}</p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-red-100">
                <div className="flex items-center justify-between mb-4">
                  <div className="bg-orange-100 p-3 rounded-lg">
                    <Calendar className="w-6 h-6 text-orange-600" />
                  </div>
                </div>
                <p className="text-gray-600 mb-1">Pending Leave Requests</p>
                <p className="text-gray-800">{dashboardStats.pendingLeaves}</p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-red-100">
                <div className="flex items-center justify-between mb-4">
                  <div className="bg-red-100 p-3 rounded-lg">
                    <TrendingUp className="w-6 h-6 text-red-600" />
                  </div>
                </div>
                <p className="text-gray-600 mb-1">Attendance Rate</p>
                <p className="text-gray-800">{dashboardStats.attendanceRate}%</p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-red-100">
              <h2 className="text-gray-800 mb-4">Quick Actions</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button className="flex items-center gap-3 p-4 border border-red-200 rounded-lg hover:bg-red-50 transition-colors">
                  <UserPlus className="w-5 h-5 text-red-600" />
                  <span className="text-gray-700">Add New Employee</span>
                </button>
                <button className="flex items-center gap-3 p-4 border border-red-200 rounded-lg hover:bg-red-50 transition-colors">
                  <Calendar className="w-5 h-5 text-red-600" />
                  <span className="text-gray-700">Review Leave Requests</span>
                </button>
                <button className="flex items-center gap-3 p-4 border border-red-200 rounded-lg hover:bg-red-50 transition-colors">
                  <Clock className="w-5 h-5 text-red-600" />
                  <span className="text-gray-700">View Attendance Report</span>
                </button>
              </div>
            </div>

            {/* Recent Activities */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl shadow-sm p-6 border border-red-100">
                <h2 className="text-gray-800 mb-4">Recent Recruitments</h2>
                <div className="space-y-3">
                  {recruitments.slice(0, 3).map((rec) => (
                    <div key={rec.id} className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                      <div>
                        <p className="text-gray-800">{rec.position}</p>
                        <p className="text-sm text-gray-600">{rec.applicants} applicants</p>
                      </div>
                      <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm">
                        {rec.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6 border border-red-100">
                <h2 className="text-gray-800 mb-4">Pending Leave Requests</h2>
                <div className="space-y-3">
                  {leaveRequests.filter(l => l.status === 'Pending').map((leave) => (
                    <div key={leave.id} className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                      <div>
                        <p className="text-gray-800">{leave.employee}</p>
                        <p className="text-sm text-gray-600">{leave.type} - {leave.days} days</p>
                      </div>
                      <div className="flex gap-2">
                        <button className="p-2 bg-green-100 hover:bg-green-200 rounded-lg transition-colors">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                        </button>
                        <button className="p-2 bg-red-100 hover:bg-red-200 rounded-lg transition-colors">
                          <XCircle className="w-4 h-4 text-red-600" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'employees' && (
          <div className="space-y-6">
            <div className="bg-white p-4 rounded-xl shadow-sm border border-red-100">
              <div className="flex gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search employees by name, ID, or department..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                </div>
                <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-red-50 transition-colors">
                  <Filter className="w-5 h-5" />
                  Filter
                </button>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-red-100">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-red-600">
                    <tr>
                      <th className="text-left py-3 px-4 text-white font-medium">Employee ID</th>
                      <th className="text-left py-3 px-4 text-white font-medium">Name</th>
                      <th className="text-left py-3 px-4 text-white font-medium">Department</th>
                      <th className="text-left py-3 px-4 text-white font-medium">Position</th>
                      <th className="text-left py-3 px-4 text-white font-medium">Join Date</th>
                      <th className="text-left py-3 px-4 text-white font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredEmployees.map((emp) => (
                      <tr key={emp.id} className="border-t border-red-50 hover:bg-red-50">
                        <td className="py-3 px-4 text-gray-800">{emp.id}</td>
                        <td className="py-3 px-4 text-gray-800">{emp.name}</td>
                        <td className="py-3 px-4 text-gray-600">{emp.department}</td>
                        <td className="py-3 px-4 text-gray-600">{emp.position}</td>
                        <td className="py-3 px-4 text-gray-600">{emp.joinDate}</td>
                        <td className="py-3 px-4">
                          <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                            {emp.status}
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

        {activeTab === 'recruitment' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-gray-800">Active Recruitment Campaigns</h2>
              <button className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
                <UserPlus className="w-5 h-5" />
                New Position
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {recruitments.map((rec) => (
                <div key={rec.id} className="bg-white rounded-xl shadow-sm p-6 border border-red-100">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-gray-800 mb-1">{rec.position}</h3>
                      <p className="text-sm text-gray-600">{rec.department}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      rec.status === 'Interviewing' ? 'bg-green-100 text-green-700' :
                      rec.status === 'Screening' ? 'bg-red-100 text-red-700' :
                      'bg-orange-100 text-orange-700'
                    }`}>
                      {rec.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Users className="w-4 h-4" />
                      <span>{rec.applicants} applicants</span>
                    </div>
                    <div className="text-gray-600">Posted: {rec.posted}</div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-red-100 flex gap-2">
                    <button className="flex-1 px-4 py-2 border border-red-200 rounded-lg hover:bg-red-50 transition-colors text-gray-700">
                      View Details
                    </button>
                    <button className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
                      Manage
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'attendance' && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-red-100">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-gray-800">{"Today's Attendance"}</h2>
                <div className="flex items-center gap-4">
                  <div className="text-sm">
                    <span className="text-gray-600">Present: </span>
                    <span className="text-gray-800">{dashboardStats.todayAttendance}/{dashboardStats.totalEmployees}</span>
                  </div>
                  <div className="text-sm">
                    <span className="text-gray-600">Rate: </span>
                    <span className="text-green-600">{dashboardStats.attendanceRate}%</span>
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-red-600">
                    <tr>
                      <th className="text-left py-3 px-4 text-white font-medium">Employee</th>
                      <th className="text-left py-3 px-4 text-white font-medium">Check In</th>
                      <th className="text-left py-3 px-4 text-white font-medium">Check Out</th>
                      <th className="text-left py-3 px-4 text-white font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {attendanceToday.map((record, index) => (
                      <tr key={index} className="border-t border-red-50 hover:bg-red-50">
                        <td className="py-3 px-4 text-gray-800">{record.employee}</td>
                        <td className="py-3 px-4 text-gray-600">{record.checkIn}</td>
                        <td className="py-3 px-4 text-gray-600">{record.checkOut}</td>
                        <td className="py-3 px-4">
                          <span className={`px-3 py-1 rounded-full text-sm ${
                            record.status === 'Present' ? 'bg-green-100 text-green-700' :
                            record.status === 'Late' ? 'bg-orange-100 text-orange-700' :
                            'bg-red-100 text-red-700'
                          }`}>
                            {record.status}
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

        {activeTab === 'leave' && (
          <div className="space-y-6">
            <div className="flex items-center gap-4 mb-4">
              <button className="px-4 py-2 bg-red-600 text-white rounded-lg">
                All Requests
              </button>
              <button className="px-4 py-2 text-gray-600 hover:bg-red-50 rounded-lg">
                Pending
              </button>
              <button className="px-4 py-2 text-gray-600 hover:bg-red-50 rounded-lg">
                Approved
              </button>
              <button className="px-4 py-2 text-gray-600 hover:bg-red-50 rounded-lg">
                Rejected
              </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-red-100">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-red-600">
                    <tr>
                      <th className="text-left py-3 px-4 text-white font-medium">Employee</th>
                      <th className="text-left py-3 px-4 text-white font-medium">Leave Type</th>
                      <th className="text-left py-3 px-4 text-white font-medium">Start Date</th>
                      <th className="text-left py-3 px-4 text-white font-medium">End Date</th>
                      <th className="text-left py-3 px-4 text-white font-medium">Days</th>
                      <th className="text-left py-3 px-4 text-white font-medium">Status</th>
                      <th className="text-left py-3 px-4 text-white font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leaveRequests.map((leave) => (
                      <tr key={leave.id} className="border-t border-red-50 hover:bg-red-50">
                        <td className="py-3 px-4 text-gray-800">{leave.employee}</td>
                        <td className="py-3 px-4 text-gray-600">{leave.type}</td>
                        <td className="py-3 px-4 text-gray-600">{leave.startDate}</td>
                        <td className="py-3 px-4 text-gray-600">{leave.endDate}</td>
                        <td className="py-3 px-4 text-gray-600">{leave.days}</td>
                        <td className="py-3 px-4">
                          <span className={`px-3 py-1 rounded-full text-sm ${
                            leave.status === 'Approved' ? 'bg-green-100 text-green-700' :
                            leave.status === 'Pending' ? 'bg-orange-100 text-orange-700' :
                            'bg-red-100 text-red-700'
                          }`}>
                            {leave.status}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          {leave.status === 'Pending' && (
                            <div className="flex gap-2">
                              <button className="p-1.5 bg-green-100 hover:bg-green-200 rounded transition-colors">
                                <CheckCircle className="w-4 h-4 text-green-600" />
                              </button>
                              <button className="p-1.5 bg-red-100 hover:bg-red-200 rounded transition-colors">
                                <XCircle className="w-4 h-4 text-red-600" />
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
