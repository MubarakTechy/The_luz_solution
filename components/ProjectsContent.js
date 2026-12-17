
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  ArrowUpRight,
} from "lucide-react";

import { Head, Photo, Cta } from "@/components/ui";
import { projects } from "@/lib/data";

const categories = [
  {
    name: "Indoor units",
    title: "Indoor AC Installations",
    description:
      "Explore indoor air conditioning units for residential and commercial spaces. Every installation requires attention to placement, airflow and the finishing details.",
    number: "01",
  },
  {
    name: "Outdoor units",
    title: "Outdoor AC Systems",
    description:
      "A look at outdoor air conditioning units and condenser installations, with attention to positioning, ventilation and installation quality.",
    number: "02",
  },
  {
    name: "Ceiling cassette",
    title: "Ceiling Cassette Systems",
    description:
      "Explore ceiling cassette air conditioning systems, an option for offices, commercial interiors and spaces requiring discreet ceiling-mounted cooling.",
    number: "03",
  },
  
];

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

function Counter({ value, suffix = "" }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let frame;
    let startTime;
    const duration = 1400;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;

      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);

      setCount(Math.floor(eased * value));

      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      }
    };

    frame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frame);
  }, [value]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

function Reveal({ children, className = "" }) {
  return (
    <motion.div
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function ProjectsContent() {
  const [selected, setSelected] = useState(null);

  const [activeCategory, setActiveCategory] = useState("All");

  const allProjects = projects.map(([name, alt, category]) => ({
    name,
    alt,
    category,
  }));

  const visibleProjects =
    activeCategory === "All"
      ? allProjects
      : allProjects.filter((project) => project.category === activeCategory);

  const currentProject = selected === null ? null : visibleProjects[selected];

  const openImage = (project) => {
    const index = visibleProjects.findIndex(
      (item) => item.name === project.name
    );
    setSelected(index);
  };

  const nextImage = () => {
    setSelected((previous) =>
      previous === visibleProjects.length - 1 ? 0 : previous + 1
    );
  };

  const previousImage = () => {
    setSelected((previous) =>
      previous === 0 ? visibleProjects.length - 1 : previous - 1
    );
  };

  useEffect(() => {
    if (selected === null) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSelected(null);
      if (event.key === "ArrowRight") nextImage();
      if (event.key === "ArrowLeft") previousImage();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selected, visibleProjects.length]);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-navy py-20 text-white md:py-28">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.3 }}
          className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-amber/10 blur-3xl"
        />

        <div className="wrap relative">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="max-w-4xl"
          >
            <motion.p
              variants={reveal}
              className="text-sm font-semibold uppercase tracking-[0.25em] text-amber"
            >
              THE LUZ SOLUTIONS / OUR PORTFOLIO
            </motion.p>

            <motion.h1
              variants={reveal}
              className="mt-7 text-5xl font-bold leading-[1.1] tracking-tight md:text-7xl"
            >
              Our Work.
              <br />
              <span className="text-amber">Our Craft.</span>
            </motion.h1>

            <motion.p
              variants={reveal}
              className="mt-7 max-w-2xl text-base leading-8 text-white/65 md:text-lg"
            >
              A closer look at air conditioning installations and HVAC
              systems handled by The Luz Solutions. Explore our work and
              discover the details behind every installation.
            </motion.p>

            <motion.div variants={reveal} className="mt-9 flex flex-wrap gap-4">
              <Link href="/contact" className="btn pri">
                Start a Project
              </Link>

              <Link href="/services" className="btn alt">
                Explore Our Services
              </Link>
            </motion.div>
          </motion.div>

          {/* ANIMATED COUNTERS */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-16 grid grid-cols-2 gap-8 border-t border-white/15 pt-8 md:grid-cols-3"
          >
            <div>
              <p className="text-4xl font-bold">
                <Counter value={allProjects.length} suffix="+" />
              </p>
              <p className="mt-2 text-sm text-white/50">Portfolio images</p>
            </div>

            <div>
              <p className="text-4xl font-bold">
                <Counter value={categories.length} />
              </p>
              <p className="mt-2 text-sm text-white/50">Project categories</p>
            </div>

            <div className="col-span-2 md:col-span-1">
              <p className="text-4xl font-bold">Abuja</p>
              <p className="mt-2 text-sm text-white/50">Our location</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="wrap py-16 md:py-20">
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-widest text-amber">
              QUALITY IN EVERY DETAIL
            </p>

            <h2 className="mt-5 text-3xl font-bold tracking-tight md:text-5xl">
              More Than Equipment.
              <br />
              <span className="text-gray-400">It's About How It's Done.</span>
            </h2>

            <p className="mt-6 max-w-2xl leading-8 text-gray-600">
              An air conditioning installation is about more than the unit
              itself. Positioning, piping, connections and finishing all
              matter. Browse our HVAC portfolio to see the different systems
              featured in our work.
            </p>
          </div>
        </Reveal>
      </section>

      {/* FILTERS */}
      <section className="wrap pb-8">
        <div className="flex flex-wrap gap-3">
          {["All", ...categories.map((category) => category.name)].map(
            (category) => (
              <button
                key={category}
                onClick={() => {
                  setActiveCategory(category);
                  setSelected(null);
                }}
                className={`rounded-full border px-5 py-3 text-sm font-semibold transition duration-300 ${
                  activeCategory === category
                    ? "border-navy bg-navy text-white"
                    : "border-gray-200 bg-white text-gray-600 hover:border-navy hover:text-navy"
                }`}
              >
                {category === "All" ? "All Projects" : category}
              </button>
            )
          )}
        </div>
      </section>

      {/* PROJECT GALLERY */}
      {categories.map((category) => {
        const categoryProjects = visibleProjects.filter(
          (project) => project.category === category.name
        );

        if (!categoryProjects.length) return null;

        return (
          <section
            key={category.name}
            className="overflow-hidden py-12 md:py-16"
          >
            <div className="wrap">
              <Reveal>
                <div className="mb-9 flex flex-col justify-between gap-4 md:flex-row md:items-end">
                  <div>
                    <p className="text-sm font-bold uppercase tracking-widest text-amber">
                      {category.number} / {category.name}
                    </p>

                    <h2 className="mt-3 text-2xl font-bold tracking-tight md:text-4xl">
                      {category.title}
                    </h2>

                    <p className="mt-4 max-w-2xl leading-7 text-gray-600">
                      {category.description}
                    </p>
                  </div>

                  <p className="text-sm text-gray-500">
                    {categoryProjects.length} images
                  </p>
                </div>
              </Reveal>

              <motion.div
                variants={stagger}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.08 }}
                className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
              >
                {categoryProjects.map((project, index) => (
                  <motion.figure
                    key={`${project.name}-${index}`}
                    variants={reveal}
                    whileHover={{ y: -7 }}
                    className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl"
                  >
                    <button
                      type="button"
                      onClick={() => openImage(project)}
                      className="relative block w-full cursor-zoom-in overflow-hidden bg-gray-100 text-left"
                      aria-label={`View ${project.alt}`}
                    >
                      <motion.div
                        whileHover={{ scale: 1.06 }}
                        transition={{ duration: 0.6 }}
                      >
                        <Photo name={project.name} alt={project.alt} />
                      </motion.div>

                      <div className="absolute inset-0 flex items-center justify-center bg-navy/0 transition duration-300 group-hover:bg-navy/40">
                        <span className="flex h-12 w-12 translate-y-3 items-center justify-center rounded-full bg-white text-navy opacity-0 shadow-lg transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                          <Maximize2 size={19} />
                        </span>
                      </div>
                    </button>

                    <figcaption className="p-5">
                      <p className="text-xs font-bold uppercase tracking-widest text-amber">
                        {category.name}
                      </p>

                      <h3 className="mt-2 font-semibold leading-6">
                        {project.alt}
                      </h3>

                      <button
                        type="button"
                        onClick={() => openImage(project)}
                        className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-navy transition hover:gap-3"
                      >
                        View image <ArrowUpRight size={16} />
                      </button>
                    </figcaption>
                  </motion.figure>
                ))}
              </motion.div>
            </div>
          </section>
        );
      })}

      {/* EMPTY STATE */}
      {visibleProjects.length === 0 && (
        <div className="wrap py-20 text-center">
          <p className="text-gray-500">No images found in this category yet.</p>
        </div>
      )}

      {/* IMAGE LIGHTBOX */}
      <AnimatePresence>
        {currentProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 md:p-10"
            role="dialog"
            aria-modal="true"
            aria-label="Project image viewer"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="absolute right-5 top-5 z-20 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20"
              aria-label="Close image viewer"
            >
              <X size={24} />
            </button>

            {visibleProjects.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    previousImage();
                  }}
                  className="absolute left-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20 md:left-8"
                  aria-label="Previous image"
                >
                  <ChevronLeft size={28} />
                </button>

                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    nextImage();
                  }}
                  className="absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20 md:right-8"
                  aria-label="Next image"
                >
                  <ChevronRight size={28} />
                </button>
              </>
            )}

            <motion.div
              key={currentProject.name}
              initial={{ opacity: 0, scale: 0.94, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-5xl"
            >
              <div className="max-h-[75vh] overflow-hidden rounded-xl">
                <Photo
                  name={currentProject.name}
                  alt={currentProject.alt}
                />
              </div>

              <div className="mt-5 flex flex-col justify-between gap-3 text-white sm:flex-row sm:items-center">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-amber">
                    {currentProject.category}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold">
                    {currentProject.alt}
                  </h3>
                </div>

                <p className="text-sm text-white/50">
                  {selected + 1} / {visibleProjects.length}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SEO CONTENT */}
      <section className="wrap py-16 md:py-24">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <Reveal>
            <p className="text-sm font-bold uppercase tracking-widest text-amber">
              HVAC SERVICES IN ABUJA
            </p>

            <h2 className="mt-5 text-3xl font-bold leading-tight md:text-4xl">
              Need Professional AC Installation in Abuja?
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              The Luz Solutions provides air conditioning installation,
              maintenance and repair services in Abuja. Our technical
              services also include copper piping, electrical work,
              plumbing and solar solutions.
            </p>

            <p className="mt-4 leading-8 text-gray-600">
              Whether you need a split AC system for your home or a ceiling
              cassette system for a commercial space, contact our team to
              discuss your requirements.
            </p>

            <Link href="/services" className="btn pri mt-7 inline-flex">
              Explore Our Services
            </Link>
          </Reveal>

          <Reveal>
            <div className="rounded-3xl bg-navy p-8 text-white md:p-12">
              <p className="text-sm font-bold uppercase tracking-widest text-amber">
                THE LUZ SOLUTIONS
              </p>

              <h3 className="mt-6 text-3xl font-bold leading-snug">
                Comfort begins with the details.
              </h3>

              <p className="mt-5 leading-8 text-white/65">
                Have an installation or maintenance project in mind?
                Let's discuss the right solution for your space.
              </p>

              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-3 font-semibold text-amber transition hover:gap-5"
              >
                Start a Conversation <span>→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <Cta />
    </>
  );
}
