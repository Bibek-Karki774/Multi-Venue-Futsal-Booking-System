import { useState } from "react";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import InputField from "../../components/ui/InputField";
import { contactSchema } from "../../validation/contact";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const result = contactSchema.safeParse(formData);
    if (!result.success) {
      const newErrors = {};
      result.error.issues.forEach((issue) => {
        newErrors[issue.path[0]] = issue.message;
      });
      setErrors(newErrors);
      return;
    }
    setErrors({});
  };

  return (
    <section className="py-16">
      <div className="mx-auto max-w-container px-5 md:px-8">
        <div className="mb-6">
          <div className="mb-2 text-base font-semibold text-green">
            Talk to a human
          </div>
          <h1 className="font-display text-5xl font-extrabold leading-none text-white md:text-6xl">
            Contact<span className="text-green">.</span>
          </h1>
          <p className="mt-3 max-w-xl text-[#C9C4B8]">
            Booking trouble or a venue to list? Write to us.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-5">
          <div className="rounded-3xl border border-white/[0.08] bg-[#1B1A17] px-6 py-2.5 lg:col-span-2">
            <div className="flex items-start gap-4 border-b border-white/10 py-4">
              <span className="flex h-[42px] w-[42px] flex-none items-center justify-center rounded-full bg-[#26241F] text-green">
                <Phone size={18} />
              </span>
              <div>
                <div className="text-[12px] font-bold text-[#A1A1A6]">Phone</div>
                <div className="mt-0.5 text-[17px] font-extrabold text-white">
                  +977 01-555 0134
                </div>
              </div>
            </div>
            <div className="flex items-start gap-4 border-b border-white/10 py-4">
              <span className="flex h-[42px] w-[42px] flex-none items-center justify-center rounded-full bg-[#26241F] text-green">
                <Mail size={18} />
              </span>
              <div>
                <div className="text-[12px] font-bold text-[#A1A1A6]">Email</div>
                <div className="mt-0.5 text-[17px] font-extrabold text-white">
                  hello@maidan.com.np
                </div>
              </div>
            </div>
            <div className="flex items-start gap-4 border-b border-white/10 py-4">
              <span className="flex h-[42px] w-[42px] flex-none items-center justify-center rounded-full bg-[#26241F] text-green">
                <MapPin size={18} />
              </span>
              <div>
                <div className="text-[12px] font-bold text-[#A1A1A6]">Visit</div>
                <div className="mt-0.5 text-[17px] font-extrabold text-white">
                  Pulchowk, Lalitpur
                </div>
                <div className="mt-0.5 text-[13px] text-[#A1A1A6]">
                  Bagmati, Nepal
                </div>
              </div>
            </div>
            <div className="flex items-start gap-4 py-4">
              <span className="flex h-[42px] w-[42px] flex-none items-center justify-center rounded-full bg-[#26241F] text-green">
                <Clock size={18} />
              </span>
              <div>
                <div className="text-[12px] font-bold text-[#A1A1A6]">Hours</div>
                <div className="mt-0.5 text-[17px] font-extrabold text-white">
                  Sun to Fri, 6 AM to 10 PM
                </div>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-white/[0.08] bg-[#1B1A17] p-6 sm:p-8 lg:col-span-3"
          >
            <InputField
              label="Your name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Bibek Sharma"
              error={errors.name}
            />
            <InputField
              label="Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              error={errors.email}
            />
            <InputField
              label="Phone (optional)"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="e.g. 98XXXXXXXX"
            />
            <div className="mb-4">
              <label className="mb-1.5 block text-sm font-bold text-white">
                Message
              </label>
              <textarea
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message, e.g. I want to list my venue in Pokhara"
                className="w-full rounded-xl border border-white/30 bg-dark px-4 py-3 text-[15px] text-white outline-none placeholder:text-[#A1A1A6] focus:border-green"
              />
              {errors.message && (
                <div className="mt-1.5 text-[13px] font-bold text-[#FF8A8A]">
                  {errors.message}
                </div>
              )}
            </div>

            <button
              type="submit"
              className="rounded-full bg-green px-6 py-3 font-semibold text-dark transition-colors hover:bg-[#CDFFAD]"
            >
              Send message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;