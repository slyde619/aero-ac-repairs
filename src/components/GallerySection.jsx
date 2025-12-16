import { ArrowUpRight } from "lucide-react";
import { GalleryImage } from "./GalleryImage";

export const GallerySection = () => {
  return (
    <section id="gallery" className="py-24 border-t border-slate-200/60">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-xl">
            <h2 className="text-3xl font-medium tracking-tight text-slate-900 mb-4">
              Recent Deliverables
            </h2>
            <p className="text-slate-500 font-light">
              A visual testament to neat wiring, clean installations, and
              respectful service.
            </p>
          </div>
          <a
            href="#contact"
            className="text-sm font-medium text-slate-900 border-b border-slate-300 hover:border-slate-900 transition-colors pb-0.5 inline-flex items-center gap-1"
          >
            Request Portfolio
            <ArrowUpRight size={14} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-4 h-[600px] md:h-[500px]">
          <GalleryImage
            src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=2070&auto=format&fit=crop"
            alt="Commercial Install"
            className="md:col-span-2 md:row-span-2"
            overlay={{ category: "Commercial", title: "HVAC System Overhaul" }}
          />
          <GalleryImage
            src="https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2069&auto=format&fit=crop"
            alt="Clean Vents"
            className="md:col-span-1 md:row-span-1"
          />
          <GalleryImage
            src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/917d6f93-fb36-439a-8c48-884b67b35381_1600w.jpg"
            alt="Tools"
            className="md:col-span-1 md:row-span-1"
          />
          <GalleryImage
            src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/4734259a-bad7-422f-981e-ce01e79184f2_1600w.jpg"
            alt="Smart Home"
            className="md:col-span-2 md:row-span-1"
            overlay={{
              category: "Residential",
              title: "Smart Thermostat Integration",
            }}
          />
        </div>
      </div>
    </section>
  );
};
