import { Clock } from "lucide-react";
import { FeatureItem } from "./FeatureItem";
import { Testimonial } from "./Testimonial";
import { FileText } from "lucide-react";
import { Award } from "lucide-react";

export const WhyChooseSection = () => {
  const features = [
    {
      icon: Clock,
      title: "Punctuality Guarantee",
      description: "We respect your time. If we're late, you get a discount.",
    },
    {
      icon: FileText,
      title: "Upfront Pricing",
      description: "No hidden fees. You approve the price before work begins.",
    },
    {
      icon: Award,
      title: "12-Month Warranty",
      description: "We stand by our craftsmanship on all repairs and installs.",
    },
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-3xl font-medium tracking-tight text-slate-900">
              Transparency is our
              <br />
              core policy.
            </h2>
            <p className="text-slate-500 font-light leading-relaxed">
              We don't just fix machines; we build trust. Every invoice is
              detailed, every diagnosis is explained, and every workspace is
              left cleaner than we found it.
            </p>

            <div className="space-y-4">
              {features.map((feature, idx) => (
                <FeatureItem key={idx} {...feature} />
              ))}
            </div>
          </div>

          <Testimonial />
        </div>
      </div>
    </section>
  );
};
