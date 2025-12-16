import { ThermometerSnowflake } from "lucide-react";
import { ServiceCard } from "./ServiceCard";
import { Settings2 } from "lucide-react";
import { ShieldCheck } from "lucide-react";

export const ServicesSection = () => {
  const services = [
    {
      icon: ThermometerSnowflake,
      title: "Precision Repair",
      description:
        "Diagnostics driven by data. We identify the root cause of cooling failures and implement long-lasting fixes, not just patches.",
      features: ["Leak detection & sealing", "Compressor restoration"],
    },
    {
      icon: Settings2,
      title: "Installation & Upgrade",
      description:
        "Seamless integration of modern, energy-efficient units. We handle the load calculation and ductwork design for optimal airflow.",
      features: ["Smart thermostat setup", "Energy Star rated units"],
      featured: true,
    },
    {
      icon: ShieldCheck,
      title: "Annual Maintenance",
      description:
        "Preventative care to extend your unit's lifespan. Seasonal tune-ups that ensure peak performance and air quality.",
      features: ["Filter replacement", "Coil cleaning"],
    },
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-medium tracking-tight text-slate-900 mb-4">
            Comprehensive Solutions
          </h2>
          <p className="text-slate-500 font-light">
            Whether it's a breakdown in high summer or a preventative upgrade,
            we bring technical excellence to every job.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <ServiceCard key={idx} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};
