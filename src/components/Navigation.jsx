import { Phone } from "lucide-react";
import { Wind } from "lucide-react";

export const Navigation = () => {
  return (
    <nav className="fixed w-full z-50 bg-white/85 backdrop-blur-xl border-b border-slate-200/60">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <Wind className="text-slate-900" size={20} />
            <span className="text-lg font-semibold tracking-tighter text-slate-900 uppercase">
              Aero
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-500">
            <a
              href="#services"
              className="hover:text-slate-900 transition-colors"
            >
              Services
            </a>
            <a
              href="#process"
              className="hover:text-slate-900 transition-colors"
            >
              Process
            </a>
            <a
              href="#gallery"
              className="hover:text-slate-900 transition-colors"
            >
              Work
            </a>
            <a
              href="#reviews"
              className="hover:text-slate-900 transition-colors"
            >
              Reviews
            </a>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="tel:+1234567890"
              className="hidden md:flex items-center gap-2 text-xs font-medium text-slate-500 hover:text-slate-900"
            >
              <Phone size={14} />
              Emergency Support
            </a>
            <a
              href="#contact"
              className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium py-2.5 px-5 rounded-full transition-all shadow-sm hover:shadow-md active:scale-95"
            >
              Book Service
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};
