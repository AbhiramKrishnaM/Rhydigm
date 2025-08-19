import React, { useState } from "react";

// Define type for form data
interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  message: string;
}

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });
  const [status] = useState<string>("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div
      className="bg-[#1B5036] rounded-[16px] p-[30px] shadow-xl "
      // Add background image for check lines here:
      // bg-[url('/path/to/your/check-lines.png')] bg-no-repeat bg-left-bottom
    >
      <form
        action="https://formsubmit.co/rhydigm@gmail.com"
        method="POST"
        className="flex flex-col gap-[12px]"
      >
        {/* <input type="hidden" name="_cc" value="heshamfizal@gmail.com" /> */}
        <input
          type="hidden"
          name="_subject"
          value="New Rhydigm Website Contact Submission!"
        />

        {/* First Name and Last Name */}
        <div className="grid grid-cols-2 gap-[12px]">
          <div>
            <label
              htmlFor="firstName"
              className="block text-[#F4F3F2] text-sm font-medium mb-[8px]"
            >
              First Name <span className="text-[white]">*</span>
            </label>
            <input
              type="text"
              name="firstName"
              id="firstName"
              required
              value={formData.firstName}
              onChange={handleChange}
              className="w-full p-[12px] rounded-[12px] bg-[#F8F3E8] border border-[#353835] outline-none transition text-[#F4F3F2] placeholder:text-[#C4BEB5]"
              placeholder="Enter Your Name"
            />
          </div>
          <div>
            <label
              htmlFor="lastName"
              className="block text-[#F4F3F2] text-sm font-medium mb-[8px]"
            >
              Last Name <span className="text-[white]">*</span>
            </label>
            <input
              type="text"
              name="lastName"
              id="lastName"
              required
              value={formData.lastName}
              onChange={handleChange}
              className="w-full p-[12px] rounded-[12px] bg-[#F8F3E8] border border-[#353835] outline-none transition text-[#F4F3F2] placeholder:text-[#C4BEB5]"
              placeholder="Enter Your Name"
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="block text-[#F4F3F2] text-sm font-medium mb-[8px]"
          >
            Your Email <span className="text-[white]">*</span>
          </label>
          <input
            type="email"
            name="email"
            id="email"
            required
            value={formData.email}
            onChange={handleChange}
            className="w-full p-[12px] rounded-[12px] bg-[#F8F3E8] border border-[#353835] outline-none transition text-[#F4F3F2] placeholder:text-[#C4BEB5]"
            placeholder="Enter Your Email"
          />
        </div>

        {/* Message */}
        <div>
          <label
            htmlFor="message"
            className="block text-[#F4F3F2] text-sm font-medium mb-[8px]"
          >
            Your Message <span className="text-[white]">*</span>
          </label>
          <textarea
            name="message"
            id="message"
            required
            rows={4}
            value={formData.message}
            onChange={handleChange}
            className="w-full p-[12px] rounded-[12px] bg-[#F8F3E8] border border-[#353835] outline-none transition resize-none text-[#F4F3F2] placeholder:text-[#C4BEB5]"
            placeholder="Enter Your Message"
          ></textarea>
        </div>

        {/* Submit Button & Status */}
        <div className="flex justify-start pt-2">
          <button
            type="submit"
            className=" px-[16px] py-[12px] cursor-pointer rounded-[12px] bg-[#ffff] border border-[#353835] text-black font-semibold shadow-md transition-all transform hover:scale-105 hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#FCD34D] disabled:opacity-70"
            disabled={status === "Sending..."}
          >
            Send
          </button>
        </div>

        {/* Status Message */}
        {status && status !== "Sending..." && (
          <p
            className={`text-center text-sm ${
              status.startsWith("Error") || status.startsWith("Oops")
                ? "text-red-600"
                : "text-[#F4F3F2]"
            }`}
          >
            {status}
          </p>
        )}
      </form>
    </div>
  );
};

export default ContactForm;
