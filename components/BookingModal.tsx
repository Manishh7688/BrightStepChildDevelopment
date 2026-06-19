"use client";

import { useState } from "react";
import { X, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const services = [
  "Speech Therapy",
  "Occupational Therapy",
  "ABA Therapy",
  "Sensory Issues Therapy",
  "Early Interventional Therapy",
  "Autism / ASD / ADHD Therapy",
  "Behavioural Modification Therapy",
  "Developmental Delay Therapy",
  "Physiotherapy",
  "Learning Disability Support",
  "Special Education (Pre-School)",
  "Tele-Rehab / Online Therapy",
  "Child Psychology",
  "Audiometric Test",
];

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const [formData, setFormData] = useState({
    parentName: "",
    email: "",
    phone: "",
    childName: "",
    childAge: "",
    service: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.parentName || !formData.email || !formData.phone || !formData.childAge) {
      toast.error("Please fill in all required fields.");
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 850));

    setIsSubmitting(false);
    setIsSuccess(true);

    toast.success("Consultation request received!", {
      description: "Our team will contact you within 4 hours to schedule.",
    });

    // Reset after 2.2s and close
    setTimeout(() => {
      setIsSuccess(false);
      setFormData({
        parentName: "",
        email: "",
        phone: "",
        childName: "",
        childAge: "",
        service: "",
        message: "",
      });
      onClose();
    }, 2250);
  };

  const handleClose = () => {
    if (!isSubmitting) {
      setIsSuccess(false);
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-start justify-center pt-20 md:pt-28 p-4 bg-black/60 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ ease: [0.32, 0.72, 0, 1], duration: 0.2 }}
            className="bg-[var(--card)] rounded-3xl shadow-2xl w-full max-w-[540px] my-4 max-h-[85vh] flex flex-col overflow-hidden modal border border-[var(--border)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-8 pt-7 pb-5 border-b border-[var(--border)]">
              <div>
                <h3 className="font-semibold text-2xl tracking-tight text-[var(--text)]">Book Appointment</h3>
                <p className="text-sm text-[var(--text-light)] mt-0.5">Let’s understand your child’s needs together.</p>
              </div>
              <button
                onClick={handleClose}
                className="text-[var(--text-light)] hover:text-[var(--text)] p-1"
                disabled={isSubmitting}
              >
                <X size={22} />
              </button>
            </div>

            {isSuccess ? (
              <div className="p-8 md:p-14 text-center overflow-auto flex-1 flex items-center justify-center">
                <div>
                  <div className="mx-auto w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                    <Check className="w-8 h-8 text-emerald-600" />
                  </div>
                  <h4 className="text-2xl font-semibold tracking-tight text-[var(--text)]">Thank you!</h4>
                  <p className="mt-2.5 text-[var(--text-light)]">
                    We’ve received your request. A member of our clinical team will reach out shortly to schedule your complimentary consultation.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-8 space-y-5 overflow-auto flex-1">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium mb-1.5 text-[var(--text)]">Parent / Guardian Name *</label>
                    <input
                      type="text"
                      name="parentName"
                      value={formData.parentName}
                      onChange={handleChange}
                      className="form-input w-full border border-[var(--border)] rounded-xl px-4 py-3 text-sm"
                      placeholder="Priya Sharma"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5 text-[var(--text)]">Child’s Name</label>
                    <input
                      type="text"
                      name="childName"
                      value={formData.childName}
                      onChange={handleChange}
                      className="form-input w-full border border-[var(--border)] rounded-xl px-4 py-3 text-sm"
                      placeholder="Aarav"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium mb-1.5 text-[var(--text)]">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="form-input w-full border border-[var(--border)] rounded-xl px-4 py-3 text-sm"
                      placeholder="you@example.com"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5 text-[var(--text)]">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="form-input w-full border border-[var(--border)] rounded-xl px-4 py-3 text-sm"
                      placeholder="+91 98765 43210"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium mb-1.5 text-[var(--text)]">Child’s Age *</label>
                    <input
                      type="text"
                      name="childAge"
                      value={formData.childAge}
                      onChange={handleChange}
                      className="form-input w-full border border-[var(--border)] rounded-xl px-4 py-3 text-sm"
                      placeholder="e.g. 4 years 3 months"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5 text-[var(--text)]">Interested In</label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="form-input w-full border border-[var(--border)] rounded-xl px-4 py-3 text-sm bg-white"
                    >
                      <option value="">Select service (optional)</option>
                      {services.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1.5 text-[var(--text)]">What concerns would you like to discuss?</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={3}
                    className="form-input w-full border border-[var(--border)] rounded-2xl px-4 py-3 text-sm resize-y"
                    placeholder="e.g. Limited speech, difficulty with social interaction, sensory sensitivities..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full py-3.5 rounded-2xl font-semibold text-[15px] mt-2 disabled:opacity-70 flex items-center justify-center"
                >
                  {isSubmitting ? "Submitting request..." : "Request Appointment"}
                </button>

                <p className="text-center text-[12px] text-[var(--text-light)]">
                  We respect your privacy. Your information is never shared.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
