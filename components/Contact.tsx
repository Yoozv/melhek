import React from 'react';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
            <h2 className="text-3xl font-heading font-bold text-navy-900">Connect With Us</h2>
            <p className="text-slate-600 mt-2">Our team is available 24/7 to support your logistics needs.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
                <div className="flex items-start gap-4">
                    <div className="bg-amber-100 p-3 rounded-full">
                        <MapPin className="h-6 w-6 text-amber-600" />
                    </div>
                    <div>
                        <h4 className="font-bold text-navy-900 text-lg">Headquarters</h4>
                        <p className="text-slate-600">Bole Bulbula Kabod Mall, 3rd Floor</p>
                        <p className="text-slate-600">Addis Ababa, Ethiopia</p>
                    </div>
                </div>

                <div className="flex items-start gap-4">
                    <div className="bg-navy-100 p-3 rounded-full">
                        <Phone className="h-6 w-6 text-navy-800" />
                    </div>
                    <div>
                        <h4 className="font-bold text-navy-900 text-lg">Phone</h4>
                        <p className="text-slate-600">+251 94 847 6240</p>
                        <p className="text-slate-600">+251 91 018 8394</p>
                    </div>
                </div>

                <div className="flex items-start gap-4">
                    <div className="bg-slate-100 p-3 rounded-full">
                        <Mail className="h-6 w-6 text-slate-800" />
                    </div>
                    <div>
                        <h4 className="font-bold text-navy-900 text-lg">Email</h4>
                        <p className="text-slate-600">melhektransit@gmail.com</p>
                    </div>
                </div>
                
                {/* WhatsApp Button */}
                <a 
                    href="https://wa.me/251948476240"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white py-4 rounded-lg font-bold flex items-center justify-center gap-3 transition-colors shadow-lg"
                >
                    <MessageCircle className="h-6 w-6" />
                    Chat on WhatsApp
                </a>
            </div>

            {/* Map Placeholder */}
            <div className="bg-slate-200 h-[400px] rounded-2xl overflow-hidden relative">
                 {/* This represents a map embed */}
                 <img 
                    src="https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1774&q=80" 
                    alt="Map of Addis Ababa" 
                    className="w-full h-full object-cover grayscale opacity-50 hover:grayscale-0 transition-all duration-500"
                 />
                 <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                     <div className="bg-white px-4 py-2 rounded-lg shadow-xl flex items-center gap-2">
                        <div className="w-3 h-3 bg-red-500 rounded-full animate-ping"></div>
                        <span className="font-bold text-navy-900 text-sm">Addis Ababa HQ</span>
                     </div>
                 </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;