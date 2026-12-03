import { Link } from "@tanstack/react-router";
import type { LinkProps } from "@tanstack/react-router";
import { cn } from "@/lib/utils/cn";
import { ArrowRight, Mail, Phone } from "lucide-react";
import type { ComponentProps } from "react";
import { PLATFORM_EMAIL, PLATFORM_PHONE_NO } from "@/data/const";
import { Logo } from "@/ui/logo";

const navigation = [
  {
    label: "Home",
    to: "/",
  },
  {
    label: "About us",
    to: "/about-us",
  },
  {
    label: "Our works",
    to: "/our-works",
  },
  {
    label: "Services",
    to: "/services",
  },
  {
    label: "Contact us",
    to: "/contact-us",
  },
] satisfies {
  label: string;
  to: LinkProps["to"];
}[];

const productTypes = [
  "Solar rooftop solutions for residences",
  "Solar rooftop for corporates industries",
  "Solar water pump",
  "Solar for rural energy access",
];

export function Footer({ className, ...props }: ComponentProps<"footer">) {
  return (
    <footer
      className={cn(`border-primary-500/10 bg-background border-t`, className)}
      {...props}
    >
      <div className={cn(`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8`)}>
        {/* CTA */}
        <div className={cn(`border-primary-500/10 border-b py-16`)}>
          <div
            className={cn(
              `flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between`,
            )}
          >
            <div>
              <p
                className={cn(
                  `text-primary-500 text-xs font-bold tracking-[0.18em] uppercase`,
                )}
              >
                Solar Energy Solutions
              </p>

              <h2
                className={cn(`mt-3 max-w-2xl text-3xl font-black sm:text-5xl`)}
              >
                Ready To Make The Switch To Solar?
              </h2>

              <p className={cn(`text-foreground/60 mt-4 max-w-xl text-sm`)}>
                Power your home or business with clean, reliable solar energy.
                Get in touch with Green Volt Energy for expert guidance and
                professional solar installation.
              </p>
            </div>

            <Link
              to="/contact-us"
              className={cn(
                `group bg-secondary-500 text-secondary-50 inline-flex items-center justify-center gap-3 px-7 py-4 text-sm font-black tracking-[0.15em] uppercase transition-all duration-300 hover:-translate-y-0.5`,
              )}
            >
              Get A Free Quote
              <ArrowRight
                className={cn(
                  `h-4 w-4 transition-transform duration-300 group-hover:translate-x-1`,
                )}
              />
            </Link>
          </div>
        </div>

        {/* Main Footer */}
        <div
          className={cn(
            `grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_0.8fr_1fr]`,
          )}
        >
          {/* Brand */}
          <div>
            <Link to="/" className={cn(`flex items-center gap-3`)}>
              <Logo className={cn(`[--logo-size:--spacing(16)]`)} />
            </Link>

            <p
              className={cn(
                `text-foreground/60 mt-6 max-w-md text-sm leading-relaxed`,
              )}
            >
              Green Volt Energy helps homes, businesses and industries switch to
              clean, renewable solar energy through reliable solar solutions,
              professional installations and sustainable energy services for a
              brighter, greener future.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3
              className={cn(`text-sm font-black tracking-[0.15em] uppercase`)}
            >
              Navigation
            </h3>

            <div className={cn(`mt-6 flex flex-col gap-3`)}>
              {navigation.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={cn(
                    `text-foreground/60 hover:text-primary-500 text-sm transition-colors`,
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Scrap Types */}
          <div>
            <h3
              className={cn(`text-sm font-black tracking-[0.15em] uppercase`)}
            >
              Scrap Types
            </h3>

            <div className={cn(`mt-6 flex flex-col gap-3`)}>
              {productTypes.map((item) => (
                <p key={item} className={cn(`text-foreground/60 text-sm`)}>
                  {item}
                </p>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3
              className={cn(`text-sm font-black tracking-[0.15em] uppercase`)}
            >
              Contact
            </h3>

            <div className={cn(`mt-6 space-y-5`)}>
              <a
                href={`tel:+91${PLATFORM_PHONE_NO}`}
                className={cn(`flex items-start gap-3`)}
              >
                <Phone className={cn(`text-primary-500 mt-0.5 h-4 w-4`)} />

                <span className={cn(`text-foreground/70 text-sm`)}>
                  +91 {PLATFORM_PHONE_NO}
                </span>
              </a>

              <a
                href={`mailto:${PLATFORM_EMAIL}`}
                className={cn(`flex items-start gap-3`)}
              >
                <Mail className={cn(`text-primary-500 mt-0.5 h-4 w-4`)} />

                <span className={cn(`text-foreground/70 text-sm`)}>
                  {PLATFORM_EMAIL}
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div
          className={cn(
            `border-primary-500/10 flex flex-col gap-3 border-t py-6 text-center sm:flex-row sm:justify-between sm:text-left`,
          )}
        >
          <div>
            <p className={cn(`text-foreground/50 text-sm`)}>
              © {new Date().getFullYear()} Green Volt Energy. All rights
              reserved.
            </p>
          </div>

          <div>
            <p className={cn(`text-foreground/50 text-sm`)}>
              Developed by{" "}
              <a href="https://indiglobe.in" className={cn(`underline`)}>
                Indiglobe
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
