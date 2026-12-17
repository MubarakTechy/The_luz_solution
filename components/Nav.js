
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { services } from "@/lib/data";

const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Services", "/services"],
  ["Projects", "/projects"],
 
  ["Contact", "/contact"],
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState(false);
  const path = usePathname();

  // Close menus when navigating
  useEffect(() => {
    setOpen(false);
    setDrop(false);
  }, [path]);

  // Close menus with Escape key
  useEffect(() => {
    if (!open) return;

    const closeOnEscape = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        setDrop(false);
      }
    };

    window.addEventListener("keydown", closeOnEscape);

    return () => {
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  // Desktop dropdown animation
  const dropdownVariants = {
    closed: {
      opacity: 0,
      y: -10,
      scale: 0.97,
      transition: { duration: 0.15 },
    },
    open: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.25,
        ease: "easeOut",
      },
    },
  };

  // Mobile menu animation
  const menuVariants = {
    closed: {
      opacity: 0,
      y: -15,
      transition: { duration: 0.2 },
    },
    open: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.3,
        staggerChildren: 0.06,
      },
    },
  };

  const linkVariants = {
    closed: {
      opacity: 0,
      y: 10,
    },
    open: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.25 },
    },
  };

  return (
    <header className="sticky top-0 z-50 border-b border-navy/10 bg-white/95 backdrop-blur-xl">

      <div className="wrap flex items-center justify-between py-2">

        {/* Logo */}
        <Link href="/" aria-label="The Luz Solutions home">
          <Image
            src="/img/logo.webp"
            alt="The Luz Solutions"
            width={76}
            height={76}
            className="h-[4.5rem] w-auto"
            priority
          />
        </Link>

        {/* Mobile Menu Button */}
        <button
          className="relative z-50 flex h-11 w-11 items-center justify-center rounded-xl transition-colors hover:bg-mist lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={open ? "close" : "menu"}
              initial={{
                opacity: 0,
                rotate: -90,
                scale: 0.7,
              }}
              animate={{
                opacity: 1,
                rotate: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                rotate: 90,
                scale: 0.7,
              }}
              transition={{ duration: 0.18 }}
              className="flex"
            >
              {open ? <X size={25} /> : <Menu size={25} />}
            </motion.span>
          </AnimatePresence>
        </button>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {links.map(([name, href]) => {
            const isServices = href === "/services";

            const isActive =
              path === href || path.startsWith(href + "/");

            return (
              <div
                key={href}
                className="relative"
                onMouseEnter={() => {
                  if (isServices) setDrop(true);
                }}
                onMouseLeave={() => {
                  if (isServices) setDrop(false);
                }}
              >
                <div className="flex items-center">

                  <Link
                    href={href}
                    aria-current={isActive ? "page" : undefined}
                    className="relative block px-3 py-4 font-semibold transition-colors hover:text-amber aria-[current=page]:text-amber"
                  >
                    {name}

                    {isActive && (
                      <motion.span
                        layoutId="nav-indicator"
                        className="absolute bottom-1 left-3 right-3 h-[3px] rounded-full bg-amber"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                      />
                    )}
                  </Link>

                  {isServices && (
                    <button
                      aria-label="Toggle services dropdown"
                      aria-expanded={drop}
                      onClick={() => setDrop(!drop)}
                      className="rounded-lg p-2 transition-colors hover:bg-mist"
                    >
                      <motion.span
                        animate={{
                          rotate: drop ? 180 : 0,
                        }}
                        transition={{ duration: 0.2 }}
                        className="flex"
                      >
                        <ChevronDown size={16} />
                      </motion.span>
                    </button>
                  )}

                </div>

                {/* Desktop Services Dropdown */}
                {isServices && (
                  <AnimatePresence>
                    {drop && (
                      <motion.ul
                        initial="closed"
                        animate="open"
                        exit="closed"
                        variants={dropdownVariants}
                        className="absolute left-0 top-full z-50 mt-2 w-72 rounded-2xl border border-navy/10 bg-white p-2 shadow-2xl"
                      >
                        {services.map((service) => (
                          <li key={service.slug}>
                            <Link
                              href={`/services/${service.slug}`}
                              className="block rounded-xl px-4 py-3 text-sm font-medium transition-all hover:bg-mist hover:pl-6 hover:text-amber"
                            >
                              {service.name}
                            </Link>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                )}

              </div>
            );
          })}

          {/* Desktop CTA */}
          <Link
            href="/contact"
            className="btn pri ml-4"
          >
            Request a quote
          </Link>
        </nav>

      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial="closed"
            animate="open"
            exit="closed"
            variants={menuVariants}
            aria-label="Mobile navigation"
            className="absolute left-0 top-full w-full border-b border-navy/10 bg-white shadow-xl lg:hidden"
          >
            <div className="wrap flex flex-col gap-1 py-4">

              {links.map(([name, href]) => {
                const isServices = href === "/services";

                const isActive =
                  path === href || path.startsWith(href + "/");

                return (
                  <motion.div
                    key={href}
                    variants={linkVariants}
                    className="w-full"
                  >

                    <div className="flex items-center justify-between">

                      <Link
                        href={href}
                        className={`flex-1 rounded-xl px-4 py-3 font-semibold transition-colors hover:bg-mist ${
                          isActive ? "text-amber" : ""
                        }`}
                      >
                        {name}
                      </Link>

                      {isServices && (
                        <button
                          onClick={() => setDrop(!drop)}
                          aria-label="Toggle services"
                          aria-expanded={drop}
                          className="rounded-xl p-3 transition-colors hover:bg-mist"
                        >
                          <motion.span
                            animate={{
                              rotate: drop ? 180 : 0,
                            }}
                            transition={{ duration: 0.2 }}
                            className="flex"
                          >
                            <ChevronDown size={18} />
                          </motion.span>
                        </button>
                      )}

                    </div>

                    {/* Mobile Services Dropdown */}
                    {isServices && (
                      <AnimatePresence>
                        {drop && (
                          <motion.div
                            initial={{
                              height: 0,
                              opacity: 0,
                            }}
                            animate={{
                              height: "auto",
                              opacity: 1,
                            }}
                            exit={{
                              height: 0,
                              opacity: 0,
                            }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <div className="ml-4 border-l-2 border-amber/30 py-2 pl-4">

                              {services.map((service) => (
                                <Link
                                  key={service.slug}
                                  href={`/services/${service.slug}`}
                                  className="block rounded-lg px-3 py-3 text-sm text-navy/75 transition-colors hover:bg-mist hover:text-amber"
                                >
                                  {service.name}
                                </Link>
                              ))}

                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    )}

                  </motion.div>
                );
              })}

              {/* Mobile CTA */}
              <motion.div
                variants={linkVariants}
                className="pt-3"
              >
                <Link
                  href="/contact"
                  className="btn pri block w-full text-center"
                >
                  Request a quote
                </Link>
              </motion.div>

            </div>
          </motion.nav>
        )}
      </AnimatePresence>

    </header>
  );
}
