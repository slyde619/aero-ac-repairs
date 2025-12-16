import { Phone } from "lucide-react";
import { Instagram } from "lucide-react";
import { Linkedin } from "lucide-react";
import { Facebook } from "lucide-react";
import { Mail } from "lucide-react";
import { MapPin } from "lucide-react";
import { Wind } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Wind className="text-slate-900" size={20} />
              <span className="text-lg font-semibold tracking-tighter text-slate-900 uppercase">
                Aero
              </span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed max-w-xs font-light">
              Elevating home comfort through superior air conditioning services.
              Licensed, insured, and dedicated to perfection.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-900 mb-4">
              Contact
            </h4>
            <ul className="space-y-3 text-sm text-slate-500 font-light">
              <li className="flex items-center gap-2">
                <MapPin size={14} />
                123 Cooling Blvd, Metro City
              </li>
              <li className="flex items-center gap-2">
                <Phone size={14} />
                (555) 123-4567
              </li>
              <li className="flex items-center gap-2">
                <Mail size={14} />
                service@aero-ac.com
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-900 mb-4">Hours</h4>
            <ul className="space-y-3 text-sm text-slate-500 font-light">
              <li className="flex justify-between">
                <span>Mon - Fri</span>
                <span className="text-slate-900 font-medium">8am - 6pm</span>
              </li>
              <li className="flex justify-between">
                <span>Saturday</span>
                <span className="text-slate-900 font-medium">9am - 4pm</span>
              </li>
              <li className="flex justify-between text-rose-500">
                <span>Emergency</span>
                <span className="font-medium">24/7</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} Aero Climate Control. All rights
            reserved.
          </p>
          <div className="flex gap-4">
            <a
              href="#"
              className="text-slate-400 hover:text-slate-900 transition-colors"
            >
              <Instagram size={18} />
            </a>
            <a
              href="#"
              className="text-slate-400 hover:text-slate-900 transition-colors"
            >
              <Facebook size={18} />
            </a>
            <a
              href="#"
              className="text-slate-400 hover:text-slate-900 transition-colors"
            >
              <Linkedin size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
