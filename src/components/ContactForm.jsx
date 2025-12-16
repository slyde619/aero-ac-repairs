import { Send } from "lucide-react";
import { useState } from "react";

export const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "Repair",
    description: "",
    urgent: false,
  });

  const handleSubmit = () => {
    console.log("Form submitted:", formData);
    alert("Form submitted! We will get back to you within 2 hours.");
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  return (
    <section id="contact" className="py-24 bg-white relative">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl shadow-slate-200/50 p-8 md:p-12">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-medium text-slate-900 tracking-tight">
              Schedule a visit
            </h2>
            <p className="text-sm text-slate-500 mt-2">
              Fill out the form below and we will get back to you within 2
              hours.
            </p>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-700 uppercase tracking-wide">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-sm rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent block p-3 outline-none transition-all"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-700 uppercase tracking-wide">
                  Phone
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-sm rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent block p-3 outline-none transition-all"
                  placeholder="(555) 000-0000"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-700 uppercase tracking-wide">
                Service Type
              </label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {["Repair", "Install", "Maintenance"].map((service) => (
                  <div
                    key={service}
                    onClick={() =>
                      setFormData((prev) => ({ ...prev, service }))
                    }
                    className={`cursor-pointer rounded-lg border p-3 text-center text-sm font-medium transition-all hover:bg-slate-50 ${
                      formData.service === service
                        ? "border-slate-900 bg-slate-900 text-white"
                        : "border-slate-200 bg-white text-slate-500"
                    }`}
                  >
                    {service}
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-700 uppercase tracking-wide">
                Issue Description
              </label>
              <textarea
                rows={4}
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-sm rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent block p-3 outline-none transition-all"
                placeholder="Tell us what's happening..."
              />
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <div className="flex items-center gap-3">
                <div className="relative inline-flex items-center cursor-pointer">
                  <div
                    onClick={() =>
                      setFormData((prev) => ({ ...prev, urgent: !prev.urgent }))
                    }
                    className="w-11 h-6 bg-slate-200 rounded-full relative cursor-pointer transition-colors"
                    style={{
                      backgroundColor: formData.urgent ? "#0f172a" : "#e2e8f0",
                    }}
                  >
                    <div
                      className="absolute top-[2px] left-[2px] bg-white border border-slate-300 rounded-full h-5 w-5 transition-transform"
                      style={{
                        transform: formData.urgent
                          ? "translateX(20px)"
                          : "translateX(0)",
                      }}
                    />
                  </div>
                  <span className="ml-3 text-xs font-medium text-slate-600">
                    Urgent / Emergency
                  </span>
                </div>
              </div>
              <button
                onClick={handleSubmit}
                className="bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium py-3 px-8 rounded-lg shadow-lg shadow-slate-900/10 transition-all active:scale-95 flex items-center gap-2"
              >
                Submit Request
                <Send size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
