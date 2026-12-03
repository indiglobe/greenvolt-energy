import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Lightbulb,
} from "lucide-react";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils/cn";
import {
  INSTALLATION_SERVICES,
  INSTALLATION_STEPS,
  PROCESS_STEPS,
  SOLAR_SOLUTIONS,
} from "@/data/web-data";

export function Services() {
  return (
    <>
      <SolarSolutionsSection />
      <InstallationServicesSection />
      <HowItWorksSection />
    </>
  );
}

export function SolarSolutionsSection() {
  return (
    <section className="relative mx-auto max-w-7xl overflow-hidden px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="mb-12 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="text-primary-500 flex items-center gap-3 text-xs font-bold tracking-[0.2em] uppercase">
              <span className="bg-primary-500 h-px w-8" />
              Our Solar Solutions
            </div>

            <h2 className="mt-5 text-3xl leading-tight font-black tracking-tight sm:text-4xl lg:text-5xl">
              Solar Solutions For
              <span className="text-primary-500"> Every Energy Need.</span>
            </h2>
          </div>

          <div className="max-w-md">
            <p className="text-foreground/60 text-sm leading-7 sm:text-base">
              From powering homes and industries to supporting agricultural
              water pumping and rural energy access, explore our range of solar
              solutions designed for diverse energy requirements.
            </p>
          </div>
        </div>

        {/* Solutions Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {SOLAR_SOLUTIONS.map((solution) => {
            const Icon = solution.icon;

            return (
              <article
                key={solution.id}
                className={cn(
                  "group border-primary-500/10 bg-card flex flex-col overflow-hidden border transition-all duration-300",
                  "hover:-translate-y-1 hover:shadow-xl",
                )}
              >
                {/* Solution Image */}
                <div className="bg-muted relative aspect-16/8 overflow-hidden">
                  <img
                    src={solution.image}
                    alt={solution.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />

                  {/* Category */}
                  <div className="absolute top-5 left-5">
                    <span className="bg-primary-500 px-3 py-2 text-[10px] font-bold tracking-[0.12em] text-white uppercase">
                      {solution.category}
                    </span>
                  </div>

                  {/* Number */}
                  <span className="absolute right-5 bottom-4 text-4xl font-black text-white/60">
                    {solution.id}
                  </span>
                </div>

                {/* Solution Details */}
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  {/* Title */}
                  <div className="flex items-start gap-4">
                    <div className="bg-primary-500/10 text-primary-500 group-hover:bg-primary-500 flex size-12 shrink-0 items-center justify-center transition-colors duration-300 group-hover:text-white">
                      <Icon className="size-6" strokeWidth={1.7} />
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-foreground group-hover:text-primary-500 text-xl leading-snug font-black tracking-tight transition-colors duration-300 sm:text-2xl">
                        {solution.title}
                      </h3>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-foreground/60 mt-5 text-sm leading-7">
                    {solution.description}
                  </p>

                  {/* Features */}
                  <div className="border-primary-500/10 mt-7 grid grid-cols-1 gap-3 border-t pt-6 sm:grid-cols-2">
                    {solution.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-2">
                        <span className="bg-primary-500/10 flex size-5 shrink-0 items-center justify-center">
                          <span className="bg-primary-500 size-1.5" />
                        </span>

                        <span className="text-foreground/65 text-xs font-medium">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Footer */}
                  <div className="border-primary-500/10 mt-7 flex items-center justify-between border-t pt-5">
                    <span className="text-primary-500 text-xs font-bold tracking-[0.15em] uppercase">
                      Explore This Solution
                    </span>

                    <Link
                      to="/contact-us"
                      search={{ solution: solution.title }}
                      aria-label={`Enquire about ${solution.title}`}
                      className="bg-primary-500/10 text-primary-500 hover:bg-primary-500 flex size-10 items-center justify-center transition-all duration-300 hover:text-white"
                    >
                      <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </div>

                {/* Hover Indicator */}
                <div className="bg-primary-500 h-0.5 w-0 transition-all duration-500 group-hover:w-full" />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function InstallationServicesSection() {
  return (
    <section className="relative mx-auto max-w-7xl overflow-hidden px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="text-primary-500 flex items-center gap-3 text-xs font-bold tracking-[0.2em] uppercase">
              <span className="bg-primary-500 h-px w-8" />
              Solar Installation Services
            </div>

            <h2 className="mt-5 text-3xl leading-tight font-black tracking-tight sm:text-4xl lg:text-5xl">
              From Solar Solutions
              <span className="text-primary-500"> To Installation.</span>
            </h2>
          </div>

          <div className="max-w-md">
            <p className="text-foreground/60 text-sm leading-7 sm:text-base">
              Green Volt Energy provides solar installation services across
              residential, corporate, industrial, agricultural and rural
              applications. We focus on understanding each requirement and
              implementing an appropriate solar solution.
            </p>
          </div>
        </div>

        {/* Installation Services Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {INSTALLATION_SERVICES.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.id}
                className={cn(
                  "group border-primary-500/10 bg-card flex flex-col overflow-hidden border transition-all duration-300",
                  "hover:-translate-y-1 hover:shadow-xl",
                )}
              >
                {/* Image */}
                <div className="bg-muted relative aspect-16/8 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />

                  <span className="bg-primary-500 absolute top-5 left-5 px-3 py-2 text-[10px] font-bold tracking-[0.12em] text-white uppercase">
                    Installation Service
                  </span>

                  <span className="absolute right-5 bottom-4 text-4xl font-black text-white/60">
                    {service.id}
                  </span>
                </div>

                {/* Details */}
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary-500/10 text-primary-500 group-hover:bg-primary-500 flex size-12 shrink-0 items-center justify-center transition-colors duration-300 group-hover:text-white">
                      <Icon className="size-6" strokeWidth={1.7} />
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-foreground group-hover:text-primary-500 text-xl leading-snug font-black tracking-tight transition-colors duration-300 sm:text-2xl">
                        {service.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-foreground/60 mt-5 text-sm leading-7">
                    {service.description}
                  </p>

                  {/* Features */}
                  <div className="border-primary-500/10 mt-7 grid grid-cols-1 gap-3 border-t pt-6 sm:grid-cols-2">
                    {service.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-2">
                        <CheckCircle2 className="text-primary-500 size-4 shrink-0" />

                        <span className="text-foreground/65 text-xs font-medium">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Footer */}
                  <div className="border-primary-500/10 mt-7 flex items-center justify-between border-t pt-5">
                    <span className="text-primary-500 text-xs font-bold tracking-[0.15em] uppercase">
                      Installation Enquiry
                    </span>

                    <Link
                      to="/contact-us"
                      className="bg-primary-500/10 text-primary-500 hover:bg-primary-500 flex size-10 items-center justify-center transition-all duration-300 hover:text-white"
                      aria-label={`Enquire about ${service.title}`}
                    >
                      <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </div>

                {/* Hover Indicator */}
                <div className="bg-primary-500 h-0.5 w-0 transition-all duration-500 group-hover:w-full" />
              </article>
            );
          })}
        </div>

        {/* Installation Process */}
        <div className="border-primary-500/10 mt-20 border-t pt-12 sm:mt-24">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="text-primary-500 flex items-center gap-3 text-xs font-bold tracking-[0.2em] uppercase">
                <span className="bg-primary-500 h-px w-8" />
                Our Installation Approach
              </div>

              <h3 className="mt-4 text-2xl leading-tight font-black tracking-tight sm:text-3xl lg:text-4xl">
                How We Bring Solar
                <span className="text-primary-500"> Solutions To Life.</span>
              </h3>
            </div>

            <p className="text-foreground/60 max-w-md text-sm leading-7">
              A structured approach to understanding requirements, selecting
              suitable solutions and completing the installation.
            </p>
          </div>

          <div className="border-primary-500/10 grid grid-cols-1 border-t border-l sm:grid-cols-2 lg:grid-cols-4">
            {INSTALLATION_STEPS.map((step) => {
              const Icon = step.icon;

              return (
                <article
                  key={step.id}
                  className="group border-primary-500/10 bg-card hover:bg-primary-500/3 relative border-r border-b p-6 transition-colors duration-300 sm:p-7"
                >
                  <div className="mb-8 flex items-center justify-between">
                    <div className="bg-primary-500/10 text-primary-500 group-hover:bg-primary-500 flex size-11 items-center justify-center transition-colors duration-300 group-hover:text-white">
                      <Icon className="size-5" />
                    </div>

                    <span className="text-foreground/20 text-2xl font-black">
                      {step.id}
                    </span>
                  </div>

                  <h4 className="text-foreground group-hover:text-primary-500 text-base font-bold transition-colors">
                    {step.title}
                  </h4>

                  <p className="text-foreground/60 mt-3 text-sm leading-7">
                    {step.description}
                  </p>

                  <div className="bg-primary-500 absolute bottom-0 left-0 h-0.5 w-0 transition-all duration-500 group-hover:w-full" />
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function HowItWorksSection() {
  return (
    <section className="relative mx-auto max-w-7xl overflow-hidden px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="text-primary-500 flex items-center gap-3 text-xs font-bold tracking-[0.2em] uppercase">
              <span className="bg-primary-500 h-px w-8" />
              How It Works
            </div>

            <h2 className="mt-5 text-3xl leading-tight font-black tracking-tight sm:text-4xl lg:text-5xl">
              Your Solar Journey.
              <span className="text-primary-500"> Made Simple.</span>
            </h2>
          </div>

          <div className="max-w-md">
            <p className="text-foreground/60 text-sm leading-7 sm:text-base">
              Moving towards solar energy starts with understanding your
              requirements. Explore how we take you through the process, from
              your first enquiry to the completion of installation.
            </p>
          </div>
        </div>

        {/* Process Overview */}
        <div className="relative">
          {/* Desktop Connecting Line */}
          <div className="border-primary-500/30 absolute top-9.75 right-[8.33%] left-[8.33%] hidden border-t border-dashed lg:block" />

          <div className="border-primary-500/10 grid grid-cols-1 border-t border-l sm:grid-cols-2 lg:grid-cols-3">
            {PROCESS_STEPS.map((step, index) => {
              const Icon = step.icon;

              return (
                <article
                  key={step.id}
                  className={cn(
                    "group border-primary-500/10 bg-card relative flex min-h-71.25 flex-col border-r border-b p-6 transition-colors duration-300",
                    "hover:bg-primary-500/3 sm:p-8",
                  )}
                >
                  {/* Step Header */}
                  <div className="relative z-10 mb-8 flex items-center justify-between">
                    <div className="border-primary-500/15 bg-card text-primary-500 group-hover:border-primary-500 group-hover:bg-primary-500 flex size-14 items-center justify-center border transition-all duration-300 group-hover:text-white">
                      <Icon className="size-6" strokeWidth={1.7} />
                    </div>

                    <span className="text-foreground/20 text-3xl leading-none font-black tracking-tight">
                      {step.id}
                    </span>
                  </div>

                  {/* Step Content */}
                  <div className="mt-auto">
                    <span className="text-primary-500 text-[10px] font-bold tracking-[0.16em] uppercase">
                      {step.label}
                    </span>

                    <h3 className="text-foreground group-hover:text-primary-500 mt-3 text-lg leading-snug font-bold tracking-tight transition-colors duration-300 sm:text-xl">
                      {step.title}
                    </h3>

                    <p className="text-foreground/60 mt-3 text-sm leading-7">
                      {step.description}
                    </p>
                  </div>

                  {/* Step Connector */}
                  {index !== PROCESS_STEPS.length - 1 && (
                    <div className="text-primary-500/30 group-hover:text-primary-500 absolute right-6 bottom-6 hidden transition-all duration-300 group-hover:translate-x-1 lg:block">
                      <ArrowRight className="size-4" />
                    </div>
                  )}

                  {/* Hover Indicator */}
                  <div className="bg-primary-500 absolute bottom-0 left-0 h-0.5 w-0 transition-all duration-500 group-hover:w-full" />
                </article>
              );
            })}
          </div>
        </div>

        {/* Process Footer */}
        <div className="border-primary-500/10 mt-12 flex flex-col gap-5 border-t pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-primary-500/10 text-primary-500 flex size-11 shrink-0 items-center justify-center">
              <Lightbulb className="size-5" />
            </div>

            <div>
              <h3 className="text-foreground text-sm font-bold">
                Every Solar Project Starts With A Conversation.
              </h3>

              <p className="text-foreground/55 mt-1 text-xs">
                Let's understand your energy requirements and explore the
                possibilities of solar power.
              </p>
            </div>
          </div>

          <span className="text-primary-500 text-xs font-bold tracking-[0.15em] uppercase">
            Green Volt Energy
          </span>
        </div>
      </div>
    </section>
  );
}
