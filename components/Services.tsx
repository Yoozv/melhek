import React from 'react';
import { Truck, Ship, Plane, FileText, CheckCircle2, ShieldCheck, Package } from 'lucide-react';
import { ServiceItem } from '../types';

const Services: React.FC = () => {
  const services: ServiceItem[] = [
    {
      title: "Customs Clearing Agents",
      description: "Expert navigation of ERCA regulations. We handle duty-free privileges, tax assessments, and bonded warehousing to ensure rapid cargo release in Ethiopia.",
      icon: <FileText className="h-10 w-10 text-amber-500" />
    },
    {
      title: "Air Freight Ethiopia",
      description: "Fast and reliable air cargo solutions. Leveraging the Ethiopian Airlines network for urgent shipments and high-value goods globally.",
      icon: <Plane className="h-10 w-10 text-amber-500" />
    },
    {
      title: "Shipping to Addis Ababa",
      description: "Cost-effective ocean transport options (FCL & LCL). We manage the entire Djibouti corridor connection for seamless import/export flow.",
      icon: <Ship className="h-10 w-10 text-amber-500" />
    },
    {
      title: "Land Freight",
      description: "Secure inland transportation and cross-border trucking. Our fleet ensures safe delivery from port to door across the Horn of Africa.",
      icon: <Truck className="h-10 w-10 text-amber-500" />
    },
    {
      title: "Packing & Moving",
      description: "Professional packing and moving services for residential and commercial relocation. We handle your valuables with care.",
      icon: <Package className="h-10 w-10 text-amber-500" />
    },
    {
      title: "Project Cargo",
      description: "Specialized logistics for heavy machinery, infrastructure projects, and oversized equipment requiring complex handling.",
      icon: <ShieldCheck className="h-10 w-10 text-amber-500" />
    }
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-heading font-bold text-navy-900 mb-4">Comprehensive Logistics Solutions</h2>
          <p className="text-slate-600 text-lg">
            We don't just move cargo; we engineer supply chains tailored to the unique landscape of the Horn of Africa.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-xl transition-shadow duration-300 border border-slate-100 group">
              <div className="bg-navy-50 w-20 h-20 rounded-full flex items-center justify-center mb-6 group-hover:bg-navy-900 transition-colors duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-3">{service.title}</h3>
              <p className="text-slate-600 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>

        {/* Why Choose Us Section */}
        <div className="mt-24 bg-navy-900 rounded-3xl p-8 md:p-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob"></div>
          <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-2000"></div>
          
          <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-heading font-bold text-white mb-6">Why Melhek Transit?</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="h-6 w-6 text-amber-500 shrink-0 mt-1" />
                  <div>
                    <h4 className="text-white font-bold text-lg">Speed & Reliability</h4>
                    <p className="text-slate-400">Optimized routing through the Djibouti corridor.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <ShieldCheck className="h-6 w-6 text-amber-500 shrink-0 mt-1" />
                  <div>
                    <h4 className="text-white font-bold text-lg">Customs Expertise</h4>
                    <p className="text-slate-400">Zero demurrage policy with proactive documentation.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white/5 p-8 rounded-2xl border border-white/10 backdrop-blur-sm">
              <div className="grid grid-cols-2 gap-8 text-center">
                <div>
                  <div className="text-4xl font-bold text-amber-500 mb-2">10k+</div>
                  <div className="text-slate-300 text-sm">Containers Delivered</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-amber-500 mb-2">98%</div>
                  <div className="text-slate-300 text-sm">On-Time Arrival</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-amber-500 mb-2">24/7</div>
                  <div className="text-slate-300 text-sm">Support</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-amber-500 mb-2">15+</div>
                  <div className="text-slate-300 text-sm">Global Partners</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;