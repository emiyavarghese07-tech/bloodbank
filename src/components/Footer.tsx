import React from 'react';
import { AlertCircle, Phone } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-secondary text-white py-12 mt-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center border-b border-white/10 pb-8 mb-8">
          <div>
            <h2 className="text-2xl font-bold mb-2">BloodLink Kerala</h2>
            <p className="text-white/60 text-sm">Connecting donors and banks in real-time to save lives across Kerala.</p>
          </div>
          <div className="flex flex-col items-center justify-center">
             <div className="bg-white/10 p-6 rounded-xl border border-white/20 text-center w-full max-w-xs">
                <p className="text-xs uppercase tracking-widest text-primary font-bold mb-2">Emergency Hotline</p>
                <div className="flex items-center justify-center gap-3">
                  <Phone className="w-6 h-6 text-primary" />
                  <span className="text-3xl font-black">104</span>
                </div>
                <p className="text-[10px] text-white/50 mt-2">Health Helpline Kerala</p>
             </div>
          </div>
          <div className="text-right hidden md:block text-white/60 text-sm">
            <p>Administered by Volunteers</p>
            <p>Privacy Policy • Terms of Service</p>
          </div>
        </div>
        
        <div className="bg-red-950/40 p-4 rounded-lg flex items-start gap-3 border border-red-900/50">
          <AlertCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
          <p className="text-xs text-white/70 leading-relaxed">
            <span className="font-bold text-white">Disclaimer:</span> This platform is for demonstration purposes only. Information provided is mock data. In a real emergency, please immediately contact the Kerala Health Department's 104 helpline or visit your nearest hospital. Always verify details directly with blood banks before traveling.
          </p>
        </div>
        
        <p className="text-center text-white/30 text-[10px] mt-8">
          © {new Date().getFullYear()} BloodLink Kerala. Made with care for the community.
        </p>
      </div>
    </footer>
  );
};
