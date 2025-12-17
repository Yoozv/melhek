import React, { useState } from 'react';
import { Calculator, ArrowRight, Check } from 'lucide-react';

const QuoteCalculator: React.FC = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    origin: '',
    destination: '',
    type: 'fcl',
    cargo: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
    // Simulate API call
    setTimeout(() => {
        setStep(3);
    }, 1500);
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <div className="lg:w-1/2">
            <h2 className="text-3xl font-heading font-bold text-navy-900 mb-6">
              Get an Instant Estimate
            </h2>
            <p className="text-slate-600 mb-8 text-lg">
              Planning a shipment? Use our smart calculator to get a price range instantly for standard routes, or request a detailed breakdown for complex project cargo.
            </p>
            
            <div className="bg-slate-50 p-6 rounded-lg border border-slate-200">
                <h4 className="font-bold text-navy-900 mb-2">Did you know?</h4>
                <p className="text-sm text-slate-600">
                    Choosing Multimodal Transport (Sea + Air) via Dubai can save you 40% compared to direct Air Freight while being 10 days faster than pure Sea Freight.
                </p>
            </div>
          </div>

          <div className="lg:w-1/2 w-full">
            <div className="bg-white shadow-2xl rounded-2xl p-8 border border-slate-100 relative overflow-hidden">
                
              {step === 1 && (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Origin City</label>
                        <input 
                            required
                            type="text" 
                            placeholder="e.g. Shanghai" 
                            className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                            value={formData.origin}
                            onChange={(e) => setFormData({...formData, origin: e.target.value})}
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Destination</label>
                        <input 
                            required
                            type="text" 
                            placeholder="e.g. Kality, Addis" 
                            className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                            value={formData.destination}
                            onChange={(e) => setFormData({...formData, destination: e.target.value})}
                        />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">Shipment Type</label>
                    <select 
                        className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none bg-white"
                        value={formData.type}
                        onChange={(e) => setFormData({...formData, type: e.target.value})}
                    >
                        <option value="fcl">FCL (Full Container Load)</option>
                        <option value="lcl">LCL (Less than Container)</option>
                        <option value="air">Air Freight</option>
                        <option value="roro">RoRo (Vehicles)</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">Cargo Description (Optional)</label>
                    <textarea 
                        rows={2}
                        placeholder="Describe your goods..." 
                        className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                        value={formData.cargo}
                        onChange={(e) => setFormData({...formData, cargo: e.target.value})}
                    />
                  </div>

                  <button type="submit" className="w-full bg-navy-900 text-white font-bold py-4 rounded-lg hover:bg-navy-800 transition-colors flex items-center justify-center gap-2">
                    <Calculator className="w-5 h-5" />
                    Calculate Estimate
                  </button>
                </form>
              )}

              {step === 2 && (
                <div className="flex flex-col items-center justify-center h-80 space-y-4">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500"></div>
                    <p className="text-slate-600 font-medium">Analyzing routes and current tariffs...</p>
                </div>
              )}

              {step === 3 && (
                <div className="flex flex-col items-center text-center space-y-6 animate-fadeIn">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                        <Check className="w-8 h-8 text-green-600" />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-navy-900">Estimate Ready</h3>
                        <p className="text-slate-500 text-sm mt-1">Based on current market rates</p>
                    </div>
                    
                    <div className="bg-slate-50 w-full p-4 rounded-lg border border-slate-200">
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-slate-600">Route:</span>
                            <span className="font-bold text-navy-900">{formData.origin} <ArrowRight className="inline w-3 h-3"/> {formData.destination}</span>
                        </div>
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-slate-600">Est. Time:</span>
                            <span className="font-bold text-navy-900">22 - 28 Days</span>
                        </div>
                        <div className="border-t border-slate-200 my-2 pt-2 flex justify-between items-center">
                            <span className="text-slate-600 font-bold">Est. Cost Range:</span>
                            <span className="font-bold text-amber-600 text-xl">$2,400 - $2,850</span>
                        </div>
                    </div>

                    <p className="text-xs text-slate-400">
                        *This is a preliminary estimate exclusive of local duties. An agent will contact you shortly with a formal invoice.
                    </p>

                    <button 
                        onClick={() => setStep(1)}
                        className="text-navy-900 font-semibold hover:text-amber-600 underline"
                    >
                        Start New Quote
                    </button>
                </div>
              )}

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuoteCalculator;
