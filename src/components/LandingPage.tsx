// components/LandingPage.tsx
'use client';

import Link from 'next/link';
import { FileText, FileCheck, Calendar, IndianRupee, Sparkles, Form } from 'lucide-react';

const LandingPage = () => {
  const templates = [
    {
      icon: FileText,
      title: "TD Bill",
      desc: "Term Deposite Commission",
      color: "from-blue-500 to-cyan-500",
      bgGlow: "bg-blue-500/10",
      iconBg: "bg-blue-500/20"
    },
    {
      icon: FileCheck,
      title: "Substitute Bill",
      desc: "Replacement claims",
      color: "from-purple-500 to-pink-500",
      bgGlow: "bg-purple-500/10",
      iconBg: "bg-purple-500/20"
    },
    {
      icon: Calendar,
      title: "Paid Leave Bill",
      desc: "Leave encashment",
      color: "from-emerald-500 to-teal-500",
      bgGlow: "bg-emerald-500/10",
      iconBg: "bg-emerald-500/20"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 flex flex-col">
      {/* Animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-indigo-600/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-600/20 rounded-full blur-3xl" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex-1 flex flex-col">
        {/* Header */}
        <header className="container mx-auto px-4 py-5">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg shadow-lg shadow-orange-500/25">
                <Form className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
                Forms Generator
              </span>
            </div>
            
            <div className="flex gap-2">
              <Link
                href="/login"
                className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white bg-gray-800/50 hover:bg-gray-800 rounded-lg transition-all border border-gray-700"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 rounded-lg transition-all shadow-lg shadow-indigo-500/25"
              >
                Register
              </Link>
            </div>
          </div>
        </header>

        {/* Hero + Templates Section */}
        <div className="flex-1 flex items-center">
          <div className="container mx-auto px-4 py-8">
            <div className="max-w-4xl mx-auto">
              {/* Hero Text */}
              <div className="text-center mb-10">
                <div className=" inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-500/10 rounded-full border border-indigo-500/20 mb-4">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                  <span className="text-xs text-indigo-300">This is Just a simulation all features are not available now.</span>
                </div>
                
                <h1 className="text-3xl md:text-5xl font-bold text-white mb-3">
                  Generate Postal
                  <span className="block bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                    Forms Instantly
                  </span>
                </h1>
                
                <p className="text-gray-400 text-sm md:text-base max-w-xl mx-auto">
                  Professional templates for TD bills, substitute bills, and paid leave bills. 
                  Fast, compliant, and easy to use.
                </p>
              </div>

              {/* Compact Template Cards */}
              <div className="grid grid-cols-3 gap-3 md:gap-4">
                {templates.map((template, index) => {
                  const Icon = template.icon;
                  return (
                    <div
                      key={index}
                      className="group relative bg-gradient-to-br from-gray-900 to-gray-950 rounded-xl p-4 border border-gray-800 hover:border-gray-700 transition-all"
                    >
                      <div className={`absolute inset-0 ${template.bgGlow} rounded-xl blur-md opacity-0 group-hover:opacity-100 transition-opacity`} />
                      
                      <div className="relative z-10">
                        <div className={`inline-flex p-2 rounded-lg bg-gradient-to-r ${template.color} mb-3`}>
                          <Icon className="w-4 h-4 text-white" />
                        </div>
                        
                        <h3 className="text-sm font-semibold text-white mb-0.5">
                          {template.title}
                        </h3>
                        
                        <p className="text-gray-500 text-xs mb-3">
                          {template.desc}
                        </p>


                        
                        {/* <button className="text-indigo-400 hover:text-indigo-300 text-xs font-medium flex items-center gap-1 transition-colors">
                          Generate
                          <span className="group-hover:translate-x-0.5 transition-transform">→</span>
                        </button> */}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* CTA Button */}
              <div className="text-center mt-10">
                <Link
                  href="/register"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-lg font-medium transition-all transform hover:scale-105 shadow-xl shadow-indigo-500/25"
                >
                  Get Started Free
                  <span className="text-lg">→</span>
                </Link>
                <p className="text-gray-500 text-xs mt-3">
                  No credit card required • Free templates
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-md bg-white/[0.03] border border-amber-500/15 rounded-xl p-4 backdrop-blur-md animate-bounce">
            <h4 className="text-[16px] font-semibold text-amber-300 mb-2">
              Disclaimer
            </h4>

            <ul className="text-xs text-amber-100/50 space-y-1.5 text-left">
              <li>• There is no real database</li>
              <li>• All data is saved in your browser storage</li>
              <li>• Your account exists only on this device</li>
            </ul>
          </div>

        {/* Footer */}
        <footer className="container mx-auto px-4 py-4">
          <div className="text-center text-gray-600 text-xs">
            <p>© 2026 Forms and Bills generation partner.</p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default LandingPage;