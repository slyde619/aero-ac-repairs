import { Star } from "lucide-react";

// Social Proof Component
export const SocialProof = () => {
  return (
    <div className="flex items-center gap-6 pt-6 border-t border-slate-100">
      <div className="flex -space-x-3">
        <img
          className="w-8 h-8 rounded-full border-2 border-white"
          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=64&h=64"
          alt="Client"
        />
        <img
          className="w-8 h-8 rounded-full border-2 border-white"
          src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=64&h=64"
          alt="Client"
        />
        <img
          className="w-8 h-8 rounded-full border-2 border-white"
          src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=64&h=64"
          alt="Client"
        />
      </div>
      <div className="text-xs text-slate-500">
        <span className="font-semibold text-slate-900 block">
          500+ Homes Cooled
        </span>
        <span className="flex items-center gap-1 text-amber-500">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={12} fill="currentColor" />
          ))}
          <span className="text-slate-400 ml-1">5.0 Rating</span>
        </span>
      </div>
    </div>
  );
};
