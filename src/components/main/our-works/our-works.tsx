import {
  PROJECT_FILTERS,
  PROJECT_HIGHLIGHTS,
  PROJECT_STATISTICS,
  PROJECTS,
  TESTIMONIALS,
} from "@/data/web-data";
import type { ProjectCategory } from "@/data/web-data";
import { cn } from "@/lib/utils/cn";
import { Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowUpRight,
  House,
  MapPin,
  Zap,
  Quote,
  Star,
} from "lucide-react";
import { useMemo, useState } from "react";

export function OurWorks() {
  return (
    <>
      <OurWorksHeroSection />
      <ProjectGallerySection />
      <ProjectStatisticsSection />
      <TestimonialsSection />
    </>
  );
}

export function OurWorksHeroSection() {
  return (
    <section className="relative mx-auto max-w-7xl overflow-hidden px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
      <div className="container mx-auto px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* Content */}
          <div className="max-w-2xl">
            <div className="mb-6 flex items-center gap-3">
              <span className="bg-primary-500 h-0.5 w-10" />
              <span className="text-primary-500 text-sm font-bold tracking-[0.2em] uppercase">
                Our Works
              </span>
            </div>

            <h1 className="text-foreground text-4xl leading-[1.12] font-black tracking-tight sm:text-5xl lg:text-6xl">
              Real Projects.
              <span className="text-primary-500 mt-2 block">
                Meaningful Impact.
              </span>
            </h1>

            <p className="text-foreground/60 mt-6 max-w-xl text-base leading-8 sm:text-lg">
              Explore our solar projects and see how clean energy solutions are
              helping homes, businesses, industries, and communities move
              towards a brighter and more sustainable future.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/contact-us"
                className={cn(
                  "group bg-primary-500 inline-flex items-center gap-3 px-6 py-4",
                  "text-primary-foreground text-sm font-bold transition-all duration-300",
                  "hover:bg-primary-600",
                )}
              >
                Start Your Solar Project
                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <a
                href="#project-gallery"
                className="group border-primary-500/20 text-foreground hover:border-primary-500 hover:text-primary-500 inline-flex items-center gap-3 border px-6 py-4 text-sm font-bold transition-all duration-300"
              >
                Explore Projects
                <ArrowDown
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-y-1"
                />
              </a>
            </div>

            {/* Project categories */}
            <div className="border-primary-500/10 mt-14 grid grid-cols-1 border-t border-l sm:grid-cols-3">
              {PROJECT_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className="border-primary-500/10 border-r border-b p-4 sm:p-5"
                  >
                    <div className="bg-primary-500/10 text-primary-500 mb-4 flex size-10 items-center justify-center">
                      <Icon size={19} />
                    </div>

                    <h3 className="text-foreground text-sm font-bold">
                      {item.label}
                    </h3>

                    <p className="text-foreground/50 mt-1 text-xs leading-5">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Visual */}
          <div className="relative">
            <div className="relative aspect-4/5 overflow-hidden sm:aspect-5/4 lg:aspect-4/5">
              <img
                src="/images/panel-installation.jpg"
                alt="Solar panel installation project"
                className="absolute inset-0 size-full object-cover"
              />

              <div className="absolute inset-0 bg-linear-to-t from-black/65 via-black/10 to-transparent" />

              <div className="absolute right-0 bottom-0 left-0 p-6 sm:p-8">
                <span className="mb-3 inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-white/80 uppercase">
                  <span className="bg-primary-500 size-2" />
                  Clean Energy in Action
                </span>

                <h2 className="max-w-md text-2xl leading-tight font-black text-white sm:text-3xl">
                  Powering Progress Through Solar Energy
                </h2>

                <p className="mt-3 max-w-md text-sm leading-6 text-white/75">
                  Every installation represents another step towards a cleaner
                  energy future.
                </p>
              </div>
            </div>

            {/* Decorative accent */}
            <div className="border-primary-500/30 absolute -right-3 -bottom-3 -z-10 h-2/3 w-2/3 border-r-2 border-b-2" />

            <div className="bg-primary-500 absolute top-8 -left-5 hidden h-20 w-1 sm:block" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function ProjectStatisticsSection() {
  return (
    <section className="relative mx-auto max-w-7xl overflow-hidden px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col gap-5 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="bg-primary-500 h-0.5 w-10" />
              <span className="text-primary-500 text-sm font-bold tracking-[0.18em] uppercase">
                Our Impact in Numbers
              </span>
            </div>

            <h2 className="text-foreground text-3xl leading-tight font-black tracking-tight sm:text-4xl lg:text-5xl">
              The Numbers Behind
              <span className="text-primary-500"> Our Work</span>
            </h2>
          </div>

          <p className="text-foreground/60 max-w-md text-sm leading-7 sm:text-base">
            Every project represents a step towards a cleaner energy future.
            Explore the numbers that reflect our solar installation work across
            different sectors.
          </p>
        </div>

        {/* Statistics Grid */}
        <div className="border-primary-500/10 grid grid-cols-1 border-t border-l sm:grid-cols-2 lg:grid-cols-4">
          {PROJECT_STATISTICS.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.id}
                className="group border-primary-500/10 bg-card hover:bg-primary-500/3 relative flex min-h-62.5 flex-col justify-between overflow-hidden border-r border-b p-6 transition-all duration-300 sm:p-7 lg:p-8"
              >
                {/* Top Content */}
                <div className="flex items-start justify-between gap-4">
                  <div className="bg-primary-500/10 text-primary-500 group-hover:bg-primary-500 flex size-12 items-center justify-center transition-all duration-300 group-hover:text-white">
                    <Icon size={22} strokeWidth={1.8} />
                  </div>

                  <span className="text-foreground/30 text-xs font-bold tracking-widest">
                    0{index + 1}
                  </span>
                </div>

                {/* Statistic */}
                <div className="mt-10">
                  <p className="text-foreground text-3xl font-black tracking-tight sm:text-4xl">
                    {stat.value}
                  </p>

                  <h3 className="text-foreground mt-2 text-base font-bold">
                    {stat.label}
                  </h3>

                  <p className="text-foreground/50 mt-2 max-w-60 text-sm leading-6">
                    {stat.description}
                  </p>
                </div>

                {/* Bottom Hover Indicator */}
                <div className="bg-primary-500 absolute bottom-0 left-0 h-0.5 w-0 transition-all duration-500 group-hover:w-full" />
              </div>
            );
          })}
        </div>

        {/* Supporting Statement */}
        <div className="border-primary-500 bg-muted/40 mt-8 flex flex-col gap-3 border-l-2 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <div className="flex items-center gap-3">
            <House size={20} className="text-primary-500 shrink-0" />
            <p className="text-foreground text-sm font-semibold">
              Solar solutions for homes, businesses and communities.
            </p>
          </div>

          <span className="text-primary-500 text-xs font-bold tracking-wider uppercase">
            Clean Energy | Brighter Future
          </span>
        </div>
      </div>
    </section>
  );
}

export function ProjectGallerySection() {
  const [activeFilter, setActiveFilter] =
    useState<ProjectCategory>("All Projects");

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All Projects") {
      return PROJECTS;
    }

    return PROJECTS.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  return (
    <section className="relative mx-auto max-w-7xl overflow-hidden px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 flex flex-col gap-5 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="bg-primary-500 h-0.5 w-10" />
              <span className="text-primary-500 text-sm font-bold tracking-[0.18em] uppercase">
                Project Gallery
              </span>
            </div>

            <h2 className="text-foreground text-3xl leading-tight font-black tracking-tight sm:text-4xl lg:text-5xl">
              A Closer Look at
              <span className="text-primary-500"> Our Work</span>
            </h2>
          </div>

          <p className="text-foreground/60 max-w-md text-sm leading-7 sm:text-base">
            Explore our solar installation projects across residential,
            commercial, industrial, water pumping, and rural energy
            applications.
          </p>
        </div>

        {/* Category Filters */}
        <div className="mb-8 flex flex-wrap gap-2 sm:mb-10">
          {PROJECT_FILTERS.map((filter) => {
            const isActive = activeFilter === filter;

            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                aria-pressed={isActive}
                className={`border px-4 py-3 text-xs font-bold transition-all duration-300 sm:px-5 sm:text-sm ${
                  isActive
                    ? "border-primary-500 bg-primary-500 text-white"
                    : "border-primary-500/15 bg-card text-foreground/60 hover:border-primary-500 hover:text-primary-500"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group border-primary-500/10 bg-card relative overflow-hidden border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              {/* Project Image */}
              <div className="bg-muted relative aspect-4/3 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />

                {/* Category Label */}
                <div className="absolute top-4 left-4 border border-white/30 bg-black/35 px-3 py-2 text-[10px] font-bold tracking-wider text-white uppercase backdrop-blur-sm">
                  {project.category}
                </div>

                {/* Project Number */}
                <span className="absolute top-4 right-4 text-sm font-black tracking-wider text-white/80">
                  {String(project.id).padStart(2, "0")}
                </span>

                {/* Image Bottom Details */}
                <div className="absolute right-0 bottom-0 left-0 p-5">
                  <div className="flex items-center gap-2 text-xs font-medium text-white/75">
                    <MapPin size={14} />
                    {project.location}
                  </div>

                  <h3 className="mt-2 text-lg leading-snug font-bold text-white sm:text-xl">
                    {project.title}
                  </h3>
                </div>

                {/* View Icon */}
                <div className="bg-primary-500 absolute right-5 bottom-5 flex size-10 translate-y-2 items-center justify-center text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <ArrowUpRight size={19} />
                </div>
              </div>

              {/* Project Information */}
              <div className="flex items-center justify-between gap-3 px-5 py-4">
                <div>
                  <span className="text-foreground/40 text-[10px] font-bold tracking-wider uppercase">
                    Installed Capacity
                  </span>

                  <div className="mt-1 flex items-center gap-2">
                    <Zap size={15} className="text-primary-500" />
                    <span className="text-foreground text-sm font-bold">
                      {project.capacity}
                    </span>
                  </div>
                </div>

                <span className="text-primary-500 text-xs font-semibold">
                  Project {String(project.id).padStart(2, "0")}
                </span>
              </div>

              {/* Hover Indicator */}
              <div className="bg-primary-500 absolute bottom-0 left-0 h-0.5 w-0 transition-all duration-500 group-hover:w-full" />
            </article>
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="border-primary-500/10 bg-card border px-6 py-16 text-center">
            <h3 className="text-foreground text-lg font-bold">
              No projects found
            </h3>
            <p className="text-foreground/50 mt-2 text-sm">
              There are currently no projects in this category.
            </p>
          </div>
        )}

        {/* Bottom Note */}
        <div className="border-primary-500 bg-muted/40 mt-10 flex flex-col gap-3 border-l-2 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <p className="text-foreground text-sm font-semibold">
            Every project is a step towards a cleaner energy future.
          </p>

          <Link
            to="/contact-us"
            className="group text-primary-500 hover:text-primary-600 inline-flex items-center gap-2 text-sm font-bold transition-colors"
          >
            Discuss Your Project
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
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
