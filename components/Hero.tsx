import React, { useState } from 'react';
import { Search, ArrowRight, Truck, Ship, Plane } from 'lucide-react';
import { useTheme } from '../ThemeContext';

const Hero: React.FC<{ setPage: (p: any) => void }> = ({ setPage }) => {
  const [trackingId, setTrackingId] = useState('');
  const { settings } = useTheme();

  return (
    <div className="relative bg-navy-900 h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={settings.heroImage}
          alt="Freight Forwarder Ethiopia Logistics Truck and Cargo" 
          className="w-full h-full object-cover opacity-30 transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/80 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* Left: Text Content */}
          <div className="space-y-6 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
              Leading Freight Forwarder in Ethiopia
            </div>
            
            <h1 className="text-4xl md:text-6xl font-heading font-bold text-white leading-tight">
              Bridging the <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">Horn to the World</span>
            </h1>
            
            <p className="text-lg text-slate-300 max-w-lg mx-auto md:mx-0">
              Navigating the complexities of Ethiopian trade. As your trusted <strong>Customs Clearing Agents</strong>, we handle <strong>Shipping to Addis Ababa</strong>, port clearance, and road transport so you can focus on your business.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4">
              <button 
                onClick={() => setPage('contact')}
                className="px-8 py-3 bg-amber-500 hover:bg-amber-600 text-navy-900 font-bold rounded-lg transition-transform hover:-translate-y-1 shadow-lg shadow-amber-500/25"
              >
                Get a Free Quote
              </button>
              <button 
                onClick={() => setPage('services')}
                className="px-8 py-3 bg-transparent border border-slate-600 text-white hover:bg-slate-800 rounded-lg font-medium transition-colors"
              >
                Explore Services
              </button>
            </div>
          </div>

          {/* Right: Quick Track Widget */}
          <div className="hidden md:block">
            <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-2xl shadow-2xl max-w-md ml-auto">
              <h3 className="text-white font-heading font-semibold text-xl mb-6 flex items-center gap-2">
                <Search className="text-amber-500 h-5 w-5" />
                Quick Track
              </h3>
              
              <div className="space-y-4">
                <div className="relative">
                  <input
                    type="text"
                    value={trackingId}
                    onChange={(e) => setTrackingId(e.target.value)}
                    placeholder="Enter Container or Bill of Lading No."
                    className="w-full bg-navy-950/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
                  />
                  <button className="absolute right-2 top-2 bottom-2 bg-amber-500 hover:bg-amber-600 text-navy-900 px-4 rounded-md font-bold text-sm transition-colors">
                    Track
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-2">
                  <div className="flex flex-col items-center justify-center p-3 rounded-lg bg-navy-950/30 border border-slate-700 hover:border-amber-500/50 transition-colors cursor-pointer group">
                    <Ship className="h-6 w-6 text-slate-400 group-hover:text-amber-400 mb-1" />
                    <span className="text-xs text-slate-400">Ocean</span>
                  </div>
                  <div className="flex flex-col items-center justify-center p-3 rounded-lg bg-navy-950/30 border border-slate-700 hover:border-amber-500/50 transition-colors cursor-pointer group">
                    <Plane className="h-6 w-6 text-slate-400 group-hover:text-amber-400 mb-1" />
                    <span className="text-xs text-slate-400">Air</span>
                  </div>
                  <div className="flex flex-col items-center justify-center p-3 rounded-lg bg-navy-950/30 border border-slate-700 hover:border-amber-500/50 transition-colors cursor-pointer group">
                    <Truck className="h-6 w-6 text-slate-400 group-hover:text-amber-400 mb-1" />
                    <span className="text-xs text-slate-400">Road</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;