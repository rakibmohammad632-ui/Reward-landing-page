import { useState } from 'react';
import { FAQS } from '../data';
import { HelpCircle, ChevronDown } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div id="faq-information-section" className="bg-[#050505] border border-white/10 rounded-none p-6 relative overflow-hidden backdrop-blur-md shadow-2xl">
      <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/5 rounded-none blur-2xl pointer-events-none"></div>

      <div className="flex items-center gap-2.5 mb-4">
        <HelpCircle className="text-[#F27D26] w-5 h-5 shrink-0" />
        <h3 className="text-xl font-black text-white uppercase tracking-tight">SUPPORT FAQ // PROTOCOLS</h3>
      </div>
      <p className="text-gray-400 text-xs mb-6">
        Have questions about your digital package or active claim tokens? Learn more about our secure delivery protocols below.
      </p>

      <div className="space-y-4">
        {FAQS.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={index}
              className="border border-white/10 rounded-none overflow-hidden bg-black hover:bg-neutral-900 transition-all duration-300"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full text-left p-4 flex justify-between items-center gap-3 outline-none text-white font-bold hover:text-[#F27D26] font-sans tracking-tight text-sm cursor-pointer"
              >
                <span className="uppercase text-xs tracking-wider">{faq.k}</span>
                <ChevronDown
                  className={`w-4 h-4 text-gray-500 transition-transform duration-300 ${isOpen ? 'rotate-180 text-[#F27D26]' : ''}`}
                />
              </button>
              
              <div
                className={`transition-all duration-350 overflow-hidden ${
                  isOpen ? 'max-h-72 border-t border-white/5' : 'max-h-0'
                }`}
              >
                <div className="p-4 text-xs text-gray-400 leading-relaxed font-light">
                  {faq.v}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
