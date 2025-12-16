import { Star } from "lucide-react";

export const Testimonial = () => {
  return (
    <div id="#reviews" className="relative">
      <div className="bg-white p-8 rounded-3xl shadow-xl shadow-slate-200 border border-slate-100">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-xl font-bold text-slate-400">
            "
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-900">
              Sarah Adams
            </h4>
            <p className="text-xs text-slate-500">
              Homeowner, Downtown District
            </p>
          </div>
        </div>
        <p className="text-slate-600 italic leading-relaxed text-sm">
          "The attention to detail was incredible. Not only did he fix the
          cooling issue that two other companies missed, but he also reorganized
          the wiring to make it look safer and neater. A true professional."
        </p>
        <div className="mt-6 flex gap-1 text-amber-500">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={14} fill="currentColor" />
          ))}
        </div>
      </div>
      <div className="absolute -z-10 top-10 -right-10 w-full h-full bg-slate-200/50 rounded-3xl transform rotate-3"></div>
    </div>
  );
};
