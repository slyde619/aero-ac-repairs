import { Check } from "lucide-react";

export const HeroImage = () => {
  return (
    <div className="lg:w-1/2 relative">
      <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-slate-200 border border-slate-100 bg-white">
        <img
          src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=2069&auto=format&fit=crop"
          alt="Modern AC Unit"
          className="w-full h-[500px] object-cover hover:scale-105 transition-transform duration-700"
        />

        <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-5 rounded-xl border border-slate-100 shadow-lg">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                System Efficiency
              </h3>
              <p className="text-xs text-slate-500">
                Post-service diagnostic result
              </p>
            </div>
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-emerald-100 text-emerald-600">
              <Check size={16} />
            </span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-1.5 mb-2">
            <div
              className="bg-slate-900 h-1.5 rounded-full"
              style={{ width: "98%" }}
            ></div>
          </div>
          <div className="flex justify-between text-xs font-medium text-slate-500">
            <span>Optimization</span>
            <span className="text-slate-900">98%</span>
          </div>
        </div>
      </div>
    </div>
  );
};
