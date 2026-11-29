'use client';

import { useState } from 'react';
import { ChevronDown, Calendar, Wallet, Scale, AlertTriangle } from 'lucide-react';

const policies = [
  {
    title: 'School Fees & Mode of Payment',
    icon: Wallet,
    content: (
      <div className="space-y-3 text-sm text-gray-300">
        <p>
          Mountain Top Secondary School is viewed primarily as a ministry and not necessarily a profit-making venture. Therefore, the management keeps the fees at a highly subsidized and affordable level.
        </p>
        <div className="p-3.5 rounded-xl bg-amber-500/15 border border-amber-400/40 text-amber-200 font-bold text-xs uppercase tracking-wide flex items-center gap-2.5">
          <AlertTriangle size={18} className="text-amber-400 shrink-0" />
          <span>Please Note: No cash payments are allowed. Only official bank transactions are recognized.</span>
        </div>
        <ul className="list-disc pl-5 space-y-1">
          <li>All fees are payable during the holiday or by the first week of the new term.</li>
          <li>Fees are paid to the school's bank accounts with tellers only.</li>
          <li>Details of school fees are set out in a separate sheet accompanying the letter of admission.</li>
        </ul>
      </div>
    )
  },
  {
    title: 'School Calendar',
    icon: Calendar,
    content: (
      <div className="space-y-3 text-sm text-gray-300">
        <p>The school year consists of three terms with a duration of 12-13 weeks each.</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>There is a three-week vacation at the end of the First and Second Terms.</li>
          <li>The 3rd term has an eight to nine-week long vacation period in accordance with the Lagos State Educational Policy.</li>
          <li>The School observes all public holidays.</li>
        </ul>
      </div>
    )
  },
  {
    title: 'Discipline & Dress Code',
    icon: Scale,
    content: (
      <div className="space-y-3 text-sm text-gray-300">
        <p>
          The Mountain Top Secondary School is very firm in its approach to discipline as a school of high reputation. Therefore, all our students are expected to be highly disciplined, humble, courteous, and God-fearing.
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>All school uniforms and socks are available in the school for a fee.</li>
          <li>School shoes must be laced and black in colour.</li>
        </ul>
      </div>
    )
  },
  {
    title: 'Notice of Withdrawal',
    icon: AlertTriangle,
    content: (
      <div className="space-y-3 text-sm text-gray-300">
        <ul className="list-disc pl-5 space-y-1">
          <li>Parents who wish to withdraw their wards from the school, for whatever reasons, are required to give a term's notice in writing.</li>
          <li>Appropriate notice should be given to the school authority where a child is to be absent for a considerable period of time.</li>
        </ul>
      </div>
    )
  }
];

export default function AdmissionsPolicies() {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // Default open the first one

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full bg-white/5 p-8 rounded-3xl border border-white/10 shadow-xl h-fit">
      <div className="mb-8">
        <h3 className="text-2xl font-bold text-white mb-2">School Policies</h3>
        <p className="text-gray-400 text-sm">Important guidelines for parents and prospective students.</p>
      </div>

      <div className="space-y-4">
        {policies.map((policy, index) => {
          const Icon = policy.icon;
          const isOpen = openIndex === index;

          return (
            <div 
              key={index} 
              className={`border border-white/10 rounded-xl overflow-hidden transition-all duration-300 ${isOpen ? 'bg-white/10' : 'bg-black/20 hover:bg-white/5'}`}
            >
              <button
                onClick={() => toggleAccordion(index)}
                className="w-full flex items-center justify-between p-4 text-left focus:outline-none"
              >
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg ${isOpen ? 'bg-[#D4AF37]/20 text-[#D4AF37]' : 'bg-white/5 text-gray-400'}`}>
                    <Icon size={18} />
                  </div>
                  <span className={`font-semibold ${isOpen ? 'text-white' : 'text-gray-300'}`}>
                    {policy.title}
                  </span>
                </div>
                <ChevronDown 
                  size={20} 
                  className={`text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180 text-[#D4AF37]' : ''}`} 
                />
              </button>
              
              <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="p-4 pt-0 border-t border-white/5 mt-2">
                  {policy.content}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}