"use client";

import { useState } from "react";
import { X, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

interface CallbackModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CallbackModal({ isOpen, onClose }: CallbackModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    time: "Morning (9 AM - 12 PM)",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.phone) {
      toast.error("Please fill in your name and phone number.");
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 800));

    setIsSubmitting(false);

    toast.success("Callback request received!", {
      description: "Our team will call you shortly at your preferred time.",
    });

    // Reset and close
    setFormData({
      name: "",
      phone: "",
      time: "Morning (9 AM - 12 PM)",
      message: "",
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/60" onClick={onClose}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.95, x: 20 }}
            transition={{ ease: [0.32, 0.72, 0, 1] }}
            className="bg-[var(--card)] rounded-3xl w-full max-w-md overflow-hidden border border-[var(--border)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between bg-[var(--primary)] px-6 py-4 text-white">
              <div className="flex items-center gap-2">
                <Phone className="h-5 w-5" />
                <span className="font-semibold text-lg">Request a Callback</span>
              </div>
              <button onClick={onClose} className="text-white/80 hover:text-white">
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-medium mb-1.5 text-[var(--text)]">Your Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="form-input w-full border border-[var(--border)] rounded-xl px-4 py-3 text-sm"
                  placeholder="Priya Sharma"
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

              <div>
                <label className="block text-sm font-medium mb-1.5 text-[var(--text)]">Preferred Callback Time</label>
                <select
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  className="form-input w-full border border-[var(--border)] rounded-xl px-4 py-3 text-sm bg-[var(--card)]"
                >
                  <option>Morning (9 AM - 12 PM)</option>
                  <option>Afternoon (12 PM - 4 PM)</option>
                  <option>Evening (4 PM - 7 PM)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5 text-[var(--text)]">Any specific concern? (optional)</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={3}
                  className="form-input w-full border border-[var(--border)] rounded-2xl px-4 py-3 text-sm resize-y"
                  placeholder="e.g. Speech delay in 3 year old..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full py-3.5 rounded-2xl font-semibold text-[15px] mt-2 disabled:opacity-70 flex items-center justify-center"
              >
                {isSubmitting ? "Sending request..." : "Request Callback"}
              </button>

              <p className="text-center text-[12px] text-[var(--text-light)]">
                We usually call within 30 minutes during business hours.
              </p>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
