"use client";

import { useState } from "react";
import { MapPin, Phone, Mail } from "lucide-react";
import { toast } from "sonner";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    childAge: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    setTimeout(() => {
      setSubmitting(false);
      toast.success("Thank you! We'll contact you within a few hours.");
      setForm({ name: "", email: "", phone: "", childAge: "", message: "" });
    }, 700);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 md:py-14">
      <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
        {/* Form */}
        <div>
          <div className="text-[var(--primary)] text-xs tracking-[2px] font-medium">CONTACT US</div>
          <h1 className="section-title tracking-tight mt-1 mb-6">Let’s talk about your child.</h1>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <input name="name" value={form.name} onChange={handleChange} required placeholder="Your Name" className="form-input border border-[var(--border)] rounded-xl px-4 py-3" />
              <input name="phone" value={form.phone} onChange={handleChange} required placeholder="Phone Number" className="form-input border border-[var(--border)] rounded-xl px-4 py-3" />
            </div>
            <input name="email" value={form.email} onChange={handleChange} required type="email" placeholder="Email Address" className="form-input border border-[var(--border)] rounded-xl px-4 py-3 w-full" />
            <input name="childAge" value={form.childAge} onChange={handleChange} placeholder="Child’s Age (e.g. 4 years)" className="form-input border border-[var(--border)] rounded-xl px-4 py-3 w-full" />
            <textarea name="message" value={form.message} onChange={handleChange} rows={5} placeholder="Tell us briefly about your concerns..." className="form-input border border-[var(--border)] rounded-2xl px-4 py-3 w-full" />

            <button type="submit" disabled={submitting} className="btn-primary w-full py-3.5 rounded-2xl font-semibold disabled:opacity-70">
              {submitting ? "Sending..." : "Send Message & Book Appointment"}
            </button>
            <p className="text-xs text-center text-[var(--text-light)]">We usually reply within 4 hours during business hours.</p>
          </form>
        </div>

        {/* Info */}
        <div className="space-y-8 pt-2">
          <div>
            <div className="font-semibold text-lg mb-3">Visit Us</div>
            <div className="flex items-start gap-3 text-[var(--text)]">
              <MapPin className="mt-1 flex-shrink-0" />
              A-1127, Sector A, Bapu Nagar<br />Bhilwara, Rajasthan 311001
            </div>
          </div>

          <div>
            <div className="font-semibold text-lg mb-3">Call Us</div>
            <div className="space-x-2 text-[var(--text)]">
              <a href="tel:+919636173005" className="hover:underline">+91 96361 73005</a>
              <span className="text-[var(--text-light)]">•</span>
              <a href="tel:+919588093005" className="hover:underline">+91 95880 93005</a>
            </div>
          </div>

          <div>
            <div className="font-semibold text-lg mb-3">Email</div>
            <a href="mailto:brightsteps3005@gmail.com" className="text-[var(--primary)] hover:underline">brightsteps3005@gmail.com</a>
          </div>

          <div className="rounded-3xl overflow-hidden border border-[var(--border)] h-[280px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3620.3!2d74.63!3d25.35!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3967e6b5f5f3b0f5%3A0x5b5f3f3e3b3b3b3b!2sBhilwara%2C%20Rajasthan!5e0!3m2!1sen!2sin!4v1690000000000"
              width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
              title="Bright Steps location in Bhilwara"
            />
          </div>
          <div className="text-xs text-[var(--text-light)]">Conveniently located in Bapu Nagar. Ample parking available. Wheelchair accessible.</div>

          <div className="text-sm text-[var(--text-light)]">
            Hours: Monday to Saturday • 8:30 AM – 6:30 PM<br />
            Teletherapy available daily.
          </div>
        </div>
      </div>
    </div>
  );
}
