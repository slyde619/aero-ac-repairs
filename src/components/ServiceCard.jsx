import { Settings2 } from "lucide-react";
import { CheckCircle2 } from "lucide-react";

export const ServiceCard = ({
  icon: Icon,
  title,
  description,
  features,
  featured = false,
}) => {
  return (
    <div
      className={`group p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:border-slate-200 hover:shadow-lg hover:shadow-slate-100/50 transition-all duration-300 relative overflow-hidden`}
    >
      {featured && (
        <div className="absolute top-0 right-0 p-3 opacity-10">
          <Settings2 size={100} />
        </div>
      )}
      <div
        className={`w-12 h-12 ${
          featured
            ? "bg-slate-900 text-white shadow-lg shadow-slate-900/20 group-hover:rotate-12"
            : "bg-white text-slate-900 border border-slate-200 group-hover:scale-110"
        } rounded-xl flex items-center justify-center mb-6 transition-transform`}
      >
        <Icon size={24} />
      </div>
      <h3 className="text-lg font-medium text-slate-900 mb-2">{title}</h3>
      <p className="text-sm text-slate-500 leading-relaxed">{description}</p>
      <ul className="mt-6 space-y-2">
        {features.map((feature, idx) => (
          <li
            key={idx}
            className="flex items-center gap-2 text-xs text-slate-600"
          >
            <CheckCircle2 className="text-emerald-500" size={14} />
            {feature}
          </li>
        ))}
      </ul>
    </div>
  );
};
