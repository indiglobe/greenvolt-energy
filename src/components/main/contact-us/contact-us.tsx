import { PLATFORM_EMAIL, PLATFORM_PHONE_NO } from "@/data/const";
import { cn } from "@/lib/utils/cn";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  User,
} from "lucide-react";
import { useState } from "react";
import type { SubmitEvent } from "react";

export function ContactUs() {
  return (
    <>
      <ContactHeroSection />
      <EnquiryFormSection />
    </>
  );
}

const CONTACT_DETAILS = [
  {
    icon: Phone,
    label: "Call Us",
    value: `+91${PLATFORM_PHONE_NO}`,
    description: "Speak with our team",
  },
  {
    icon: Mail,
    label: "Email Us",
    value: `${PLATFORM_EMAIL}`,
    description: "Send us your enquiry",
  },
  {
    icon: Clock,
    label: "Business Enquiries",
    value: "We're Here to Help",
    description: "Discuss your solar requirements",
  },
];

export function ContactHeroSection() {
  return (
    <section className="relative mx-auto max-w-7xl overflow-hidden px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Content */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: Heading & Description */}
          <div>
            <div className="text-primary-500 flex items-center gap-3 text-xs font-bold tracking-[0.2em] uppercase">
              <span className="bg-primary-500 h-px w-8" />
              Contact Green Volt Energy
            </div>

            <h1 className="text-foreground mt-5 text-4xl leading-tight font-black tracking-tight sm:text-5xl lg:text-6xl">
              Let's Talk About
              <span className="text-primary-500"> Solar Energy.</span>
            </h1>

            <p className="text-foreground/60 mt-6 max-w-xl text-sm leading-8 sm:text-base">
              Looking for the right solar solution for your home, business,
              industry or agricultural needs? Get in touch with Green Volt
              Energy. We're here to understand your requirements and help you
              explore the possibilities of solar power.
            </p>

            {/* Contact Highlights */}
            <div className="border-primary-500/10 mt-9 flex flex-wrap items-center gap-x-7 gap-y-4 border-t pt-6">
              <div className="flex items-center gap-3">
                <Phone className="text-primary-500 size-5" />
                <span className="text-foreground/70 text-xs font-semibold">
                  Let's Connect
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="text-primary-500 size-5" />
                <span className="text-foreground/70 text-xs font-semibold">
                  Share Your Requirements
                </span>
              </div>
            </div>
          </div>

          {/* Right: Contact Image */}
          <div className="relative">
            <div className="bg-muted relative aspect-5/4 overflow-hidden">
              <img
                src="/images/contact/contact-hero.jpg"
                alt="Solar panels generating clean renewable energy"
                fetchPriority="high"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />

              <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6 sm:bottom-8 sm:left-8">
                <span className="text-primary-300 text-xs font-bold tracking-[0.2em] uppercase">
                  Green Volt Energy
                </span>

                <h2 className="mt-2 text-2xl font-black text-white sm:text-3xl">
                  Clean Energy.
                  <span className="block">Brighter Future.</span>
                </h2>
              </div>
            </div>

            <div className="border-primary-500 absolute -right-3 -bottom-3 -z-10 h-1/2 w-1/2 border-r-2 border-b-2 sm:-right-5 sm:-bottom-5" />
          </div>
        </div>

        {/* Contact Information Cards */}
        <div className="border-primary-500/10 mt-16 grid grid-cols-1 border-t border-l sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {CONTACT_DETAILS.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.label}
                className={cn(
                  "group border-primary-500/10 bg-card relative flex items-center gap-5 border-r border-b p-6 transition-colors duration-300",
                  "hover:bg-primary-500/3 sm:p-8",
                )}
              >
                <div className="bg-primary-500/10 text-primary-500 group-hover:bg-primary-500 flex size-12 shrink-0 items-center justify-center transition-colors duration-300 group-hover:text-white">
                  <Icon className="size-6" strokeWidth={1.7} />
                </div>

                <div className="min-w-0 flex-1">
                  <span className="text-primary-500 text-[10px] font-bold tracking-[0.15em] uppercase">
                    {item.label}
                  </span>

                  <h3 className="text-foreground mt-2 truncate text-base font-bold">
                    {item.value}
                  </h3>

                  <p className="text-foreground/50 mt-1 text-xs">
                    {item.description}
                  </p>
                </div>

                <ArrowUpRight className="text-foreground/20 group-hover:text-primary-500 size-5 shrink-0 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />

                <div className="bg-primary-500 absolute bottom-0 left-0 h-0.5 w-0 transition-all duration-500 group-hover:w-full" />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const WHATSAPP_NUMBER = PLATFORM_PHONE_NO;

const SOLAR_SOLUTIONS = [
  "Residential Rooftop Solar",
  "Corporate & Industrial Rooftop Solar",
  "Solar Water Pump",
  "Solar For Rural Energy Access",
  "Not Sure - Need Guidance",
];

const INITIAL_FORM = {
  name: "",
  phone: "",
  email: "",
  location: "",
  propertyType: "",
  monthlyBill: "",
  solution: "",
  message: "",
};

export function EnquiryFormSection() {
  const [formData, setFormData] = useState(INITIAL_FORM);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (e: SubmitEvent) => {
    e.preventDefault();

    const whatsappMessage = `
*NEW SOLAR ENQUIRY*
━━━━━━━━━━━━━━━━━━━━

Hello Green Volt Energy,

I would like to enquire about your solar energy solutions.

*CUSTOMER DETAILS*

Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email || "Not provided"}

*PROJECT DETAILS*

Location: ${formData.location}
Property Type: ${formData.propertyType || "Not specified"}
Average Monthly Electricity Bill: ${formData.monthlyBill || "Not specified"}

*REQUIRED SOLAR SOLUTION*

${formData.solution}

*ADDITIONAL REQUIREMENTS*

${formData.message || "No additional message provided."}

━━━━━━━━━━━━━━━━━━━━
Sent through the Green Volt Energy website.
`.trim();

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      whatsappMessage,
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const inputStyles =
    "w-full border border-primary-500/15 bg-background px-4 py-3.5 text-sm text-foreground outline-none transition-all duration-300 placeholder:text-foreground/35 focus:border-primary-500 focus:ring-1 focus:ring-primary-500/20";

  const labelStyles =
    "mb-2.5 block text-xs font-bold tracking-wide text-foreground";

  return (
    <section className="relative mx-auto max-w-7xl overflow-hidden px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="text-primary-500 flex items-center gap-3 text-xs font-bold tracking-[0.2em] uppercase">
              <span className="bg-primary-500 h-px w-8" />
              Solar Enquiry Form
            </div>

            <h2 className="text-foreground mt-5 text-3xl leading-tight font-black tracking-tight sm:text-4xl lg:text-5xl">
              Let's Find The Right
              <span className="text-primary-500"> Solar Solution.</span>
            </h2>
          </div>

          <div className="max-w-md">
            <p className="text-foreground/60 text-sm leading-7 sm:text-base">
              Tell us about your energy requirements. Share a few details
              through the enquiry form and our WhatsApp enquiry process will
              help you connect directly with Green Volt Energy.
            </p>
          </div>
        </div>

        {/* Form Layout */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-12">
          {/* Left: Enquiry Information */}
          <div className="lg:col-span-1">
            <div className="border-primary-500/10 bg-card border p-6 sm:p-8">
              <div className="bg-primary-500/10 text-primary-500 mb-8 flex size-12 items-center justify-center">
                <MessageCircle className="size-6" />
              </div>

              <h3 className="text-foreground text-2xl font-black tracking-tight">
                Start Your Solar Journey.
              </h3>

              <p className="text-foreground/60 mt-4 text-sm leading-7">
                Whether you need rooftop solar for your home, a commercial solar
                solution, a water pump or rural energy access, share your
                requirements with us.
              </p>

              {/* Enquiry Benefits */}
              <div className="border-primary-500/10 mt-8 space-y-5 border-t pt-7">
                {[
                  "Share your solar energy requirements",
                  "Choose your preferred solar solution",
                  "Connect directly through WhatsApp",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="text-primary-500 mt-0.5 size-4 shrink-0" />

                    <span className="text-foreground/70 text-sm leading-6">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              {/* Contact Details */}
              <div className="border-primary-500/10 mt-8 border-t pt-7">
                <span className="text-primary-500 text-xs font-bold tracking-[0.15em] uppercase">
                  Need Direct Assistance?
                </span>

                <div className="mt-5 space-y-5">
                  <div className="flex items-center gap-3">
                    <div className="bg-primary-500/10 text-primary-500 flex size-10 shrink-0 items-center justify-center">
                      <Phone className="size-4" />
                    </div>

                    <div>
                      <p className="text-foreground/45 text-[10px] font-bold tracking-wider uppercase">
                        Call Us
                      </p>

                      <p className="text-foreground mt-1 text-sm font-semibold">
                        +91 {PLATFORM_PHONE_NO}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="bg-primary-500/10 text-primary-500 flex size-10 shrink-0 items-center justify-center">
                      <Mail className="size-4" />
                    </div>

                    <div className="min-w-0">
                      <p className="text-foreground/45 text-[10px] font-bold tracking-wider uppercase">
                        Email Us
                      </p>

                      <p className="text-foreground mt-1 truncate text-sm font-semibold">
                        {PLATFORM_EMAIL}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp Notice */}
            <div className="border-primary-500 bg-primary-500/4 mt-5 flex items-start gap-4 border-l-2 p-5">
              <MessageCircle className="text-primary-500 mt-0.5 size-5 shrink-0" />

              <div>
                <h4 className="text-foreground text-sm font-bold">
                  Direct WhatsApp Enquiry
                </h4>

                <p className="text-foreground/60 mt-2 text-xs leading-6">
                  Your enquiry details will be prepared as a WhatsApp message.
                  You can review and send it directly to our team.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Enquiry Form */}
          <div className="border-primary-500/10 bg-card border p-6 sm:p-8 lg:col-span-2 lg:p-10">
            <div className="border-primary-500/10 mb-8 flex items-center justify-between border-b pb-6">
              <div>
                <h3 className="text-foreground text-xl font-black tracking-tight sm:text-2xl">
                  Submit Your Enquiry
                </h3>

                <p className="text-foreground/50 mt-2 text-xs">
                  Fields marked with * are required.
                </p>
              </div>

              <div className="bg-primary-500/10 text-primary-500 hidden size-12 items-center justify-center sm:flex">
                <User className="size-6" />
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-7">
              {/* Personal Information */}
              <div>
                <div className="mb-5 flex items-center gap-3">
                  <span className="bg-primary-500 h-px w-6" />

                  <h4 className="text-primary-500 text-xs font-bold tracking-[0.15em] uppercase">
                    Personal Information
                  </h4>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className={labelStyles}>
                      Full Name <span className="text-primary-500">*</span>
                    </label>

                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      maxLength={100}
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className={inputStyles}
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className={labelStyles}>
                      Phone Number <span className="text-primary-500">*</span>
                    </label>

                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      pattern="[0-9+\-\s()]{7,20}"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter your phone number"
                      className={inputStyles}
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="email" className={labelStyles}>
                      Email Address
                    </label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      maxLength={150}
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email address"
                      className={inputStyles}
                    />
                  </div>
                </div>
              </div>

              {/* Project Information */}
              <div className="border-primary-500/10 border-t pt-7">
                <div className="mb-5 flex items-center gap-3">
                  <span className="bg-primary-500 h-px w-6" />

                  <h4 className="text-primary-500 text-xs font-bold tracking-[0.15em] uppercase">
                    Project Information
                  </h4>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="location" className={labelStyles}>
                      Project Location{" "}
                      <span className="text-primary-500">*</span>
                    </label>

                    <div className="relative">
                      <MapPin className="text-primary-500 absolute top-1/2 left-4 size-4 -translate-y-1/2" />

                      <input
                        id="location"
                        name="location"
                        type="text"
                        autoComplete="address-level2"
                        required
                        maxLength={150}
                        value={formData.location}
                        onChange={handleChange}
                        placeholder="City, District or Area"
                        className={cn(inputStyles, "pl-11")}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="propertyType" className={labelStyles}>
                      Property / Application Type
                    </label>

                    <select
                      id="propertyType"
                      name="propertyType"
                      value={formData.propertyType}
                      onChange={handleChange}
                      className={cn(
                        inputStyles,
                        "appearance-none",
                        !formData.propertyType && "text-foreground/40",
                      )}
                    >
                      <option value="">Select property type</option>
                      <option value="Residential">Residential</option>
                      <option value="Commercial">Commercial</option>
                      <option value="Industrial">Industrial</option>
                      <option value="Agricultural">Agricultural</option>
                      <option value="Rural / Community">
                        Rural / Community
                      </option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="monthlyBill" className={labelStyles}>
                      Average Monthly Electricity Bill
                    </label>

                    <select
                      id="monthlyBill"
                      name="monthlyBill"
                      value={formData.monthlyBill}
                      onChange={handleChange}
                      className={cn(
                        inputStyles,
                        "appearance-none",
                        !formData.monthlyBill && "text-foreground/40",
                      )}
                    >
                      <option value="">Select monthly bill range</option>
                      <option value="Below ₹2,000">Below ₹2,000</option>
                      <option value="₹2,000 – ₹5,000">₹2,000 – ₹5,000</option>
                      <option value="₹5,000 – ₹10,000">₹5,000 – ₹10,000</option>
                      <option value="₹10,000 – ₹25,000">
                        ₹10,000 – ₹25,000
                      </option>
                      <option value="₹25,000 – ₹50,000">
                        ₹25,000 – ₹50,000
                      </option>
                      <option value="Above ₹50,000">Above ₹50,000</option>
                      <option value="Not Applicable">Not Applicable</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="solution" className={labelStyles}>
                      Required Solar Solution{" "}
                      <span className="text-primary-500">*</span>
                    </label>

                    <select
                      id="solution"
                      name="solution"
                      required
                      value={formData.solution}
                      onChange={handleChange}
                      className={cn(
                        inputStyles,
                        "appearance-none",
                        !formData.solution && "text-foreground/40",
                      )}
                    >
                      <option value="">Choose a solar solution</option>

                      {SOLAR_SOLUTIONS.map((solution) => (
                        <option key={solution} value={solution}>
                          {solution}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Additional Requirements */}
              <div className="border-primary-500/10 border-t pt-7">
                <div className="mb-5 flex items-center gap-3">
                  <span className="bg-primary-500 h-px w-6" />

                  <h4 className="text-primary-500 text-xs font-bold tracking-[0.15em] uppercase">
                    Additional Requirements
                  </h4>
                </div>

                <div>
                  <label htmlFor="message" className={labelStyles}>
                    Tell Us More About Your Requirements
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    maxLength={1500}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe your solar energy requirements, expected capacity or any other details..."
                    className={cn(inputStyles, "resize-y")}
                  />

                  <p className="text-foreground/40 mt-2 text-right text-[10px]">
                    {formData.message.length}/1500 characters
                  </p>
                </div>
              </div>

              {/* Submit */}
              <div className="border-primary-500/10 border-t pt-7">
                <button
                  type="submit"
                  disabled={WHATSAPP_NUMBER.includes("X")}
                  className={cn(
                    "group bg-primary-500 text-primary-foreground inline-flex w-full items-center justify-center gap-3 px-7 py-4 text-xs font-black tracking-[0.15em] uppercase transition-all duration-300",
                    "hover:-translate-y-0.5 hover:shadow-lg",
                    "disabled:cursor-not-allowed disabled:opacity-50",
                  )}
                >
                  <MessageCircle className="size-5" />
                  Send Enquiry Via WhatsApp
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </button>

                <p className="text-foreground/45 mt-4 text-center text-[11px] leading-6">
                  By submitting, WhatsApp will open with your enquiry details
                  ready to send. Your message is sent only after you confirm it
                  in WhatsApp.
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
