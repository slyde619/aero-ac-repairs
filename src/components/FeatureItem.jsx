export const FeatureItem = ({ icon: Icon, title, description }) => {
  return (
    <div className="flex items-start gap-4">
      <div className="mt-1 shrink-0 w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-900">
        <Icon size={16} />
      </div>
      <div>
        <h4 className="text-sm font-semibold text-slate-900">{title}</h4>
        <p className="text-xs text-slate-500 mt-1">{description}</p>
      </div>
    </div>
  );
};
