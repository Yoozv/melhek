import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { MapPin, Package, Clock, FileText, Bell } from 'lucide-react';
import { Shipment } from '../types';

const Dashboard: React.FC = () => {
  // Mock Data
  const activeShipments: Shipment[] = [
    { id: 'MEL-88291', origin: 'Shanghai, CN', destination: 'Modjo, ET', status: 'Customs Clearing', eta: '2 Days', type: 'Sea', progress: 85 },
    { id: 'MEL-99210', origin: 'Dubai, UAE', destination: 'Bole, Addis', status: 'In Transit', eta: '5 Hours', type: 'Air', progress: 95 },
    { id: 'MEL-77321', origin: 'Mumbai, IN', destination: 'Kality, ET', status: 'Pending', eta: '14 Days', type: 'Sea', progress: 10 },
  ];

  const statsData = [
    { name: 'Jan', containers: 12 },
    { name: 'Feb', containers: 19 },
    { name: 'Mar', containers: 8 },
    { name: 'Apr', containers: 24 },
    { name: 'May', containers: 18 },
    { name: 'Jun', containers: 32 },
  ];

  return (
    <div className="bg-slate-100 min-h-screen">
      {/* Portal Header */}
      <header className="bg-white shadow-sm py-4 px-8 flex justify-between items-center">
        <div>
           <h1 className="text-xl font-bold text-navy-900">Client Portal</h1>
           <p className="text-xs text-slate-500">Welcome back, AfroTech Industries PLC</p>
        </div>
        <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-400 hover:text-navy-900">
                <Bell className="h-5 w-5" />
                <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="h-8 w-8 bg-navy-900 rounded-full flex items-center justify-center text-white font-bold text-xs">
                AT
            </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-navy-900 text-white p-6 rounded-xl shadow-lg relative overflow-hidden">
                <div className="relative z-10">
                    <p className="text-slate-400 text-sm font-medium">Active Shipments</p>
                    <h3 className="text-4xl font-bold mt-2">12</h3>
                    <p className="text-amber-500 text-xs mt-2 flex items-center gap-1">
                        <span className="bg-amber-500/20 px-1 rounded">+2</span> from last week
                    </p>
                </div>
                <Package className="absolute right-4 bottom-4 h-16 w-16 text-white/5" />
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <p className="text-slate-500 text-sm font-medium">Total Volume (2023)</p>
                <h3 className="text-4xl font-bold text-navy-900 mt-2">145 <span className="text-base font-normal text-slate-400">TEU</span></h3>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <p className="text-slate-500 text-sm font-medium">Documents Pending</p>
                <h3 className="text-4xl font-bold text-navy-900 mt-2">3</h3>
                <p className="text-red-500 text-xs mt-2">Action required</p>
            </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
            {/* Active Shipments List */}
            <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <h3 className="font-bold text-navy-900 mb-6 flex items-center gap-2">
                    <Clock className="h-5 w-5 text-amber-500" />
                    Live Tracking
                </h3>
                <div className="space-y-4">
                    {activeShipments.map((shipment) => (
                        <div key={shipment.id} className="border border-slate-100 rounded-lg p-4 hover:border-amber-500/50 transition-colors">
                            <div className="flex justify-between items-start mb-3">
                                <div>
                                    <span className="text-xs font-bold bg-slate-100 text-slate-600 px-2 py-1 rounded">{shipment.id}</span>
                                    <h4 className="font-bold text-navy-900 mt-2">{shipment.origin} <span className="text-slate-400 mx-1">→</span> {shipment.destination}</h4>
                                </div>
                                <div className="text-right">
                                    <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                                        shipment.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                                        shipment.status === 'In Transit' ? 'bg-blue-100 text-blue-700' :
                                        'bg-amber-100 text-amber-700'
                                    }`}>
                                        {shipment.status}
                                    </span>
                                    <p className="text-xs text-slate-500 mt-1">ETA: {shipment.eta}</p>
                                </div>
                            </div>
                            
                            {/* Progress Bar */}
                            <div className="w-full bg-slate-100 rounded-full h-2">
                                <div 
                                    className="bg-navy-900 h-2 rounded-full transition-all duration-1000" 
                                    style={{ width: `${shipment.progress}%` }}
                                ></div>
                            </div>
                            <div className="flex justify-between mt-2 text-xs text-slate-400">
                                <span>Departed</span>
                                <span>Arrived</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Documents & Chart */}
            <div className="space-y-8">
                 <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                    <h3 className="font-bold text-navy-900 mb-4">Volume Overview</h3>
                    <div className="h-48 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={statsData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="name" tick={{fontSize: 10}} axisLine={false} tickLine={false} />
                                <YAxis hide />
                                <Tooltip cursor={{fill: '#f1f5f9'}} />
                                <Bar dataKey="containers" fill="#0f172a" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                    <h3 className="font-bold text-navy-900 mb-4">Quick Documents</h3>
                    <ul className="space-y-3">
                        {['Commercial Invoice #992', 'Packing List #992', 'Bank Permit #221'].map((doc, i) => (
                            <li key={i} className="flex items-center justify-between p-2 hover:bg-slate-50 rounded cursor-pointer group">
                                <div className="flex items-center gap-3">
                                    <FileText className="h-4 w-4 text-slate-400 group-hover:text-amber-500" />
                                    <span className="text-sm text-slate-600">{doc}</span>
                                </div>
                                <span className="text-xs text-amber-600 font-medium">Download</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
