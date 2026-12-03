import {
  ArrowUpRight,
  House,
  Factory,
  Waves,
  Sun,
  ArrowRight,
  CheckCircle2,
  Zap,
  Leaf,
  Lightbulb,
  Handshake,
  BadgeCheck,
  ShieldCheck,
  MapPin,
  Coins,
  TrendingDown,
  Quote,
  Star,
  ChevronDown,
  ArrowLeft,
} from "lucide-react";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils/cn";
import { Image } from "@unpic/react";
import { useRef, useState } from "react";

export function Home() {
  return (
    <>
      <HeroSection />
      <SolarSolutionsSection />
      <AboutPreviewSection />
      <ProductsServicesSection />
      <WhyChooseUsSection />
      <RecentProjectsSection />
      <BenefitsOfSolarSection />
      <TestimonialsSection />
      <FAQSection />
    </>
  );
}

const SOLAR_SOLUTIONS = [
  {
    id: "residential",
    number: "01",
    title: "Residential Rooftop Solar",
    description:
      "Power your home with clean, affordable solar energy. Reduce electricity bills with customized rooftop solar installations designed for residential properties.",
    icon: House,
    features: ["Home Solar", "Rooftop Installation"],
  },
  {
    id: "corporate-industrial",
    number: "02",
    title: "Corporate & Industrial Rooftop Solar",
    description:
      "Optimize your business energy consumption with efficient rooftop solar installations designed for corporate buildings, factories and industrial facilities.",
    icon: Factory,
    features: ["Commercial Solar", "Industrial Solar"],
  },
  {
    id: "solar-water-pump",
    number: "03",
    title: "Solar Water Pump",
    description:
      "Harness solar energy for reliable water pumping solutions. An energy-efficient alternative for agricultural irrigation and everyday water requirements.",
    icon: Waves,
    features: ["Solar-Powered Pumping", "Agricultural Use"],
  },
  {
    id: "rural-energy",
    number: "04",
    title: "Solar For Rural Energy Access",
    description:
      "Bring clean and dependable solar energy to rural communities with sustainable power solutions designed to support everyday energy needs.",
    icon: Sun,
    features: ["Rural Electrification", "Clean Energy Access"],
  },
];

export function SolarSolutionsSection() {
  return (
    <section className="relative mx-auto max-w-7xl overflow-hidden px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
      <div className="container mx-auto">
        {/* Section Header */}
        <div
          className={cn(
            `mb-12 flex flex-col gap-6 lg:mb-16 lg:flex-row lg:items-end lg:justify-between`,
          )}
        >
          <div className="max-w-2xl">
            <div className="text-primary-500 flex items-center gap-3 text-xs font-bold tracking-[0.2em] uppercase">
              <span className="bg-primary-500 h-px w-8" />
              Our Solar Solutions
            </div>

            <h2 className="mt-5 text-3xl leading-tight font-black tracking-tight sm:text-4xl lg:text-5xl">
              Solar Solutions Designed
              <span className="text-primary-500"> For Every Need.</span>
            </h2>
          </div>

          <div className="max-w-md">
            <p className="text-foreground/60 text-sm leading-7 sm:text-base">
              Discover smarter ways to power your home, business and industry
              with Green Volt Energy. We deliver customized solar solutions
              designed for energy efficiency and a sustainable future.
            </p>
          </div>
        </div>

        {/* Solutions Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SOLAR_SOLUTIONS.map((solution) => {
            const Icon = solution.icon;

            return (
              <div
                key={solution.id}
                className={cn(
                  `group border-primary-500/10 bg-card hover:border-primary-500/40 relative flex flex-col overflow-hidden border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-7`,
                )}
              >
                {/* Card Top */}
                <div className="flex items-start justify-between">
                  <div
                    className={cn(
                      `bg-primary-500/10 text-primary-500 group-hover:bg-primary-500 flex size-14 items-center justify-center transition-colors duration-300 group-hover:text-white`,
                    )}
                  >
                    <Icon className="size-7" strokeWidth={1.7} />
                  </div>

                  <span className="text-foreground/20 text-sm font-black tracking-widest">
                    {solution.number}
                  </span>
                </div>

                {/* Card Content */}
                <div className="mt-8 flex-1">
                  <h3 className="text-xl font-bold tracking-tight sm:text-2xl">
                    {solution.title}
                  </h3>

                  <p className="text-foreground/60 mt-4 text-sm leading-7">
                    {solution.description}
                  </p>
                </div>

                {/* Features */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {solution.features.map((feature) => (
                    <span
                      key={feature}
                      className="bg-muted text-muted-foreground px-3 py-1.5 text-[10px] font-semibold tracking-wide uppercase"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Card Footer */}
                <div className="border-primary-500/10 mt-7 flex items-center justify-between border-t pt-5">
                  <span className="text-primary-500 text-xs font-bold tracking-widest uppercase">
                    Explore Solution
                  </span>

                  <div className="bg-primary-500/10 text-primary-500 group-hover:bg-primary-500 flex size-9 items-center justify-center transition-all duration-300 group-hover:text-white">
                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const ABOUT_HIGHLIGHTS = [
  "Customized Solar Energy Solutions",
  "Professional Installation & Support",
  "Reliable and Efficient Solar Systems",
];

export function AboutPreviewSection() {
  return (
    <section className="relative mx-auto max-w-7xl overflow-hidden px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
      <div className="container mx-auto">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Visual Section */}
          <div className="relative">
            <div className="bg-primary-500/10 relative aspect-5/4 overflow-hidden">
              {/* Replace with your actual project/company image */}
              <Image
                layout="fullWidth"
                src={"/images/solar-panel.jpg"}
                alt="Solar panels installed on a rooftop"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />

              <div className="absolute inset-0 bg-linear-to-t from-black/90 via-transparent to-transparent" />

              <div className="absolute right-5 bottom-5 left-5 flex items-end justify-between gap-4">
                <div>
                  <p className="text-[10px] font-bold tracking-[0.2em] text-white/70 uppercase">
                    A Sustainable Tomorrow
                  </p>
                  <h3 className="mt-2 text-2xl font-black text-white sm:text-3xl">
                    Powering A Greener Future.
                  </h3>
                </div>

                <div className="text-primary-600 flex size-12 shrink-0 items-center justify-center bg-white">
                  <Sun className="size-6" />
                </div>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="pt-6 lg:pt-0">
            <div className="text-primary-500 flex items-center gap-3 text-xs font-bold tracking-[0.2em] uppercase">
              <span className="bg-primary-500 h-px w-8" />
              About Green Volt Energy
            </div>

            <h2 className="mt-5 text-3xl leading-tight font-black tracking-tight sm:text-4xl lg:text-5xl">
              Empowering A Cleaner Future Through
              <span className="text-primary-500"> Solar Energy.</span>
            </h2>

            <p className="text-foreground/60 mt-6 text-sm leading-7 sm:text-base">
              At Green Volt Energy, we believe in making clean and renewable
              energy accessible to everyone. We provide customized solar
              solutions for residential, commercial and industrial needs,
              helping customers embrace sustainable energy and reduce their
              dependence on conventional electricity.
            </p>

            {/* Highlights */}
            <div className="mt-8 space-y-4">
              {ABOUT_HIGHLIGHTS.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="text-primary-500 size-5 shrink-0" />
                  <span className="text-sm font-semibold">{item}</span>
                </div>
              ))}
            </div>

            {/* Bottom Content */}
            <div className="border-primary-500/10 mt-9 flex flex-col gap-6 border-t pt-7 sm:flex-row sm:items-center sm:justify-between">
              <Link
                to="/about-us"
                className={cn(
                  `bg-primary-500 dark:text-foreground text-background group inline-flex items-center justify-center gap-3 px-7 py-4 text-xs font-black tracking-[0.15em] uppercase transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg`,
                )}
              >
                Discover Our Story
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <div className="flex items-center gap-3">
                <div className="bg-primary-500/10 text-primary-500 flex size-10 items-center justify-center">
                  <Zap className="size-5" />
                </div>
                <div>
                  <p className="text-sm font-bold">
                    Clean. Reliable. Sustainable.
                  </p>
                  <p className="text-foreground/50 mt-1 text-xs">
                    Energy for generations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ProductsServicesSection() {
  return (
    <section className="relative mx-auto max-w-7xl overflow-hidden px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="text-primary-500 flex items-center gap-3 text-xs font-bold tracking-[0.2em] uppercase">
              <span className="bg-primary-500 h-px w-8" />
              Our Products & Services
            </div>

            <h2 className="mt-5 text-3xl leading-tight font-black tracking-tight sm:text-4xl lg:text-5xl">
              Smarter Solar Solutions
              <span className="text-primary-500"> For Every Need.</span>
            </h2>
          </div>

          <p className="text-foreground/60 max-w-md text-sm leading-7 sm:text-base">
            From homes and businesses to agricultural applications and rural
            communities, we offer solar energy solutions that make clean,
            reliable power more accessible.
          </p>
        </div>

        {/* Solutions Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {SOLAR_SOLUTIONS.map((solution) => {
            const Icon = solution.icon;

            return (
              <div
                key={solution.id}
                className={cn(
                  `group bg-card border-primary-500/10 hover:border-primary-500/40 relative flex flex-col border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-8`,
                )}
              >
                {/* Card Header */}
                <div className="flex items-start justify-between">
                  <div className="bg-primary-500/10 text-primary-500 group-hover:bg-primary-500 flex size-14 items-center justify-center transition-all duration-300 group-hover:text-white">
                    <Icon className="size-7" strokeWidth={1.7} />
                  </div>

                  <span className="text-foreground/20 text-sm font-black tracking-widest">
                    {solution.number}
                  </span>
                </div>

                {/* Content */}
                <div className="mt-8 flex-1">
                  <h3 className="text-xl font-bold tracking-tight sm:text-2xl">
                    {solution.title}
                  </h3>

                  <p className="text-foreground/60 mt-4 text-sm leading-7">
                    {solution.description}
                  </p>
                </div>

                {/* Features */}
                <div className="mt-7 flex flex-wrap gap-2">
                  {solution.features.map((feature) => (
                    <span
                      key={feature}
                      className="bg-muted text-muted-foreground px-3 py-2 text-[10px] font-bold tracking-wide uppercase"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Footer */}
                <div className="border-primary-500/10 mt-7 flex items-center justify-between border-t pt-5">
                  <span className="text-primary-500 text-xs font-bold tracking-[0.15em] uppercase">
                    Enquire Now
                  </span>

                  <Link
                    to="/contact-us"
                    className="bg-primary-500/10 text-primary-500 hover:bg-primary-500 flex size-10 items-center justify-center transition-all duration-300 hover:text-white"
                    aria-label={`Enquire about ${solution.title}`}
                  >
                    <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const WHY_CHOOSE_US = [
  {
    number: "01",
    title: "Solutions For Every Need",
    description:
      "From residential rooftops and industrial facilities to solar water pumps and rural energy access, we offer solutions for diverse energy requirements.",
    icon: Sun,
  },
  {
    number: "02",
    title: "Clean & Sustainable Energy",
    description:
      "Embrace renewable solar energy, reduce dependence on conventional electricity and contribute towards a cleaner environment.",
    icon: Leaf,
  },
  {
    number: "03",
    title: "Energy Cost Savings",
    description:
      "Make the most of available sunlight and explore opportunities to reduce your electricity expenses through solar power.",
    icon: Lightbulb,
  },
  {
    number: "04",
    title: "Customer-Focused Approach",
    description:
      "We focus on understanding your energy requirements and helping you find suitable solar solutions for your home, business or community.",
    icon: Handshake,
  },
];

export function WhyChooseUsSection() {
  return (
    <section className="relative mx-auto max-w-7xl overflow-hidden px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          {/* Left Content */}
          <div>
            <div className="text-primary-500 flex items-center gap-3 text-xs font-bold tracking-[0.2em] uppercase">
              <span className="bg-primary-500 h-px w-8" />
              Why Choose Green Volt Energy
            </div>

            <h2 className="mt-5 text-3xl leading-tight font-black tracking-tight sm:text-4xl lg:text-5xl">
              More Than Solar,
              <span className="text-primary-500"> A Brighter Way Forward.</span>
            </h2>

            <p className="text-foreground/60 mt-6 text-sm leading-7 sm:text-base">
              Choosing solar energy is an investment in a cleaner and more
              sustainable future. At Green Volt Energy, we bring together
              practical solar solutions and a customer-focused approach to help
              you make the transition to renewable energy.
            </p>

            {/* Key Highlights */}
            <div className="mt-8 space-y-4">
              {[
                "Solar solutions for diverse energy requirements",
                "Residential, commercial and rural applications",
                "A cleaner and more sustainable energy choice",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <BadgeCheck className="text-primary-500 mt-0.5 size-5 shrink-0" />
                  <span className="text-sm leading-6 font-semibold">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-9">
              <Link
                to="/about-us"
                className={cn(
                  `bg-primary-500 text-primary-foreground group inline-flex items-center justify-center gap-3 px-7 py-4 text-xs font-black tracking-[0.15em] uppercase transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg`,
                )}
              >
                Know More About Us
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Right Benefits Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {WHY_CHOOSE_US.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.number}
                  className={cn(
                    `group bg-card border-primary-500/10 hover:border-primary-500/40 relative flex flex-col border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-7`,
                    index === 1 ? "sm:translate-y-8" : "",
                  )}
                >
                  {/* Card Header */}
                  <div className="flex items-start justify-between">
                    <div className="bg-primary-500/10 text-primary-500 group-hover:bg-primary-500 flex size-12 items-center justify-center transition-all duration-300 group-hover:text-white">
                      <Icon className="size-6" strokeWidth={1.7} />
                    </div>

                    <span className="text-foreground/20 text-xs font-black tracking-widest">
                      {item.number}
                    </span>
                  </div>

                  {/* Card Content */}
                  <div className="mt-8">
                    <h3 className="text-lg font-bold tracking-tight sm:text-xl">
                      {item.title}
                    </h3>

                    <p className="text-foreground/60 mt-3 text-sm leading-7">
                      {item.description}
                    </p>
                  </div>

                  {/* Bottom Accent */}
                  <div className="bg-primary-500 mt-7 h-1 w-10 transition-all duration-300 group-hover:w-20" />
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Highlight */}
        <div className="border-primary-500/10 mt-8 flex flex-col gap-5 border-t pt-8 sm:flex-row sm:items-center sm:justify-between lg:mt-12">
          <div className="flex items-center gap-4">
            <div className="bg-primary-500/10 text-primary-500 flex size-12 shrink-0 items-center justify-center">
              <ShieldCheck className="size-6" />
            </div>

            <div>
              <h3 className="text-base font-bold">
                Take A Step Towards Solar Energy
              </h3>

              <p className="text-foreground/50 mt-1 text-sm">
                Discover a smarter way to power your future.
              </p>
            </div>
          </div>

          <Link
            to="/contact-us"
            className="text-primary-500 group inline-flex items-center gap-3 text-xs font-black tracking-[0.15em] uppercase"
          >
            Talk To Our Team
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}

const RECENT_PROJECTS = [
  {
    id: "project-01",
    number: "01",
    title: "Residential Rooftop Solar Installation",
    category: "Residential Solar",
    location: "Kolkata, West Bengal",
    capacity: "5 kW",
    image: "/images/projects/proj-01.jpg",
    description:
      "A rooftop solar installation designed to help a household generate clean electricity and reduce dependence on conventional power.",
  },
  {
    id: "project-02",
    number: "02",
    title: "Commercial Rooftop Solar Project",
    category: "Commercial Solar",
    location: "Howrah, West Bengal",
    capacity: "25 kW",
    image: "/images/projects/proj-02.jpg",
    description:
      "A commercial solar power solution designed to support business energy requirements through renewable electricity.",
  },
  {
    id: "project-03",
    number: "03",
    title: "Agricultural Solar Water Pump",
    category: "Solar Water Pump",
    location: "West Bengal, India",
    capacity: "5 HP",
    image: "/images/projects/proj-03.jpg",
    description:
      "A solar-powered water pumping solution designed to support agricultural irrigation requirements.",
  },
];

export function RecentProjectsSection() {
  return (
    <section className="relative mx-auto max-w-7xl overflow-hidden px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="text-primary-500 flex items-center gap-3 text-xs font-bold tracking-[0.2em] uppercase">
              <span className="bg-primary-500 h-px w-8" />
              Our Recent Projects
            </div>

            <h2 className="mt-5 text-3xl leading-tight font-black tracking-tight sm:text-4xl lg:text-5xl">
              Real Projects.
              <span className="text-primary-500"> Renewable Impact.</span>
            </h2>
          </div>

          <div className="max-w-md">
            <p className="text-foreground/60 text-sm leading-7 sm:text-base">
              Explore some of our solar projects and discover how Green Volt
              Energy is helping homes, businesses and communities embrace
              cleaner and more sustainable energy.
            </p>
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {RECENT_PROJECTS.map((project) => (
            <article
              key={project.id}
              className={cn(
                `group bg-card border-primary-500/10 flex flex-col overflow-hidden border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl`,
              )}
            >
              {/* Project Image */}
              <div className="bg-muted relative aspect-4/3 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent" />

                {/* Category */}
                <div className="absolute top-4 left-4">
                  <span className="bg-primary-500 px-3 py-2 text-[10px] font-bold tracking-[0.12em] text-white uppercase">
                    {project.category}
                  </span>
                </div>

                {/* Project Number */}
                <span className="absolute right-4 bottom-4 text-4xl font-black text-white/50">
                  {project.number}
                </span>
              </div>

              {/* Project Details */}
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className="text-lg leading-snug font-bold tracking-tight sm:text-xl">
                  {project.title}
                </h3>

                <p className="text-foreground/60 mt-3 text-sm leading-7">
                  {project.description}
                </p>

                {/* Project Information */}
                <div className="border-primary-500/10 mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 border-t pt-5">
                  <div className="flex items-center gap-2">
                    <MapPin className="text-primary-500 size-4" />

                    <span className="text-foreground/60 text-xs font-medium">
                      {project.location}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Zap className="text-primary-500 size-4" />

                    <span className="text-foreground/60 text-xs font-medium">
                      {project.capacity}
                    </span>
                  </div>
                </div>

                {/* Project Footer */}
                <div className="border-primary-500/10 mt-auto flex items-center justify-between border-t pt-5">
                  <span className="text-primary-500 text-xs font-bold tracking-[0.15em] uppercase">
                    Project Details
                  </span>

                  <button
                    type="button"
                    aria-label={`View ${project.title}`}
                    className="bg-primary-500/10 text-primary-500 hover:bg-primary-500 flex size-10 items-center justify-center transition-all duration-300 hover:text-white"
                  >
                    <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="border-primary-500/10 mt-12 flex flex-col gap-6 border-t pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-bold">
              Every Project Moves Us Towards A Greener Future.
            </h3>

            <p className="text-foreground/60 mt-2 text-sm">
              Explore more of our solar installations and ongoing work.
            </p>
          </div>

          <Link
            to="/our-works"
            className={cn(
              `bg-primary-500 text-primary-foreground group inline-flex shrink-0 items-center justify-center gap-3 px-7 py-4 text-xs font-black tracking-[0.15em] uppercase transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg`,
            )}
          >
            View All Projects
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}

const SOLAR_BENEFITS = [
  {
    id: "01",
    title: "Reduced Electricity Bills",
    description:
      "Generate your own electricity from sunlight and reduce your dependence on conventional grid power.",
    icon: Coins,
  },
  {
    id: "02",
    title: "Clean & Renewable Energy",
    description:
      "Harness the power of the sun, a renewable energy source that helps reduce environmental impact.",
    icon: Leaf,
  },
  {
    id: "03",
    title: "Long-Term Savings",
    description:
      "Make a smart investment in solar energy and enjoy the potential for long-term savings on electricity expenses.",
    icon: TrendingDown,
  },
  {
    id: "04",
    title: "Greater Energy Independence",
    description:
      "Generate electricity closer to where it is needed and reduce your reliance on conventional energy sources.",
    icon: Zap,
  },
  {
    id: "05",
    title: "Environmentally Friendly",
    description:
      "Choose a cleaner energy alternative that supports environmental sustainability and a greener future.",
    icon: ShieldCheck,
  },
  {
    id: "06",
    title: "Versatile Applications",
    description:
      "From residential and industrial rooftops to agricultural water pumping and rural energy access, solar offers solutions for diverse energy needs.",
    icon: Sun,
  },
];

export function BenefitsOfSolarSection() {
  return (
    <section className="relative mx-auto max-w-7xl overflow-hidden px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="text-primary-500 flex items-center gap-3 text-xs font-bold tracking-[0.2em] uppercase">
              <span className="bg-primary-500 h-px w-8" />
              Benefits Of Solar
            </div>

            <h2 className="mt-5 text-3xl leading-tight font-black tracking-tight sm:text-4xl lg:text-5xl">
              More Than Energy.
              <span className="text-primary-500"> A Smarter Future.</span>
            </h2>
          </div>

          <div className="max-w-md">
            <p className="text-foreground/60 text-sm leading-7 sm:text-base">
              Switching to solar energy is a smart step towards lower
              electricity expenses, greater energy independence and a cleaner
              environment. Discover the advantages of choosing solar power.
            </p>
          </div>
        </div>

        {/* Benefits Grid */}
        <div className="border-primary-500/10 grid grid-cols-1 border-t border-l sm:grid-cols-2 lg:grid-cols-3">
          {SOLAR_BENEFITS.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <article
                key={benefit.id}
                className={cn(
                  "group border-primary-500/10 bg-card relative flex min-h-62.5 flex-col border-r border-b p-6 transition-all duration-300 sm:p-8",
                  "hover:bg-primary-500/3",
                )}
              >
                {/* Card Header */}
                <div className="mb-8 flex items-center justify-between">
                  <div className="bg-primary-500/10 text-primary-500 group-hover:bg-primary-500 flex size-12 items-center justify-center transition-all duration-300 group-hover:text-white">
                    <Icon className="size-6" strokeWidth={1.7} />
                  </div>

                  <span className="text-foreground/20 group-hover:text-primary-500/30 text-3xl leading-none font-black tracking-tight transition-colors duration-300">
                    {benefit.id}
                  </span>
                </div>

                {/* Card Content */}
                <div className="mt-auto">
                  <h3 className="group-hover:text-primary-500 text-lg leading-snug font-bold tracking-tight transition-colors duration-300 sm:text-xl">
                    {benefit.title}
                  </h3>

                  <p className="text-foreground/60 mt-3 text-sm leading-7">
                    {benefit.description}
                  </p>
                </div>

                {/* Hover Indicator */}
                <div className="bg-primary-500 absolute bottom-0 left-0 h-0.5 w-0 transition-all duration-500 group-hover:w-full" />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const TESTIMONIALS = [
  {
    id: "01",
    name: "Customer Name",
    designation: "Residential Solar Customer",
    location: "Kolkata, West Bengal",
    rating: 5,
    message:
      "Add your customer's genuine feedback about their experience with Green Volt Energy and their residential rooftop solar solution.",
  },
  {
    id: "02",
    name: "Customer Name",
    designation: "Business Customer",
    location: "Howrah, West Bengal",
    rating: 5,
    message:
      "Add an authentic review from a business or industrial customer describing their solar energy requirements and experience.",
  },
  {
    id: "03",
    name: "Customer Name",
    designation: "Solar Water Pump Customer",
    location: "West Bengal, India",
    rating: 5,
    message:
      "Add genuine feedback from a customer who has chosen a solar water pumping solution for their agricultural or water requirements.",
  },
];

export function TestimonialsSection() {
  return (
    <section className="relative mx-auto max-w-7xl overflow-hidden px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="text-primary-500 flex items-center gap-3 text-xs font-bold tracking-[0.2em] uppercase">
              <span className="bg-primary-500 h-px w-8" />
              Customer Testimonials
            </div>

            <h2 className="mt-5 text-3xl leading-tight font-black tracking-tight sm:text-4xl lg:text-5xl">
              Trusted By Customers.
              <span className="text-primary-500"> Driven By Trust.</span>
            </h2>
          </div>

          <div className="max-w-md">
            <p className="text-foreground/60 text-sm leading-7 sm:text-base">
              Our customers' experiences reflect the value of choosing solar
              energy. Read what they have to say about their journey towards
              cleaner and smarter energy solutions.
            </p>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="border-primary-500/10 grid grid-cols-1 border-t border-l md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((testimonial) => (
            <article
              key={testimonial.id}
              className={cn(
                "group border-primary-500/10 bg-card relative flex flex-col border-r border-b p-6 transition-all duration-300 sm:p-8",
                "hover:bg-primary-500/3",
              )}
            >
              {/* Card Header */}
              <div className="mb-8 flex items-center justify-between">
                <div className="bg-primary-500/10 text-primary-500 group-hover:bg-primary-500 flex size-12 items-center justify-center transition-colors duration-300 group-hover:text-white">
                  <Quote className="size-6" strokeWidth={1.8} />
                </div>

                <span className="text-foreground/15 text-3xl leading-none font-black">
                  {testimonial.id}
                </span>
              </div>

              {/* Rating */}
              <div className="mb-5 flex items-center gap-1">
                {Array.from({ length: testimonial.rating }).map((_, index) => (
                  <Star
                    key={index}
                    className="size-4 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>

              {/* Testimonial */}
              <blockquote className="text-foreground/70 flex-1 text-sm leading-7">
                "{testimonial.message}"
              </blockquote>

              {/* Customer Information */}
              <div className="border-primary-500/10 mt-8 border-t pt-6">
                <div className="flex items-center gap-4">
                  <div className="bg-primary-500/10 text-primary-500 flex size-11 shrink-0 items-center justify-center text-sm font-black">
                    {testimonial.name.charAt(0)}
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-foreground truncate text-sm font-bold">
                      {testimonial.name}
                    </h3>

                    <p className="text-foreground/50 mt-1 text-xs">
                      {testimonial.designation}
                    </p>

                    <p className="text-primary-500 mt-1 text-xs font-medium">
                      {testimonial.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Hover Indicator */}
              <div className="bg-primary-500 absolute bottom-0 left-0 h-0.5 w-0 transition-all duration-500 group-hover:w-full" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const FAQ_ITEMS = [
  {
    id: "01",
    question: "What is solar energy and how does it work?",
    answer:
      "Solar energy is electricity generated by converting sunlight into usable power through solar panels. It provides a renewable source of energy for residential, commercial, industrial and agricultural applications.",
  },
  {
    id: "02",
    question: "What types of solar solutions does Green Volt Energy offer?",
    answer:
      "Green Volt Energy offers four categories of solar solutions: residential rooftop solar, corporate and industrial rooftop solar, solar water pumps, and solar solutions for rural energy access.",
  },
  {
    id: "03",
    question: "Can I use solar panels for my home?",
    answer:
      "Yes. Residential rooftop solar solutions allow homeowners to use available rooftop space to generate electricity from sunlight and reduce their dependence on conventional grid power.",
  },
  {
    id: "04",
    question: "Are solar solutions suitable for businesses and industries?",
    answer:
      "Yes. Corporate and industrial rooftop solar solutions can help businesses make use of available rooftop space to generate electricity and potentially reduce their energy expenses.",
  },
  {
    id: "05",
    question: "What is a solar water pump?",
    answer:
      "A solar water pump uses electricity generated from solar energy to pump water. It can be used for agricultural irrigation and other water-pumping requirements.",
  },
  {
    id: "06",
    question: "Can solar energy be used in rural areas?",
    answer:
      "Yes. Solar energy solutions can support rural energy access, particularly in communities and locations where access to conventional electricity is limited.",
  },
  {
    id: "07",
    question: "Can solar energy help reduce electricity bills?",
    answer:
      "Solar energy can reduce the amount of electricity you need to purchase from the grid. Your potential savings depend on factors such as system capacity, energy consumption, sunlight availability and applicable electricity tariffs.",
  },
  {
    id: "08",
    question: "How can I find the right solar solution for my needs?",
    answer:
      "You can contact Green Volt Energy and share your requirements, location and intended application. This will help identify which of our solar solution categories is appropriate for your needs.",
  },
];

export function FAQSection() {
  const [activeFAQ, setActiveFAQ] = useState<string | null>("01");

  return (
    <section className="relative mx-auto max-w-7xl overflow-hidden px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="text-primary-500 flex items-center gap-3 text-xs font-bold tracking-[0.2em] uppercase">
              <span className="bg-primary-500 h-px w-8" />
              Frequently Asked Questions
            </div>

            <h2 className="mt-5 text-3xl leading-tight font-black tracking-tight sm:text-4xl lg:text-5xl">
              Got Questions?
              <span className="text-primary-500"> We've Got Answers.</span>
            </h2>
          </div>

          <div className="max-w-md">
            <p className="text-foreground/60 text-sm leading-7 sm:text-base">
              Find answers to common questions about solar energy and the
              different solar solutions offered by Green Volt Energy.
            </p>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="border-primary-500/10 border-t">
          {FAQ_ITEMS.map((item) => {
            const isOpen = activeFAQ === item.id;

            return (
              <div
                key={item.id}
                className={cn(
                  "border-primary-500/10 border-b transition-colors duration-300",
                  isOpen && "bg-primary-500/2.5",
                )}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${item.id}`}
                  onClick={() => setActiveFAQ(isOpen ? null : item.id)}
                  className="group flex w-full items-center gap-4 py-5 text-left sm:gap-6 sm:py-7"
                >
                  <span
                    className={cn(
                      "hidden text-sm font-bold tracking-widest transition-colors duration-300 sm:block",
                      isOpen ? "text-primary-500" : "text-foreground/25",
                    )}
                  >
                    {item.id}
                  </span>

                  <span
                    className={cn(
                      "flex-1 text-sm leading-6 font-bold transition-colors duration-300 sm:text-base lg:text-lg",
                      isOpen
                        ? "text-primary-500"
                        : "text-foreground group-hover:text-primary-500",
                    )}
                  >
                    {item.question}
                  </span>

                  <span
                    className={cn(
                      "flex size-9 shrink-0 items-center justify-center border transition-all duration-300",
                      isOpen
                        ? "border-primary-500 bg-primary-500 text-white"
                        : "border-primary-500/15 text-primary-500 group-hover:border-primary-500 group-hover:bg-primary-500/5",
                    )}
                  >
                    <ChevronDown
                      className={cn(
                        "size-4 transition-transform duration-300",
                        isOpen && "rotate-180",
                      )}
                    />
                  </span>
                </button>

                <div
                  id={`faq-answer-${item.id}`}
                  className={cn(
                    "grid transition-[grid-template-rows] duration-300 ease-in-out",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  )}
                  aria-hidden={!isOpen}
                >
                  <div className="overflow-hidden">
                    <p className="text-foreground/60 max-w-3xl pb-6 pl-0 text-sm leading-7 sm:pb-8 sm:pl-10 sm:text-base">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const HERO_SLIDES = [
  {
    id: "01",
    label: "RESIDENTIAL SOLAR SOLUTIONS",
    title: "Power Your Home With",
    highlight: "Clean Solar Energy.",
    description:
      "Make the most of sunlight with residential rooftop solar solutions. Move towards cleaner electricity and reduce your dependence on conventional power.",
    image: "/images/projects/proj-01.jpg",
    imageAlt: "Residential rooftop with solar panels under sunlight",
  },
  {
    id: "02",
    label: "CORPORATE & INDUSTRIAL SOLAR",
    title: "Smarter Energy For",
    highlight: "Businesses & Industries.",
    description:
      "Turn unused rooftop space into an energy-generating asset with solar solutions designed for commercial buildings and industrial facilities.",
    image: "/images/projects/proj-02.jpg",
    imageAlt: "Large industrial rooftop covered with solar panels",
  },
  {
    id: "03",
    label: "SOLAR WATER PUMP",
    title: "Harness Solar Power For",
    highlight: "Reliable Water Access.",
    description:
      "Explore solar-powered water pumping solutions for agricultural irrigation and other water requirements.",
    image: "/images/projects/proj-03.jpg",
    imageAlt: "Solar-powered water pumping system in an agricultural field",
  },
  {
    id: "04",
    label: "RURAL ENERGY ACCESS",
    title: "Bringing Clean Energy",
    highlight: "Closer To Everyone.",
    description:
      "Support a brighter future for rural communities with practical solar energy solutions that help improve access to clean and renewable power.",
    image: "/images/projects/proj-04.jpg",
    imageAlt: "Solar energy installation supporting a rural community",
  },
];

export function HeroSection() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const scrollToSlide = (index: number) => {
    const carousel = carouselRef.current;
    const slide = carousel?.children[index] as HTMLElement | undefined;

    slide?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "start",
    });
  };

  const handleScroll = () => {
    const carousel = carouselRef.current;

    if (!carousel) return;

    const slideWidth = carousel.clientWidth;
    if (!slideWidth) return;

    const index = Math.round(carousel.scrollLeft / slideWidth);

    setActiveSlide(Math.min(Math.max(index, 0), HERO_SLIDES.length - 1));
  };

  const handlePrevious = () => {
    scrollToSlide(Math.max(activeSlide - 1, 0));
  };

  const handleNext = () => {
    scrollToSlide(Math.min(activeSlide + 1, HERO_SLIDES.length - 1));
  };

  return (
    <section className="relative mx-auto w-full overflow-hidden">
      {/* Hero Carousel */}
      <div
        ref={carouselRef}
        onScroll={handleScroll}
        className="flex snap-x snap-mandatory scrollbar-none overflow-x-auto overscroll-x-contain scroll-smooth [&::-webkit-scrollbar]:hidden"
        aria-label="Green Volt Energy solar solutions"
      >
        {HERO_SLIDES.map((slide) => (
          <article
            key={slide.id}
            className="relative isolate flex min-h-155 w-full shrink-0 snap-start snap-always items-center overflow-hidden bg-slate-950 sm:min-h-170 lg:min-h-185"
          >
            {/* Background Image */}
            <img
              src={slide.image}
              alt={slide.imageAlt}
              className="absolute inset-0 -z-20 h-full w-full object-cover"
              fetchPriority={slide.id === "01" ? "high" : "auto"}
            />

            {/* Image Overlay */}
            <div className="absolute inset-0 -z-10 bg-linear-to-r from-black/85 via-black/60 to-black/20" />

            <div className="container mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
              <div className="max-w-3xl">
                {/* Label */}
                <div className="text-primary-400 mb-7 flex items-center gap-3 text-xs font-bold tracking-[0.2em] uppercase sm:text-sm">
                  <span className="bg-primary-500 h-px w-9" />
                  {slide.label}
                </div>

                {/* Heading */}
                <h1 className="text-4xl leading-[1.15] font-black tracking-tight text-white sm:text-5xl lg:text-7xl">
                  {slide.title}
                  <span className="text-primary-400 mt-1 block">
                    {slide.highlight}
                  </span>
                </h1>

                {/* Description */}
                <p className="mt-6 max-w-xl text-sm leading-7 text-white/75 sm:text-base sm:leading-8">
                  {slide.description}
                </p>

                {/* Hero Actions */}
                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <Link
                    to="/contact-us"
                    className="group bg-primary-500 hover:bg-primary-600 inline-flex items-center gap-3 px-7 py-4 text-xs font-black tracking-[0.15em] text-white uppercase transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
                  >
                    Get A Free Quote
                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </Link>

                  <Link
                    to="/services"
                    className="group hover:border-primary-400 inline-flex items-center gap-3 border border-white/40 px-7 py-4 text-xs font-bold tracking-[0.15em] text-white uppercase transition-all duration-300 hover:bg-white/10"
                  >
                    Explore Solutions
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>

                {/* Bottom Highlight */}
                <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/20 pt-6">
                  <div className="flex items-center gap-3">
                    <Sun className="text-primary-400 size-5" />
                    <span className="text-xs font-semibold tracking-wide text-white/80">
                      Clean & Renewable Energy
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <Zap className="text-primary-400 size-5" />
                    <span className="text-xs font-semibold tracking-wide text-white/80">
                      Smarter Energy Solutions
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Slide Number */}
            <div className="absolute right-5 bottom-8 hidden items-center gap-3 text-white/60 sm:flex lg:right-10">
              <span className="text-3xl font-black text-white">{slide.id}</span>
              <span className="h-px w-10 bg-white/40" />
              <span className="text-sm font-semibold">
                0{HERO_SLIDES.length}
              </span>
            </div>
          </article>
        ))}
      </div>

      {/* Carousel Controls */}
      <div className="absolute right-4 bottom-6 left-4 z-10 mx-auto flex max-w-7xl items-center justify-between px-4 py-10 sm:right-8 sm:bottom-8 sm:left-8 sm:px-6 sm:py-12 lg:right-12 lg:left-12 lg:px-8 lg:py-14">
        {/* Slide Indicators */}
        <div className="flex items-center gap-2">
          {HERO_SLIDES.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              aria-label={`Go to slide ${index + 1}`}
              aria-current={activeSlide === index ? "true" : undefined}
              onClick={() => scrollToSlide(index)}
              className={cn(
                "h-1.5 transition-all duration-300",
                activeSlide === index
                  ? "bg-primary-500 w-10"
                  : "w-5 bg-white/40 hover:bg-white/80",
              )}
            />
          ))}
        </div>

        {/* Previous / Next */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrevious}
            disabled={activeSlide === 0}
            aria-label="Previous slide"
            className="hover:border-primary-500 hover:bg-primary-500 flex size-11 items-center justify-center border border-white/40 text-white transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ArrowLeft className="size-5" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            disabled={activeSlide === HERO_SLIDES.length - 1}
            aria-label="Next slide"
            className="hover:border-primary-500 hover:bg-primary-500 flex size-11 items-center justify-center border border-white/40 text-white transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ArrowRight className="size-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
