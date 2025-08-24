import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Mail, Settings, List, Send, FileText } from "lucide-react";

// Sample email campaign data
const data = [
  { name: "Mon", emails: 120 },
  { name: "Tue", emails: 200 },
  { name: "Wed", emails: 150 },
  { name: "Thu", emails: 250 },
  { name: "Fri", emails: 300 },
];

export default function App() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-60 bg-gradient-to-b from-indigo-600 to-purple-600 text-white p-6 flex flex-col">
        <h1 className="text-2xl font-bold mb-10">AI Email</h1>
        <nav className="flex flex-col gap-6 text-lg">
          <a href="#" className="flex items-center gap-2 hover:text-yellow-300">
            <Mail size={20} /> Dashboard
          </a>
          <a href="#" className="flex items-center gap-2 hover:text-yellow-300">
            <List size={20} /> Campaigns
          </a>
          <a href="#" className="flex items-center gap-2 hover:text-yellow-300">
            <FileText size={20} /> Reports
          </a>
          <a href="#" className="flex items-center gap-2 hover:text-yellow-300">
            <Settings size={20} /> Settings
          </a>
        </nav>
      </aside>

      {/* Main Dashboard */}
      <main className="flex-1 p-8 overflow-y-auto">
        <h2 className="text-3xl font-semibold mb-8 text-gray-800">
          Email Marketing Dashboard
        </h2>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
            <h3 className="text-gray-500">Emails Sent</h3>
            <p className="text-2xl font-bold text-gray-800">1,250</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
            <h3 className="text-gray-500">Open Rate</h3>
            <p className="text-2xl font-bold text-gray-800">64%</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
            <h3 className="text-gray-500">Click Rate</h3>
            <p className="text-2xl font-bold text-gray-800">22%</p>
          </div>
        </div>

        {/* Chart */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-10">
          <h3 className="text-xl font-semibold mb-4 text-gray-800">
            Emails Sent This Week
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="emails" fill="#6366f1" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <button className="bg-indigo-600 text-white py-4 rounded-2xl shadow-lg hover:bg-indigo-700 flex items-center justify-center gap-2">
            <List size={20} /> Sanitize List
          </button>
          <button className="bg-green-500 text-white py-4 rounded-2xl shadow-lg hover:bg-green-600 flex items-center justify-center gap-2">
            <Send size={20} /> Generate Content
          </button>
          <button className="bg-yellow-500 text-white py-4 rounded-2xl shadow-lg hover:bg-yellow-600 flex items-center justify-center gap-2">
            <Mail size={20} /> Add Email to List
          </button>
        </div>

        {/* Activity Log */}
        <div className="mt-10 bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-xl font-semibold mb-4 text-gray-800">
            Activity Log
          </h3>
          <ul className="space-y-3 text-gray-700">
            <li>✔ Email list sanitized at 2:15 PM</li>
            <li>✔ Campaign "August Promo" sent at 11:00 AM</li>
            <li>✔ New email added: john@example.com</li>
          </ul>
        </div>
      </main>
    </div>
  );
}
