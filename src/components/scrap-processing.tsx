import { cn } from "@/lib/utils/cn";
import type { ComponentProps } from "react";

export function ProcessSection(props: ComponentProps<"section">) {
  const steps = [
    {
      number: "01",
      title: "Schedule Pickup",
      description:
        "Contact us and share your scrap details, location and preferred pickup time.",
    },
    {
      number: "02",
      title: "Scrap Evaluation",
      description:
        "Our team inspects the materials and provides a transparent valuation.",
    },
    {
      number: "03",
      title: "Collection & Transport",
      description:
        "We safely collect your scrap using efficient pickup and handling methods.",
    },
    {
      number: "04",
      title: "Responsible Recycling",
      description:
        "Collected materials are processed and recycled through responsible channels.",
    },
  ];

  return (
    <section className={cn("py-24")} {...props}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="text-primary-700 text-xs font-black tracking-[0.25em] uppercase">
            How It Works
          </p>

          <h2 className="mt-5 text-4xl leading-tight font-black sm:text-5xl">
            Simple Process.
            <span className="text-primary-700"> Better Recycling.</span>
          </h2>

          <p className="text-foreground/65 mt-6 leading-8">
            From pickup request to responsible recycling, Shaid Enterprise makes
            the entire scrap selling process simple and transparent.
          </p>
        </div>

        {/* Process */}
        <div className="relative mt-16 grid gap-8 lg:grid-cols-4">
          {/* Line */}
          <div className="bg-primary-700/20 absolute top-14 right-0 left-0 hidden h-px lg:block" />

          {steps.map((step) => (
            <div key={step.number} className="relative">
              {/* Number */}
              <div className="bg-background border-primary-700/30 text-primary-700 relative z-10 flex h-28 w-28 items-center justify-center rounded-full border text-3xl font-black">
                {step.number}
              </div>

              <div className="border-primary-700/10 mt-8 border p-6">
                <h3 className="text-xl font-black">{step.title}</h3>

                <p className="text-foreground/60 mt-4 leading-7">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
