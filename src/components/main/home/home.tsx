import {
  ArrowUpRight,
  Sun,
  ArrowRight,
  CheckCircle2,
  Zap,
  BadgeCheck,
  ShieldCheck,
  MapPin,
  Quote,
  Star,
  ChevronDown,
  ArrowLeft,
} from "lucide-react";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils/cn";
import { Image } from "@unpic/react";
import { useRef, useState } from "react";
import {
  ABOUT_HIGHLIGHTS,
  FAQ_ITEMS,
  HERO_SLIDES,
  RECENT_PROJECTS,
  SOLAR_BENEFITS,
  SOLAR_SOLUTIONS,
  TESTIMONIALS,
  WHY_CHOOSE_US,
} from "@/data/web-data";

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
