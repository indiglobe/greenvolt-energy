import {
  COMMITMENTS,
  COMPANY_SOLUTIONS,
  CORE_VALUES,
  DIFFERENTIATORS,
  STORY_MILESTONES,
  TEAM_MEMBERS,
} from "@/data/web-data";
import { cn } from "@/lib/utils/cn";
import { Image } from "@unpic/react";
import {
  ArrowUpRight,
  Building2,
  Compass,
  Droplets,
  Eye,
  House,
  Leaf,
  Linkedin,
  Mail,
  Sun,
  Target,
  Users,
} from "lucide-react";

export function AboutUs() {
  return (
    <>
      <CompanyIntroductionSection />
      <OurStorySection />
      <MissionVisionSection />
      <WhyWeAreDifferentSection />
      <OurTeamSection />
      <OurCommitmentSection />
    </>
  );
}

export function CompanyIntroductionSection() {
  return (
    <section className="relative mx-auto max-w-7xl overflow-hidden px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: Company Visual */}
          <div className="sticky top-0">
            <div className="relative aspect-4/3 overflow-hidden">
              <Image
                src="/images/projects/proj-01.jpg"
                layout="fullWidth"
                alt="Solar energy panels generating clean electricity"
                loading="lazy"
                className="h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-linear-to-t from-black/90 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6 flex items-center gap-3 sm:bottom-8 sm:left-8">
                <div className="bg-primary-500 flex size-12 items-center justify-center text-white">
                  <Leaf className="size-6" />
                </div>

                <div>
                  <p className="text-sm font-bold text-white">CLEAN ENERGY</p>
                  <p className="mt-1 text-xs tracking-wide text-white/75">
                    BRIGHTER FUTURE
                  </p>
                </div>
              </div>
            </div>

            {/* Decorative Accent */}
            <div className="border-primary-500 absolute -right-3 -bottom-3 -z-10 h-1/2 w-1/2 border-r-2 border-b-2 sm:-right-5 sm:-bottom-5" />
          </div>

          {/* Right: Company Introduction */}
          <div>
            <div className="text-primary-500 flex items-center gap-3 text-xs font-bold tracking-[0.2em] uppercase">
              <span className="bg-primary-500 h-px w-8" />
              About Green Volt Energy
            </div>

            <h2 className="mt-5 text-3xl leading-tight font-black tracking-tight sm:text-4xl lg:text-5xl">
              Powering Progress Through
              <span className="text-primary-500"> Solar Energy.</span>
            </h2>

            <div className="mt-6 space-y-4">
              <p className="text-foreground/70 text-sm leading-8 sm:text-base">
                Green Volt Energy is focused on bringing the benefits of solar
                energy to homes, businesses, industries and rural communities.
                We believe in the potential of clean and renewable energy to
                support a more sustainable future.
              </p>

              <p className="text-foreground/60 text-sm leading-8 sm:text-base">
                Our solar solutions address different energy requirements, from
                residential and corporate rooftop solar to solar-powered water
                pumping and rural energy access. Each solution is designed
                around the specific application and energy needs.
              </p>
            </div>

            {/* Company Highlights */}
            <div className="border-primary-500/10 mt-8 grid grid-cols-1 border-t border-l sm:grid-cols-2">
              {COMPANY_SOLUTIONS.map((solution) => {
                const Icon = solution.icon;

                return (
                  <div
                    key={solution.number}
                    className={cn(
                      "group border-primary-500/10 hover:bg-primary-500/3 border-r border-b p-4 transition-colors duration-300 sm:p-5",
                    )}
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <Icon className="text-primary-500 size-5" />

                      <span className="text-foreground/25 text-xs font-bold tracking-widest">
                        {solution.number}
                      </span>
                    </div>

                    <h3 className="text-foreground group-hover:text-primary-500 text-sm font-bold tracking-tight transition-colors">
                      {solution.title}
                    </h3>

                    <p className="text-foreground/55 mt-2 text-xs leading-6">
                      {solution.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Brand Statement */}
            <div className="border-primary-500 bg-primary-500/4 mt-8 flex items-start gap-4 border-l-2 p-5 sm:p-6">
              <Sun className="text-primary-500 mt-1 size-6 shrink-0" />

              <div>
                <h3 className="text-foreground text-sm font-bold tracking-tight">
                  Clean Energy. Brighter Future.
                </h3>

                <p className="text-foreground/60 mt-2 text-sm leading-7">
                  Our focus is to make solar energy a practical choice for
                  diverse energy needs while contributing to a cleaner and more
                  sustainable tomorrow.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function OurStorySection() {
  return (
    <section className="relative mx-auto max-w-7xl overflow-hidden px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="text-primary-500 flex items-center gap-3 text-xs font-bold tracking-[0.2em] uppercase">
              <span className="bg-primary-500 h-px w-8" />
              Our Story
            </div>

            <h2 className="mt-5 text-3xl leading-tight font-black tracking-tight sm:text-4xl lg:text-5xl">
              Driven By A Vision.
              <span className="text-primary-500"> Powered By The Sun.</span>
            </h2>
          </div>

          <div className="max-w-md">
            <p className="text-foreground/60 text-sm leading-7 sm:text-base">
              Every meaningful change begins with a vision. Ours is centred
              around the possibilities of solar energy and a future powered by
              cleaner, renewable resources.
            </p>
          </div>
        </div>

        {/* Story Content */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left: Story Image */}
          <div className="relative">
            <div className="bg-muted relative aspect-4/3 overflow-hidden">
              <Image
                src="/images/projects/proj-04.jpg"
                layout="fullWidth"
                alt="Solar panels capturing sunlight in an open landscape"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />

              <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />

              <div className="absolute right-6 bottom-6 left-6 sm:right-8 sm:bottom-8 sm:left-8">
                <span className="text-primary-400 text-xs font-bold tracking-[0.2em] uppercase">
                  Our Belief
                </span>

                <h3 className="mt-3 max-w-md text-2xl leading-tight font-black text-white sm:text-3xl">
                  A Brighter Tomorrow Begins With Cleaner Energy.
                </h3>
              </div>
            </div>

            <div className="border-primary-500 absolute -right-3 -bottom-3 -z-10 h-1/2 w-1/2 border-r-2 border-b-2 sm:-right-5 sm:-bottom-5" />
          </div>

          {/* Right: Story Description */}
          <div className="flex flex-col justify-center">
            <div className="bg-primary-500/10 text-primary-500 mb-6 flex size-14 items-center justify-center">
              <Compass className="size-7" strokeWidth={1.6} />
            </div>

            <h3 className="text-foreground text-2xl leading-tight font-black tracking-tight sm:text-3xl">
              The Idea Behind
              <span className="text-primary-500"> Green Volt Energy</span>
            </h3>

            <div className="mt-6 space-y-5">
              <p className="text-foreground/70 text-sm leading-8 sm:text-base">
                At Green Volt Energy, our story is built around a simple idea:
                solar energy can play an important role in creating a cleaner
                and more sustainable world. We see the power of sunlight as an
                opportunity to rethink how homes, businesses and communities
                meet their energy needs.
              </p>

              <p className="text-foreground/60 text-sm leading-8 sm:text-base">
                This vision shapes our focus on four key areas: residential
                rooftop solar, corporate and industrial rooftop solar, solar
                water pumps, and solar solutions for rural energy access. Each
                represents a different opportunity to bring the benefits of
                renewable energy to everyday life.
              </p>

              <p className="text-foreground/60 text-sm leading-8 sm:text-base">
                As we move forward, our direction remains clear — encourage the
                adoption of solar energy and contribute to a future where clean
                power becomes an increasingly accessible choice.
              </p>
            </div>

            {/* Brand Statement */}
            <div className="border-primary-500 bg-primary-500/4 mt-8 border-l-2 p-5 sm:p-6">
              <p className="text-foreground text-base leading-relaxed font-bold sm:text-lg">
                "Clean Energy | Brighter Future"
              </p>

              <p className="text-foreground/55 mt-2 text-xs leading-6">
                More than a tagline, it reflects the direction behind everything
                we aim to achieve.
              </p>
            </div>
          </div>
        </div>

        {/* Story Milestones */}
        <div className="border-primary-500/10 mt-16 border-t border-l sm:mt-20">
          <div className="grid grid-cols-1 sm:grid-cols-3">
            {STORY_MILESTONES.map((milestone) => {
              const Icon = milestone.icon;

              return (
                <article
                  key={milestone.number}
                  className={cn(
                    "group border-primary-500/10 bg-card hover:bg-primary-500/3 relative border-r border-b p-6 transition-colors duration-300 sm:p-7",
                  )}
                >
                  <div className="mb-7 flex items-center justify-between">
                    <div className="bg-primary-500/10 text-primary-500 group-hover:bg-primary-500 flex size-11 items-center justify-center transition-all duration-300 group-hover:text-white">
                      <Icon className="size-5" />
                    </div>

                    <span className="text-foreground/20 text-2xl font-black">
                      {milestone.number}
                    </span>
                  </div>

                  <h4 className="text-foreground group-hover:text-primary-500 text-lg font-bold tracking-tight transition-colors">
                    {milestone.title}
                  </h4>

                  <p className="text-foreground/60 mt-3 text-sm leading-7">
                    {milestone.description}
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

export function MissionVisionSection() {
  return (
    <section className="relative mx-auto max-w-7xl overflow-hidden px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 max-w-3xl lg:mb-14">
          <div className="text-primary-500 flex items-center gap-3 text-xs font-bold tracking-[0.2em] uppercase">
            <span className="bg-primary-500 h-px w-8" />
            Mission & Vision
          </div>

          <h2 className="mt-5 text-3xl leading-tight font-black tracking-tight sm:text-4xl lg:text-5xl">
            Our Purpose.
            <span className="text-primary-500"> Our Direction.</span>
          </h2>

          <p className="text-foreground/60 mt-5 max-w-2xl text-sm leading-7 sm:text-base">
            Guided by our commitment to clean energy, we aim to make solar power
            a practical and accessible choice for a wide range of energy needs.
          </p>
        </div>

        {/* Mission & Vision Cards */}
        <div className="border-primary-500/10 grid grid-cols-1 border-t border-l lg:grid-cols-2">
          {/* Mission */}
          <article className="group border-primary-500/10 bg-card hover:bg-primary-500/3 relative flex flex-col border-r border-b p-7 transition-colors duration-300 sm:p-10 lg:p-12">
            <div className="mb-10 flex items-center justify-between">
              <div className="bg-primary-500 flex size-14 items-center justify-center text-white">
                <Target className="size-7" strokeWidth={1.7} />
              </div>

              <span className="text-foreground/15 text-5xl leading-none font-black">
                01
              </span>
            </div>

            <span className="text-primary-500 text-xs font-bold tracking-[0.2em] uppercase">
              What Drives Us
            </span>

            <h3 className="text-foreground mt-3 text-2xl font-black tracking-tight sm:text-3xl">
              Our Mission
            </h3>

            <p className="text-foreground/60 mt-5 text-sm leading-8 sm:text-base">
              Our mission is to promote the adoption of clean and renewable
              solar energy by offering solutions for residential, corporate and
              industrial rooftops, solar water pumping and rural energy access.
              We aim to support different energy requirements through practical
              solar solutions that contribute to a more sustainable future.
            </p>

            <div className="border-primary-500/10 mt-9 flex items-center gap-3 border-t pt-6">
              <Compass className="text-primary-500 size-5" />

              <span className="text-foreground/70 text-xs font-bold tracking-wide uppercase">
                Purposeful Energy Solutions
              </span>
            </div>

            <div className="bg-primary-500 absolute bottom-0 left-0 h-0.5 w-0 transition-all duration-500 group-hover:w-full" />
          </article>

          {/* Vision */}
          <article className="group border-primary-500/10 bg-card hover:bg-primary-500/3 relative flex flex-col border-r border-b p-7 transition-colors duration-300 sm:p-10 lg:p-12">
            <div className="mb-10 flex items-center justify-between">
              <div className="bg-primary-500/10 text-primary-500 group-hover:bg-primary-500 flex size-14 items-center justify-center transition-colors duration-300 group-hover:text-white">
                <Eye className="size-7" strokeWidth={1.7} />
              </div>

              <span className="text-foreground/15 text-5xl leading-none font-black">
                02
              </span>
            </div>

            <span className="text-primary-500 text-xs font-bold tracking-[0.2em] uppercase">
              Where We Aspire To Be
            </span>

            <h3 className="text-foreground mt-3 text-2xl font-black tracking-tight sm:text-3xl">
              Our Vision
            </h3>

            <p className="text-foreground/60 mt-5 text-sm leading-8 sm:text-base">
              Our vision is to contribute to a future where clean solar energy
              becomes an increasingly accessible and widely adopted source of
              power. We aspire to support homes, businesses, industries and
              rural communities in moving towards a more energy-conscious and
              environmentally sustainable future.
            </p>

            <div className="border-primary-500/10 mt-9 flex items-center gap-3 border-t pt-6">
              <Sun className="text-primary-500 size-5" />

              <span className="text-foreground/70 text-xs font-bold tracking-wide uppercase">
                A Brighter Sustainable Future
              </span>
            </div>

            <div className="bg-primary-500 absolute bottom-0 left-0 h-0.5 w-0 transition-all duration-500 group-hover:w-full" />
          </article>
        </div>

        {/* Core Values */}
        <div className="mt-16 sm:mt-20">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="text-primary-500 text-xs font-bold tracking-[0.2em] uppercase">
                What Guides Us
              </div>

              <h3 className="text-foreground mt-3 text-2xl font-black tracking-tight sm:text-3xl">
                Our Core Values
              </h3>
            </div>

            <p className="text-foreground/60 max-w-md text-sm leading-7">
              The principles that shape our approach to solar energy and
              sustainable development.
            </p>
          </div>

          <div className="border-primary-500/10 grid grid-cols-1 border-t border-l sm:grid-cols-3">
            {CORE_VALUES.map((value) => {
              const Icon = value.icon;

              return (
                <article
                  key={value.number}
                  className={cn(
                    "group border-primary-500/10 bg-card hover:bg-primary-500/3 relative border-r border-b p-6 transition-colors duration-300 sm:p-7",
                  )}
                >
                  <div className="mb-7 flex items-center justify-between">
                    <div className="bg-primary-500/10 text-primary-500 group-hover:bg-primary-500 flex size-11 items-center justify-center transition-colors duration-300 group-hover:text-white">
                      <Icon className="size-5" />
                    </div>

                    <span className="text-foreground/20 text-2xl font-black">
                      {value.number}
                    </span>
                  </div>

                  <h4 className="text-foreground group-hover:text-primary-500 text-lg font-bold tracking-tight transition-colors">
                    {value.title}
                  </h4>

                  <p className="text-foreground/60 mt-3 text-sm leading-7">
                    {value.description}
                  </p>

                  <div className="bg-primary-500 absolute bottom-0 left-0 h-0.5 w-0 transition-all duration-500 group-hover:w-full" />
                </article>
              );
            })}
          </div>
        </div>

        {/* Closing Brand Statement */}
        <div className="border-primary-500/10 mt-12 flex flex-col gap-5 border-t pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-primary-500/10 text-primary-500 flex size-11 shrink-0 items-center justify-center">
              <Leaf className="size-5" />
            </div>

            <div>
              <h4 className="text-foreground text-sm font-bold">
                Clean Energy. Brighter Future.
              </h4>

              <p className="text-foreground/55 mt-1 text-xs">
                A vision guided by the possibilities of solar energy.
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

export function WhyWeAreDifferentSection() {
  return (
    <section className="relative mx-auto max-w-7xl overflow-hidden px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="text-primary-500 flex items-center gap-3 text-xs font-bold tracking-[0.2em] uppercase">
              <span className="bg-primary-500 h-px w-8" />
              Why Choose Green Volt Energy
            </div>

            <h2 className="mt-5 text-3xl leading-tight font-black tracking-tight sm:text-4xl lg:text-5xl">
              Different Energy Needs.
              <span className="text-primary-500"> One Solar Focus.</span>
            </h2>
          </div>

          <div className="max-w-md">
            <p className="text-foreground/60 text-sm leading-7 sm:text-base">
              Every energy requirement is different. Our approach centres on
              offering solar solutions across residential, commercial,
              industrial, agricultural and rural applications.
            </p>
          </div>
        </div>

        {/* Differentiators Grid */}
        <div className="border-primary-500/10 grid grid-cols-1 border-t border-l sm:grid-cols-2 lg:grid-cols-3">
          {DIFFERENTIATORS.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.number}
                className={cn(
                  "group border-primary-500/10 bg-card relative flex min-h-67.5 flex-col border-r border-b p-6 transition-colors duration-300",
                  "hover:bg-primary-500/3 sm:p-8",
                )}
              >
                {/* Card Header */}
                <div className="mb-8 flex items-center justify-between">
                  <div className="bg-primary-500/10 text-primary-500 group-hover:bg-primary-500 flex size-12 items-center justify-center transition-all duration-300 group-hover:text-white">
                    <Icon className="size-6" strokeWidth={1.7} />
                  </div>

                  <span className="text-foreground/20 group-hover:text-primary-500/30 text-3xl leading-none font-black tracking-tight transition-colors duration-300">
                    {item.number}
                  </span>
                </div>

                {/* Card Content */}
                <div className="mt-auto">
                  <h3 className="text-foreground group-hover:text-primary-500 text-lg leading-snug font-bold tracking-tight transition-colors duration-300 sm:text-xl">
                    {item.title}
                  </h3>

                  <p className="text-foreground/60 mt-3 text-sm leading-7">
                    {item.description}
                  </p>
                </div>

                {/* Hover Indicator */}
                <div className="bg-primary-500 absolute bottom-0 left-0 h-0.5 w-0 transition-all duration-500 group-hover:w-full" />
              </article>
            );
          })}
        </div>

        {/* Four Core Solution Categories */}
        <div className="border-primary-500/10 mt-16 border-t pt-10 sm:mt-20">
          <div className="mb-8">
            <span className="text-primary-500 text-xs font-bold tracking-[0.2em] uppercase">
              Our Areas Of Focus
            </span>

            <h3 className="text-foreground mt-3 text-2xl font-black tracking-tight sm:text-3xl">
              One Vision. Four Solar Solutions.
            </h3>
          </div>

          <div className="border-primary-500/10 grid grid-cols-1 border-t border-l sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                number: "01",
                title: "Residential Solar",
                icon: House,
              },
              {
                number: "02",
                title: "Corporate & Industrial Solar",
                icon: Building2,
              },
              {
                number: "03",
                title: "Solar Water Pump",
                icon: Droplets,
              },
              {
                number: "04",
                title: "Rural Energy Access",
                icon: Sun,
              },
            ].map((solution) => {
              const Icon = solution.icon;

              return (
                <div
                  key={solution.number}
                  className="group border-primary-500/10 bg-card hover:bg-primary-500/3 flex items-center gap-4 border-r border-b p-5 transition-colors duration-300"
                >
                  <div className="bg-primary-500/10 text-primary-500 group-hover:bg-primary-500 flex size-11 shrink-0 items-center justify-center transition-colors duration-300 group-hover:text-white">
                    <Icon className="size-5" />
                  </div>

                  <div className="min-w-0">
                    <span className="text-primary-500 text-[10px] font-bold tracking-widest">
                      {solution.number}
                    </span>

                    <h4 className="text-foreground mt-1 text-sm leading-snug font-bold">
                      {solution.title}
                    </h4>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function OurTeamSection() {
  return (
    <section className="relative mx-auto max-w-7xl overflow-hidden px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="text-primary-500 flex items-center gap-3 text-xs font-bold tracking-[0.2em] uppercase">
              <span className="bg-primary-500 h-px w-8" />
              Meet Our Team
            </div>

            <h2 className="mt-5 text-3xl leading-tight font-black tracking-tight sm:text-4xl lg:text-5xl">
              The People Behind
              <span className="text-primary-500"> Green Volt Energy.</span>
            </h2>
          </div>

          <div className="max-w-md">
            <p className="text-foreground/60 text-sm leading-7 sm:text-base">
              Every vision needs people to bring it to life. Get to know the
              individuals who contribute to our journey towards a cleaner,
              solar-powered future.
            </p>
          </div>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM_MEMBERS.map((member) => (
            <article
              key={member.id}
              className={cn(
                "group border-primary-500/10 bg-card relative flex flex-col overflow-hidden border transition-all duration-300",
                "hover:-translate-y-1 hover:shadow-xl",
              )}
            >
              {/* Member Image */}
              <div className="bg-muted relative aspect-[4/4.2] overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent opacity-70" />

                {/* Member Number */}
                <span className="absolute top-5 right-5 text-3xl font-black text-white/70">
                  {member.id}
                </span>

                {/* Social Links */}
                <div className="absolute right-5 bottom-5 flex items-center gap-2">
                  {member.linkedin && (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${member.name} on LinkedIn`}
                      className="text-primary-500 hover:bg-primary-500 flex size-10 items-center justify-center bg-white transition-colors duration-300 hover:text-white"
                    >
                      <Linkedin className="size-4" />
                    </a>
                  )}

                  {member.email && (
                    <a
                      href={`mailto:${member.email}`}
                      aria-label={`Email ${member.name}`}
                      className="text-primary-500 hover:bg-primary-500 flex size-10 items-center justify-center bg-white transition-colors duration-300 hover:text-white"
                    >
                      <Mail className="size-4" />
                    </a>
                  )}
                </div>
              </div>

              {/* Member Details */}
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <span className="text-primary-500 text-[10px] font-bold tracking-[0.16em] uppercase">
                  {member.designation}
                </span>

                <h3 className="text-foreground group-hover:text-primary-500 mt-3 text-xl font-black tracking-tight transition-colors duration-300">
                  {member.name}
                </h3>

                <p className="text-foreground/60 mt-3 text-sm leading-7">
                  {member.description}
                </p>

                <div className="border-primary-500/10 mt-7 flex items-center justify-between border-t pt-5">
                  <span className="text-foreground/40 text-xs font-bold tracking-[0.12em] uppercase">
                    Green Volt Energy
                  </span>

                  <ArrowUpRight className="text-primary-500 size-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </div>

              {/* Hover Indicator */}
              <div className="bg-primary-500 absolute bottom-0 left-0 h-0.5 w-0 transition-all duration-500 group-hover:w-full" />
            </article>
          ))}
        </div>

        {/* Team Footer */}
        <div className="border-primary-500/10 mt-12 flex items-center gap-4 border-t pt-8">
          <div className="bg-primary-500/10 text-primary-500 flex size-11 shrink-0 items-center justify-center">
            <Users className="size-5" />
          </div>

          <div>
            <h3 className="text-foreground text-sm font-bold">
              United By A Vision For Clean Energy
            </h3>

            <p className="text-foreground/55 mt-1 text-xs leading-6">
              Working towards a brighter and more sustainable future.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function OurCommitmentSection() {
  return (
    <section className="relative mx-auto max-w-7xl overflow-hidden px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="text-primary-500 flex items-center gap-3 text-xs font-bold tracking-[0.2em] uppercase">
              <span className="bg-primary-500 h-px w-8" />
              Our Commitment
            </div>

            <h2 className="mt-5 text-3xl leading-tight font-black tracking-tight sm:text-4xl lg:text-5xl">
              More Than Solar Energy.
              <span className="text-primary-500">
                {" "}
                A Commitment to Tomorrow.
              </span>
            </h2>
          </div>

          <div className="max-w-md">
            <p className="text-foreground/60 text-sm leading-7 sm:text-base">
              Our commitment goes beyond offering solar solutions. It is about
              encouraging cleaner energy choices, understanding diverse
              requirements and supporting a more sustainable future.
            </p>
          </div>
        </div>

        {/* Commitment Content */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-5 lg:gap-10">
          {/* Left Visual */}
          <div className="relative lg:col-span-2">
            <div className="bg-muted relative h-full min-h-105 overflow-hidden">
              <img
                src="/images/about/our-commitment.jpg"
                alt="Solar panels under sunlight representing clean energy"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />

              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />

              <div className="absolute right-6 bottom-7 left-6 sm:right-8 sm:bottom-9 sm:left-8">
                <div className="bg-primary-500 mb-5 flex size-12 items-center justify-center text-white">
                  <Leaf className="size-6" />
                </div>

                <span className="text-primary-400 text-xs font-bold tracking-[0.2em] uppercase">
                  Our Promise
                </span>

                <h3 className="mt-3 max-w-sm text-2xl leading-tight font-black text-white sm:text-3xl">
                  Supporting A Future Powered By Clean Energy.
                </h3>

                <p className="mt-4 max-w-sm text-sm leading-7 text-white/70">
                  Every step towards renewable energy is a step towards a
                  brighter and more sustainable tomorrow.
                </p>
              </div>
            </div>

            <div className="border-primary-500 absolute -right-3 -bottom-3 -z-10 h-1/2 w-1/2 border-r-2 border-b-2 sm:-right-5 sm:-bottom-5" />
          </div>

          {/* Right Commitment Grid */}
          <div className="border-primary-500/10 border-t border-l lg:col-span-3">
            <div className="grid grid-cols-1 sm:grid-cols-2">
              {COMMITMENTS.map((item) => {
                const Icon = item.icon;

                return (
                  <article
                    key={item.number}
                    className={cn(
                      "group border-primary-500/10 bg-card relative flex min-h-55 flex-col border-r border-b p-6 transition-colors duration-300",
                      "hover:bg-primary-500/3 sm:p-7",
                    )}
                  >
                    <div className="mb-7 flex items-center justify-between">
                      <div className="bg-primary-500/10 text-primary-500 group-hover:bg-primary-500 flex size-11 items-center justify-center transition-all duration-300 group-hover:text-white">
                        <Icon className="size-5" strokeWidth={1.7} />
                      </div>

                      <span className="text-foreground/20 text-2xl font-black">
                        {item.number}
                      </span>
                    </div>

                    <h3 className="text-foreground group-hover:text-primary-500 text-base leading-snug font-bold tracking-tight transition-colors duration-300 sm:text-lg">
                      {item.title}
                    </h3>

                    <p className="text-foreground/60 mt-3 text-sm leading-7">
                      {item.description}
                    </p>

                    <div className="bg-primary-500 absolute bottom-0 left-0 h-0.5 w-0 transition-all duration-500 group-hover:w-full" />
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        {/* Closing Statement */}
        <div className="border-primary-500/10 mt-16 flex flex-col gap-5 border-t pt-8 sm:mt-20 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-primary-500/10 text-primary-500 flex size-11 shrink-0 items-center justify-center">
              <Sun className="size-5" />
            </div>

            <div>
              <h3 className="text-foreground text-sm font-bold">
                Clean Energy. Brighter Future.
              </h3>

              <p className="text-foreground/55 mt-1 text-xs">
                A commitment to a more sustainable tomorrow.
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
