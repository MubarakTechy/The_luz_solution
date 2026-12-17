
import "@fontsource-variable/manrope";
import "./globals.css";
import Link from "next/link";
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  Instagram,
  Facebook,
  Linkedin,
  Youtube,
  ArrowUpRight,
  ChevronRight,
} from "lucide-react";

import Nav from "@/components/Nav";
import { Ld } from "@/components/ui";
import { biz, SITE, services } from "@/lib/data";

export const metadata = {
  metadataBase: new URL(SITE),
};

const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

// Replace these placeholder URLs with your actual social media profiles.
const socials = [
  {
    name: "Instagram",
    href: "https://instagram.com/yourusername",
    Icon: Instagram,
  },
  {
    name: "Facebook",
    href: "https://facebook.com/yourusername",
    Icon: Facebook,
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/company/yourusername",
    Icon: Linkedin,
  },
  {
    name: "YouTube",
    href: "https://youtube.com/@yourusername",
    Icon: Youtube,
  },
];

const footerLinks = [
  ["About us", "/about"],
  ["Our projects", "/projects"],
  ["Our blog", "/blog"],
  ["FAQs", "/faq"],
  ["Contact us", "/contact"],
];

const legalLinks = [
  ["Privacy policy", "/privacy-policy"],
  ["Terms & conditions", "/terms-and-conditions"],
];

export default function Layout({ children }) {
  return (
    <html lang="en-NG">
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only"
        >
          Skip to content
        </a>

        {/* Top information bar */}
        <div className="bg-[#071426] text-white">
          <div className="wrap flex flex-wrap items-center justify-between gap-3 py-2.5 text-xs sm:text-sm">
            <a
              href={biz.tel}
              className="flex items-center gap-2 transition hover:text-amber"
            >
              <Phone size={14} className="text-amber" />
              {biz.phone}
            </a>

            <div className="flex items-center gap-2 text-white/75">
              <MapPin size={14} className="text-amber" />
              <span>Wuse 2, Abuja, Nigeria</span>
            </div>
          </div>
        </div>

        <Nav />

        <main id="main">{children}</main>

        {/* Professional HVAC footer */}
        <footer className="relative overflow-hidden border-t-4 border-amber bg-[#071426] text-white">

          {/* Decorative background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-amber/5 blur-3xl"
          />

          <div className="wrap relative">

            {/* Main footer CTA */}
            <div className="border-b border-white/10 py-14 md:py-16">
              <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
                <div className="max-w-2xl">
                  <span className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-amber">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber" />
                    Reliable HVAC solutions
                  </span>

                  <h2 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl md:text-5xl">
                    Need professional
                    <span className="text-amber"> HVAC services?</span>
                  </h2>

                  <p className="mt-4 max-w-xl text-sm leading-7 text-white/60 sm:text-base">
                    From air conditioning installation and repairs to
                    electrical, plumbing and solar solutions, we are ready
                    to help with your next project.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={biz.wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-amber px-6 py-3.5 text-sm font-bold text-[#071426] transition hover:-translate-y-1 hover:bg-white"
                  >
                    <MessageCircle size={18} />
                    WhatsApp us
                    <ArrowUpRight size={16} />
                  </a>

                  <a
                    href={biz.tel}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 px-6 py-3.5 text-sm font-bold text-white transition hover:-translate-y-1 hover:border-amber hover:text-amber"
                  >
                    <Phone size={17} />
                    Call us
                  </a>
                </div>
              </div>
            </div>

            {/* Footer columns */}
            <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-4">

              {/* Company information */}
              <div>
                <Link
                  href="/"
                  className="inline-block text-2xl font-extrabold tracking-tight"
                >
                  {biz.name}
                  <span className="text-amber">.</span>
                </Link>

                <p className="mt-5 max-w-xs text-sm leading-7 text-white/60">
                  Your trusted partner for air conditioning,
                  HVAC and technical services in Abuja.
                  We help homes and businesses stay comfortable
                  with dependable technical solutions.
                </p>

                <div className="mt-6 flex items-center gap-3">
                  {socials.map(({ name, href, Icon }) => (
                    <a
                      key={name}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={name}
                      title={name}
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white/70 transition hover:border-amber hover:bg-amber hover:text-[#071426]"
                    >
                      <Icon size={18} />
                    </a>
                  ))}
                </div>
              </div>

              {/* Services */}
              <div>
                <h3 className="mb-6 text-sm font-extrabold uppercase tracking-widest text-white">
                  Our services
                </h3>

                <ul className="space-y-3">
                  {services.map((service) => (
                    <li key={service.slug}>
                      <Link
                        href={"/services/" + service.slug}
                        className="group flex items-center gap-2 text-sm text-white/60 transition hover:text-amber"
                      >
                        <ChevronRight
                          size={14}
                          className="text-amber transition group-hover:translate-x-1"
                        />
                        {service.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quick links */}
              <div>
                <h3 className="mb-6 text-sm font-extrabold uppercase tracking-widest text-white">
                  Quick links
                </h3>

                <ul className="space-y-3">
                  {footerLinks.map(([name, href]) => (
                    <li key={href}>
                      <Link
                        href={href}
                        className="group flex items-center gap-2 text-sm text-white/60 transition hover:text-amber"
                      >
                        <ChevronRight
                          size={14}
                          className="text-amber transition group-hover:translate-x-1"
                        />
                        {name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact details */}
              <div>
                <h3 className="mb-6 text-sm font-extrabold uppercase tracking-widest text-white">
                  Get in touch
                </h3>

                <div className="space-y-5">

                  <div className="flex items-start gap-3">
                    <MapPin
                      size={19}
                      className="mt-1 shrink-0 text-amber"
                    />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-white/40">
                        Our location
                      </p>
                      <p className="mt-1 text-sm leading-6 text-white/70">
                        {biz.address}
                      </p>
                    </div>
                  </div>

                  <a
                    href={biz.tel}
                    className="group flex items-start gap-3"
                  >
                    <Phone
                      size={18}
                      className="mt-1 shrink-0 text-amber"
                    />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-white/40">
                        Call us
                      </p>
                      <p className="mt-1 text-sm text-white/70 transition group-hover:text-amber">
                        {biz.phone}
                      </p>
                    </div>
                  </a>

                  <a
                    href={biz.wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-3"
                  >
                    <MessageCircle
                      size={19}
                      className="mt-1 shrink-0 text-amber"
                    />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-white/40">
                        WhatsApp
                      </p>
                      <p className="mt-1 text-sm text-white/70 transition group-hover:text-amber">
                        Chat with our team
                      </p>
                    </div>
                  </a>

                  <div className="flex items-start gap-3">
                    <Clock
                      size={19}
                      className="mt-1 shrink-0 text-amber"
                    />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-white/40">
                        Working hours
                      </p>
                      <div className="mt-1 space-y-1 text-sm text-white/70">
                        {biz.hours.map((hour) => (
                          <p key={hour}>{hour}</p>
                        ))}
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>

            {/* Bottom footer */}
            <div className="flex flex-col gap-5 border-t border-white/10 py-7 text-xs text-white/45 md:flex-row md:items-center md:justify-between">

              <p>
                © {new Date().getFullYear()} {biz.name}.
                All rights reserved.
              </p>

              <div className="flex flex-wrap gap-x-6 gap-y-3">
                {legalLinks.map(([name, href]) => (
                  <Link
                    key={href}
                    href={href}
                    className="transition hover:text-amber"
                  >
                    {name}
                  </Link>
                ))}
              </div>

              <a
                href="#main"
                className="inline-flex items-center gap-2 transition hover:text-amber"
              >
                Back to top
                <ArrowUpRight size={14} />
              </a>
            </div>

          </div>
        </footer>

        {/* Floating contact buttons */}
        <div className="fixed bottom-5 right-4 z-40 flex flex-col items-center gap-3 sm:bottom-6 sm:right-6">

          <a
            href={biz.tel}
            aria-label="Call The Luz Solutions"
            title="Call us"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-[#071426] text-white shadow-xl transition hover:scale-110 hover:bg-amber hover:text-[#071426]"
          >
            <Phone size={21} />
          </a>

          <a
            href={biz.wa}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with The Luz Solutions on WhatsApp"
            title="Chat on WhatsApp"
            className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition hover:scale-110 hover:bg-[#1ebe5d]"
          >
            <MessageCircle size={26} />
          </a>

        </div>

        {/* Existing SEO structured data */}
        <Ld
          data={{
            "@graph": [
              {
                "@type": ["HVACBusiness", "Organization"],
                "@id": SITE + "/#business",
                name: biz.name,
                url: SITE,
                logo: SITE + "/img/logo.webp",
                image: SITE + "/img/cassette.webp",
                telephone: "+2349020471432",
                areaServed: biz.areas,
                address: {
                  "@type": "PostalAddress",
                  streetAddress: "Adetokunbo Ademola Crescent, Wuse 2",
                  addressLocality: "Abuja",
                  addressRegion: "FCT",
                  addressCountry: "NG",
                },
                openingHoursSpecification: [
                  {
                    "@type": "OpeningHoursSpecification",
                    dayOfWeek: days,
                    opens: "08:00",
                    closes: "18:00",
                  },
                  {
                    "@type": "OpeningHoursSpecification",
                    dayOfWeek: "Sunday",
                    opens: "10:00",
                    closes: "18:00",
                  },
                ],
              },
              {
                "@type": "WebSite",
                name: biz.name,
                url: SITE,
              },
            ],
          }}
        />

      </body>
    </html>
  );
}
