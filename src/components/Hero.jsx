import { ArrowRight } from "lucide-react";
import { HeroImage } from "./HeroImage";
import { SocialProof } from "./SocialProof";

export const HeroSection = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[500px] h-[500px] bg-sky-100 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[400px] h-[400px] bg-indigo-50 rounded-full blur-3xl opacity-50"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-xs font-medium text-slate-600 tracking-tight">
                Available for Same-Day Repair
              </span>
            </div>

            <h1 className="text-5xl lg:text-7xl font-medium tracking-tight text-slate-900 leading-[1.1]">
              Mastering the art of{" "}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-slate-900 to-slate-500">
                climate control.
              </span>
            </h1>

            <p className="text-lg text-slate-500 max-w-lg leading-relaxed font-light">
              Expert diagnostics, precision installation, and seamless
              maintenance. Restoring comfort to your home with artisan-level
              attention to detail.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a
                href="#contact"
                className="inline-flex justify-center items-center gap-2 bg-slate-900 text-white text-sm font-medium py-3 px-6 rounded-lg hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/10"
              >
                Schedule Technician
                <ArrowRight size={16} />
              </a>
              <a
                href="#services"
                className="inline-flex justify-center items-center gap-2 bg-white text-slate-700 border border-slate-200 text-sm font-medium py-3 px-6 rounded-lg hover:bg-slate-50 transition-all"
              >
                View Services
              </a>
            </div>

            <SocialProof />
          </div>

          <HeroImage />
        </div>
      </div>
    </section>
  );
};
