"use client";

import { useState } from "react";

export default function EnquiryForm({ keyword, area }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim()) {
      setError("Please enter your name.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    const subject = `Product Enquiry - ${area}`;

    const body = `
Name: ${form.name}
Phone: ${form.phone}
Email: ${form.email}

Requirement: ${keyword}
Location: ${area}

Enquiry submitted through Sri Maruthi Traders website.
    `;

    const mailto = `mailto:srimaruthi.trd@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
  };

  const inputClass =
    "mt-2 h-12 w-full border border-gray-300 bg-white px-4 text-sm text-[#1B1C1E] outline-none transition placeholder:text-gray-400 focus:border-[#8B1E2D] focus:ring-2 focus:ring-[#8B1E2D]/10";

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-5">

      {/* Name */}
      <div>
        <label
          htmlFor="enquiry-name"
          className="text-sm font-bold text-[#1B1C1E]"
        >
          Name <span className="text-[#8B1E2D]">*</span>
        </label>

        <input
          id="enquiry-name"
          type="text"
          name="name"
          placeholder="Enter your full name"
          value={form.name}
          onChange={handleChange}
          autoComplete="name"
          required
          className={inputClass}
        />
      </div>

      {/* Phone */}
      <div>
        <label
          htmlFor="enquiry-phone"
          className="text-sm font-bold text-[#1B1C1E]"
        >
          Phone Number <span className="text-[#8B1E2D]">*</span>
        </label>

        <div className="mt-2 flex h-12 overflow-hidden border border-gray-300 bg-white transition focus-within:border-[#8B1E2D] focus-within:ring-2 focus-within:ring-[#8B1E2D]/10">

          <span className="flex items-center border-r border-gray-200 bg-gray-50 px-4 text-sm font-semibold text-gray-600">
            +91
          </span>

          <input
            id="enquiry-phone"
            type="tel"
            name="phone"
            placeholder="Enter 10-digit mobile number"
            value={form.phone}
            onChange={(e) =>
              setForm((prev) => ({
                ...prev,
                phone: e.target.value.replace(/\D/g, "").slice(0, 10),
              }))
            }
            autoComplete="tel-national"
            inputMode="numeric"
            maxLength={10}
            required
            className="w-full px-4 text-sm text-[#1B1C1E] outline-none placeholder:text-gray-400"
          />

        </div>
      </div>

      {/* Email */}
      <div>
        <label
          htmlFor="enquiry-email"
          className="text-sm font-bold text-[#1B1C1E]"
        >
          Email Address <span className="text-[#8B1E2D]">*</span>
        </label>

        <input
          id="enquiry-email"
          type="email"
          name="email"
          placeholder="you@example.com"
          value={form.email}
          onChange={handleChange}
          autoComplete="email"
          required
          className={inputClass}
        />
      </div>

      {/* Error */}
      {error && (
        <p
          role="alert"
          className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {error}
        </p>
      )}

      {/* Submit */}
      <button
        type="submit"
        className="flex h-14 w-full items-center justify-center gap-3 bg-[#8B1E2D] px-6 text-sm font-bold text-white transition-all duration-300 hover:bg-[#651321] focus:outline-none focus:ring-2 focus:ring-[#8B1E2D] focus:ring-offset-2"
      >
        Send Enquiry
        <span className="text-lg">→</span>
      </button>

      <p className="text-center text-xs leading-5 text-gray-500">
        Your details will be used to prepare your product enquiry.
      </p>

    </form>
  );
}