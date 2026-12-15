import React, { useState, useEffect } from 'react';
import { Send, CheckCircle2, MapPin, Mail, Clock } from 'lucide-react';

const SERVICE_OPTIONS = [
  'Social Media Management',
  'Graphic Design & Branding',
  'Event / Portrait Photography',
  'Videography & Reels',
  'Digital Marketing & Ads',
];

export default function Contact({ preselectedTier }) {
  const [selectedServices, setSelectedServices] = useState(['Social Media Management']);
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    email: '',
    packageType: preselectedTier || 'Growth Retainer',
    details: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedTier) {
      setFormData((prev) => ({ ...prev, packageType: preselectedTier }));
    }
  }, [preselectedTier]);

  const toggleService = (service) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service]
    );
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Connect to your Node.js/Express API or email service here
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-zinc-900/30 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Left Agency Info */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
              Start a Conversation
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-100 tracking-tight">
              Ready to elevate your brand&apos;s visual presence?
            </h2>
            <p className="text-zinc-400 text-base leading-relaxed">
              Tell us about your upcoming campaign, school event, or monthly media goals. We respond within one business day with a tailored action plan.
            </p>

            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-3.5 text-sm text-zinc-300">
                <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-emerald-400">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-semibold text-zinc-100">Location</div>
                  <div className="text-xs text-zinc-400">Lagos, Nigeria (Available for On-Site & Remote)</div>
                </div>
              </div>

              <div className="flex items-center gap-3.5 text-sm text-zinc-300">
                <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-emerald-400">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-semibold text-zinc-100">Direct Email</div>
                  <div className="text-xs text-zinc-400">hello@frameworkscreative.ng</div>
                </div>
              </div>

              <div className="flex items-center gap-3.5 text-sm text-zinc-300">
                <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-emerald-400">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-semibold text-zinc-100">Response Time</div>
                  <div className="text-xs text-zinc-400">Within 24 hours (Mon – Sat)</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-zinc-950 border border-zinc-800 p-6 sm:p-8 shadow-xl">
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-zinc-100">
                    Brief Received, {formData.name || 'Partner'}!
                  </h3>
                  <p className="text-sm text-zinc-400 max-w-md mx-auto leading-relaxed">
                    Thank you for reaching out to Frameworks Creative. We&apos;re reviewing your requirements for{' '}
                    <span className="text-emerald-400 font-medium">
                      {selectedServices.join(', ') || 'your project'}
                    </span>{' '}
                    and will follow up shortly.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 px-5 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 text-xs font-semibold border border-zinc-800"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-3">
                      1. Select Services Needed
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {SERVICE_OPTIONS.map((service) => {
                        const active = selectedServices.includes(service);
                        return (
                          <button
                            type="button"
                            key={service}
                            onClick={() => toggleService(service)}
                            className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-all ${
                              active
                                ? 'bg-emerald-500/15 border-emerald-500 text-emerald-300'
                                : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200'
                            }`}
                          >
                            {service}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Adebayo Ogunleye"
                        className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-emerald-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                        School / Organization
                      </label>
                      <input
                        type="text"
                        name="organization"
                        value={formData.organization}
                        onChange={handleChange}
                        placeholder="e.g. Greenfield Academy"
                        className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-emerald-500"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@organization.com"
                        className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-emerald-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                        Engagement Model
                      </label>
                      <select
                        name="packageType"
                        value={formData.packageType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-zinc-100 focus:outline-none focus:border-emerald-500"
                      >
                        <option value="Brand Sprint">Brand Sprint (One-Off)</option>
                        <option value="Growth Retainer">Growth Retainer (Monthly)</option>
                        <option value="Enterprise Partner">Enterprise Partner (Custom)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                      Project Brief & Timeline *
                    </label>
                    <textarea
                      name="details"
                      rows={4}
                      required
                      value={formData.details}
                      onChange={handleChange}
                      placeholder="Share your goals, upcoming event dates, or social channels you'd like to grow..."
                      className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-emerald-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-sm transition-all shadow-lg shadow-emerald-500/20"
                  >
                    Send Project Brief
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}