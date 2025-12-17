import React from 'react';
import { Anchor, Facebook, Linkedin, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-navy-900 text-white pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-1">
             <div className="flex items-center space-x-2 mb-4">
                <div className="bg-amber-500 p-1.5 rounded">
                    <Anchor className="h-5 w-5 text-navy-900" />
                </div>
                <span className="font-heading font-bold text-lg tracking-wider">MELHEK</span>
             </div>
             <p className="text-slate-400 text-sm leading-relaxed">
               Your trusted <strong>Freight Forwarder in Ethiopia</strong>. Fast, reliable, and transparent logistics solutions and <strong>Customs Clearing</strong> tailored for Ethiopian business.
             </p>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4 text-white">Services</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
                <li className="hover:text-amber-500 cursor-pointer">Shipping to Addis Ababa</li>
                <li className="hover:text-amber-500 cursor-pointer">Air Cargo Ethiopia</li>
                <li className="hover:text-amber-500 cursor-pointer">Customs Clearance Agents</li>
                <li className="hover:text-amber-500 cursor-pointer">Warehousing</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
                <li className="hover:text-amber-500 cursor-pointer">Track Shipment</li>
                <li className="hover:text-amber-500 cursor-pointer">Get Quote</li>
                <li className="hover:text-amber-500 cursor-pointer">Ethiopia Trade Guide</li>
                <li className="hover:text-amber-500 cursor-pointer">Client Login</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4 text-white">Legal</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
                <li className="hover:text-amber-500 cursor-pointer">Terms of Service</li>
                <li className="hover:text-amber-500 cursor-pointer">Privacy Policy</li>
                <li className="hover:text-amber-500 cursor-pointer">Licensing (ESLSE)</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-slate-500 text-sm text-center md:text-left">
                © {new Date().getFullYear()} Melhek Transit Service PLC. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
                <Facebook className="h-5 w-5 text-slate-400 hover:text-amber-500 cursor-pointer" />
                <Twitter className="h-5 w-5 text-slate-400 hover:text-amber-500 cursor-pointer" />
                <Linkedin className="h-5 w-5 text-slate-400 hover:text-amber-500 cursor-pointer" />
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;