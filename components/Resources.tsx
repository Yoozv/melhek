import React from 'react';
import { Fuel, FileText, TrendingUp, AlertCircle } from 'lucide-react';

const Resources: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-heading font-bold text-navy-900 mb-4">The Ethiopia Trade Guide</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Stay updated with the latest regulations, fuel prices, and customs procedures. We empower our clients with knowledge.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-amber-500">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-amber-100 p-2 rounded-lg">
                <Fuel className="h-6 w-6 text-amber-600" />
              </div>
              <h3 className="font-bold text-lg text-navy-900">Fuel Prices</h3>
            </div>
            <p className="text-slate-500 text-sm mb-4">Updated: Oct 2023</p>
            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm border-b border-slate-100 pb-2">
                <span className="text-slate-600">Diesel</span>
                <span className="font-bold text-navy-900">79.75 ETB/L</span>
              </div>
              <div className="flex justify-between items-center text-sm border-b border-slate-100 pb-2">
                <span className="text-slate-600">Benzene</span>
                <span className="font-bold text-navy-900">77.65 ETB/L</span>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-navy-500">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-navy-100 p-2 rounded-lg">
                <FileText className="h-6 w-6 text-navy-800" />
              </div>
              <h3 className="font-bold text-lg text-navy-900">Customs Tariffs</h3>
            </div>
            <p className="text-slate-500 text-sm mb-4">Recent Changes</p>
            <ul className="space-y-3">
              <li className="flex gap-2 text-sm text-slate-600">
                <div className="w-1.5 h-1.5 rounded-full bg-navy-500 mt-1.5 shrink-0"></div>
                New excise tax on EVs reduced to 5%.
              </li>
              <li className="flex gap-2 text-sm text-slate-600">
                <div className="w-1.5 h-1.5 rounded-full bg-navy-500 mt-1.5 shrink-0"></div>
                Duty-free privileges for Agro-processing machinery updated.
              </li>
            </ul>
            <button className="mt-4 text-amber-600 text-sm font-semibold hover:underline">Download PDF Guide</button>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-slate-500">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-slate-100 p-2 rounded-lg">
                <TrendingUp className="h-6 w-6 text-slate-800" />
              </div>
              <h3 className="font-bold text-lg text-navy-900">Market News</h3>
            </div>
             <p className="text-slate-500 text-sm mb-4">Weekly Digest</p>
             <div className="space-y-4">
               <div className="block">
                 <h4 className="font-semibold text-slate-800 text-sm">Djibouti Port Expansion</h4>
                 <p className="text-xs text-slate-500 mt-1">New terminal capacity increases throughput by 15%...</p>
               </div>
               <div className="block">
                 <h4 className="font-semibold text-slate-800 text-sm">Berbera Corridor</h4>
                 <p className="text-xs text-slate-500 mt-1">Alternative routing updates and road conditions...</p>
               </div>
             </div>
          </div>
        </div>

        {/* Callout */}
        <div className="mt-12 bg-amber-50 border border-amber-200 rounded-lg p-6 flex flex-col md:flex-row gap-4 items-center">
           <AlertCircle className="h-8 w-8 text-amber-600 shrink-0" />
           <div className="flex-1">
             <h4 className="font-bold text-amber-800">Franco Valuta Updates</h4>
             <p className="text-sm text-amber-900/70">The National Bank has issued new directives regarding Franco Valuta imports for basic commodities. Contact our advisory team for eligibility.</p>
           </div>
           <button className="px-4 py-2 bg-white border border-amber-300 text-amber-700 font-semibold rounded-md hover:bg-amber-100">Consult Expert</button>
        </div>
      </div>
    </div>
  );
};

export default Resources;
