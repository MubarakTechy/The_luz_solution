
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Head, Photo, Cta } from "@/components/ui";

const ease = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.13 },
  },
};

const values = [
  {
    number: "01",
    title: "Technical precision",
    description:
      "We pay attention to installation details, equipment positioning, electrical connections, copper piping and drainage.",
  },
  {
    number: "02",
    title: "Clear communication",
    description:
      "We explain the problem, discuss practical solutions and help customers understand the work being recommended.",
  },
  {
    number: "03",
    title: "Responsible workmanship",
    description:
      "We approach every project with care, check our work and test completed installations and repairs.",
  },
  {
    number: "04",
    title: "Customer-focused service",
    description:
      "We consider the building, the customer's needs and the intended use of the space before recommending a solution.",
  },
];

const services = [
  {
    number: "01",
    title: "Air conditioning",
    text: "Installation, maintenance, servicing and troubleshooting for residential and commercial cooling systems.",
  },
  {
    number: "02",
    title: "Electrical services",
    text: "Electrical installations, connections and technical support for homes and business premises.",
  },
  {
    number: "03",
    title: "Solar solutions",
    text: "Solar installation and related power solutions designed around practical energy requirements.",
  },
  {
    number: "04",
    title: "Plumbing services",
    text: "Plumbing installations, repairs and maintenance to support functional building systems.",
  },
];

const process = [
  {
    number: "01",
    title: "Understand",
    text: "We listen to your needs and understand the problem or project requirements.",
  },
  {
    number: "02",
    title: "Assess",
    text: "We assess the situation and identify the most suitable way forward.",
  },
  {
    number: "03",
    title: "Recommend",
    text: "We explain the proposed work and provide the relevant quotation.",
  },
  {
    number: "04",
    title: "Deliver",
    text: "Our team carries out the agreed work with attention to detail.",
  },
  {
    number: "05",
    title: "Test",
    text: "We check the completed work and confirm that the system operates as expected.",
  },
];

function Reveal({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function AboutContent() {
  return (
    <>
      {/* <Head
        title="About The Luz Solutions"
        text="Technical expertise. Thoughtful service. Solutions built around your space."
        crumbs={[["About", "/about"]]}
      /> */}

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-navy text-white">
        <div className="absolute inset-0 -z-20">
          <Photo
            name="split-lounge"
            alt="Air conditioning installation"
            className="h-full min-h-[620px] w-full object-cover"
          />
        </div>

        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/90 to-navy/35" />

        <div className="wrap flex min-h-[620px] items-center py-24">
          <div className="max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="tag text-amber"
            >
              ABOUT THE LUZ SOLUTIONS
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.15, ease }}
              className="mt-6"
            >
              Comfort starts with
              <br />
              <span className="text-amber">the right expertise.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-7 max-w-xl text-lg leading-relaxed text-white/80 md:text-xl"
            >
              We provide air conditioning and technical services
              designed to make homes and commercial spaces more
              comfortable, functional and reliable.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="mt-9 flex flex-wrap gap-4"
            >
              <Link href="/contact" className="btn pri">
                Talk to our team
              </Link>

              <Link href="/services" className="btn alt">
                Explore our services
              </Link>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="absolute bottom-0 left-0 h-1 w-full origin-left bg-amber"
        />
      </section>

      {/* INTRODUCTION */}
      <section className="sec overflow-hidden">
        <div className="wrap grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <div>
              <p className="tag">Who we are</p>

              <h2 className="mt-4">
                More than cooling.
                <br />
                <span className="font-serif italic text-amber">
                  Complete technical solutions.
                </span>
              </h2>

              <div className="mt-7 space-y-5 text-lg leading-relaxed opacity-80">
                <p>
                  The Luz Solutions is an HVAC and technical services
                  company based in Wuse 2, Abuja. We work with
                  homeowners, businesses and property owners who need
                  dependable technical support for their spaces.
                </p>

                <p>
                  Our core work focuses on air conditioning
                  installation, servicing and repairs. We also provide
                  electrical, plumbing and solar services to support
                  the wider needs of residential and commercial
                  properties.
                </p>

                <p>
                  We believe good technical work is not just about
                  getting equipment running. It is about understanding
                  the environment, paying attention to the details
                  and delivering a solution that makes sense.
                </p>
              </div>

              <Link href="/contact" className="btn alt mt-8">
                Get in touch
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="relative">
              <Photo
                name="outdoor-hisense"
                alt="Air conditioning outdoor condenser installation"
                className="aspect-[4/5] w-full rounded-3xl"
              />

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="absolute -bottom-6 -left-4 max-w-[260px] rounded-2xl bg-amber p-6 text-navy shadow-xl md:-left-8"
              >
                <p className="text-sm font-bold uppercase tracking-widest">
                  Our approach
                </p>
                <p className="mt-2 text-xl font-bold">
                  Understand the job. Do it properly. Test the result.
                </p>
              </motion.div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* MISSION AND PHILOSOPHY */}
      <section className="bg-navy py-24 text-white">
        <div className="wrap grid gap-12 md:grid-cols-2">
          <Reveal>
            <p className="tag text-amber">Our mission</p>
            <h2 className="mt-4">
              Making spaces more comfortable and functional.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
              Our mission is to provide practical HVAC and technical
              services that help homes and businesses operate
              comfortably and efficiently through careful work and
              thoughtful recommendations.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="tag text-amber">Our philosophy</p>
            <h2 className="mt-4">Every detail matters.</h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
              From selecting the right equipment to checking
              connections, drainage and system performance, we believe
              the quality of a job is reflected in the details that
              people may not immediately see.
            </p>
          </Reveal>
        </div>
      </section>

      {/* OUR VALUES */}
      <section className="sec overflow-hidden">
        <div className="wrap">
          <Reveal>
            <p className="tag">What guides us</p>
            <h2 className="mt-4 max-w-2xl">
              The standards behind the work.
            </h2>
            <p className="mt-5 max-w-2xl text-lg opacity-70">
              The way we approach a project matters just as much as
              the final result.
            </p>
          </Reveal>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="mt-12 grid gap-5 md:grid-cols-2"
          >
            {values.map((item) => (
              <motion.article
                key={item.number}
                variants={fadeUp}
                whileHover={{ y: -5 }}
                className="rounded-3xl border border-navy/10 bg-mist p-8 transition-shadow hover:shadow-xl"
              >
                <p className="text-sm font-bold tracking-widest text-amber">
                  {item.number}
                </p>
                <h3 className="mt-5 text-2xl">{item.title}</h3>
                <p className="mt-4 leading-relaxed opacity-70">
                  {item.description}
                </p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="overflow-hidden bg-mist sec">
        <div className="wrap">
          <Reveal>
            <p className="tag">What we do</p>
            <h2 className="mt-4 max-w-2xl">
              Technical services for the spaces that matter.
            </h2>
            <p className="mt-5 max-w-2xl text-lg opacity-70">
              Our services cover essential building systems, with
              particular expertise in air conditioning and cooling.
            </p>
          </Reveal>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-12 grid gap-0 md:grid-cols-2"
          >
            {services.map((service) => (
              <motion.article
                variants={fadeUp}
                key={service.number}
                className="border-t border-navy/15 py-8 md:px-7"
              >
                <p className="text-sm font-bold tracking-widest text-amber">
                  {service.number}
                </p>
                <h3 className="mt-4 text-2xl">{service.title}</h3>
                <p className="mt-3 max-w-md leading-relaxed opacity-70">
                  {service.text}
                </p>
                <Link
                  href="/services"
                  className="mt-5 inline-block font-bold underline decoration-amber decoration-2 underline-offset-4"
                >
                  Explore services
                </Link>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* PROCESS */}
      {/* <section className="sec overflow-hidden">
        <div className="wrap">
          <Reveal>
            <p className="tag">How we work</p>
            <h2 className="mt-4 max-w-2xl">
              A clear process from the first conversation to completion.
            </h2>
          </Reveal>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-5"
          >
            {process.map((item) => (
              <motion.div
                key={item.number}
                variants={fadeUp}
                className="relative border-t-2 border-amber pt-6"
              >
                <span className="text-4xl font-extrabold text-amber">
                  {item.number}
                </span>
                <h3 className="mt-5 text-xl">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed opacity-70">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section> */}

      {/* BRAND STATEMENT */}
      <section className="overflow-hidden bg-navy text-white">
        <div className="grid lg:grid-cols-2">
          <Reveal className="min-h-[400px]">
            <Photo
              name="Havc55"
              alt="Ceiling cassette air conditioning system"
              className="h-full min-h-[400px] w-full"
            />
          </Reveal>

          <div className="flex items-center px-7 py-20 md:px-16">
            <Reveal>
              <p className="tag text-amber">Our commitment</p>
              <h2 className="mt-5">
                Good work should be felt long after the job is done.
              </h2>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/70">
                Whether it is a new AC installation, a system that
                needs attention or a wider technical project, we
                approach the work with care and a focus on the
                customer's needs.
              </p>
              <Link href="/contact" className="btn pri mt-8">
                Discuss your project
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section className="sec">
        <div className="wrap grid items-center gap-10 md:grid-cols-2">
          <Reveal>
            <p className="tag">Where to find us</p>
            <h2 className="mt-4">Based in Abuja.</h2>
            <p className="mt-5 text-lg leading-relaxed opacity-70">
              We serve residential and commercial customers across
              Abuja. Get in touch to discuss your location and the
              technical support you need.
            </p>
            <Link href="/contact" className="btn alt mt-7">
              Contact our team
            </Link>
          </Reveal>

          <Reveal delay={0.15}>
            <Photo
              name="Hvac66"
              alt="Air conditioning in a professional indoor space"
              className="aspect-[4/3] w-full rounded-3xl"
            />
          </Reveal>
        </div>
      </section>

      {/* FINAL CTA */}
      <Cta />
    </>
  );
}
