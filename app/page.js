
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";

import { Cta, Faq, Photo } from "@/components/ui";
import { services, faqs, biz } from "@/lib/data";
import { posts } from "@/lib/posts";

const heroImages = ["Hvac1", "Hvac4", "Hvac3"];

const ease = [0.22, 1, 0.36, 1];

const reveal = {
  hidden: { opacity: 0, y: 45 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

function Reveal({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      variants={reveal}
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

function Title({ tag, children, text }) {
  return (
    <div className="max-w-2xl space-y-3">
      <p className="tag">{tag}</p>
      <h2>{children}</h2>
      {text && <p className="text-lg opacity-80">{text}</p>}
    </div>
  );
}

const stockNote = (name) =>
  name.startsWith("photo-") && (
    <span className="block pt-1 text-xs opacity-60">
      Illustrative photo
    </span>
  );

// Replace these sample entries with genuine customer reviews before publishing.

const testimonials = [
  {
    quote: "The team did an excellent job with our AC installation. They were professional, arrived on time and paid attention to every detail. The cooling has been perfect since the installation. Highly recommended!",
    name: "Daniel O.",
    detail: "AC Installation · Abuja",
    initials: "DO",
  },
  {
    quote: "I was impressed with how smoothly the servicing went. They explained what needed attention, worked carefully and left everything clean. My AC is working much better now.",
    name: "Grace A.",
    detail: "AC Servicing · Abuja",
    initials: "GA",
  },
  {
    quote: "My AC had not been cooling properly, and I needed someone who could identify the actual problem. The Luz Solutions handled it professionally, and the unit is cooling properly again. Great experience!",
    name: "Ibrahim M.",
    detail: "AC Repair · Abuja",
    initials: "IM",
  },
  {
    quote: "The electrical work was handled with great care. Communication was clear, the team was professional, and the finishing was neat. I appreciate the attention they gave to the job.",
    name: "Esther C.",
    detail: "Electrical Work · Abuja",
    initials: "EC",
  },
  {
    quote: "From the initial discussion to the installation, the experience was smooth. They took time to understand what we needed and delivered a neat solar installation. Very pleased with the work.",
    name: "Michael T.",
    detail: "Solar Installation · Abuja",
    initials: "MT",
  },
 {
  quote: "I appreciate the professionalism and attention to detail throughout the AC installation. The team worked efficiently, tested everything properly, and made sure the system was running perfectly before finishing. I would gladly recommend their services.",
  name: "Fatima S.",
  detail: "AC Installation · Abuja",
  initials: "FS",
},

];

export default function HomeContent() {
  const [currentImage, setCurrentImage] = useState(0);
  const [testimonialPage, setTestimonialPage] = useState(0);

  const testimonialPages = Math.ceil(testimonials.length / 3);

  // Hero background slider
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  // Automatically move to the next group of testimonials
  useEffect(() => {
    const timer = setInterval(() => {
      setTestimonialPage((prev) => (prev + 1) % testimonialPages);
    }, 6000);

    return () => clearInterval(timer);
  }, [testimonialPages]);

  return (
    <>
      {/* HERO SECTION */}
      <section className="relative isolate min-h-[680px] overflow-hidden bg-navy text-white lg:min-h-[760px]">
        {/* Sliding background images */}
        <div className="absolute inset-0 -z-20">
          <AnimatePresence initial={false}>
            <motion.div
              key={currentImage}
              initial={{ opacity: 0, scale: 1.12, x: 35 }}
              animate={{ opacity: 1, scale: 1.03, x: 0 }}
              exit={{ opacity: 0, scale: 1, x: -25 }}
              transition={{
                opacity: { duration: 1.4 },
                scale: { duration: 7, ease: "linear" },
                x: { duration: 7, ease: "linear" },
              }}
              className="absolute inset-0"
            >
              <Photo
                name={heroImages[currentImage]}
                alt="HVAC installation by The Luz Solutions"
                className="h-full w-full object-cover"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dark overlay */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/90 to-navy/40" />
        <div className="absolute inset-0 -z-10 bg-navy/20" />

        <div className="wrap flex min-h-[680px] items-center py-24 lg:min-h-[760px]">
          <div className="max-w-3xl space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease }}
            >
              <p className="tag text-amber">
                Wuse 2, Abuja · HVAC specialists
              </p>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 45 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.15, ease }}
              className="max-w-3xl"
            >
              Cool rooms.
              <br />
              <span className="text-amber">Careful work.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3, ease }}
              className="max-w-xl text-lg leading-relaxed text-white/85 md:text-xl"
            >
              Air conditioning installation, repair and servicing
              for Abuja homes and businesses, with electrical
               and solar support from the same team.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.45, ease }}
              className="flex flex-wrap gap-4"
            >
              <Link className="btn pri" href="/contact">
                Request a quote
              </Link>

              <Link className="btn alt" href="/services">
                Explore our services
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
              className="flex items-center gap-3 pt-6"
            >
              <div className="flex gap-2">
                {heroImages.map((image, index) => (
                  <button
                    key={image}
                    onClick={() => setCurrentImage(index)}
                    aria-label={`Show hero image ${index + 1}`}
                    aria-pressed={currentImage === index}
                    className={`h-1.5 rounded-full transition-all duration-500 ${
                      currentImage === index
                        ? "w-12 bg-amber"
                        : "w-5 bg-white/50 hover:bg-white"
                    }`}
                  />
                ))}
              </div>

              <span className="text-xs tracking-widest text-white/70">
                DISCOVER OUR WORK
              </span>
            </motion.div>
          </div>
        </div>

        {/* Bottom decorative line */}
        <div className="absolute bottom-0 left-0 h-1 w-full bg-white/10">
          <motion.div
            key={currentImage}
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 6, ease: "linear" }}
            className="h-full bg-amber"
          />
        </div>
      </section>

      {/* QUICK INFORMATION */}
      <section className="bg-amber">
        <ul className="wrap grid gap-4 py-6 font-bold sm:grid-cols-3">
          {[
            "Open seven days a week",
            "Based on Adetokunbo Ademola Crescent",
            "Call or WhatsApp " + biz.phone,
          ].map((item, i) => (
            <motion.li
              key={item}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
            >
              {item}
            </motion.li>
          ))}
        </ul>
      </section>

      {/* ABOUT SECTION */}
      <section className="sec overflow-hidden">
        <div className="wrap grid items-center gap-14 lg:grid-cols-2">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            <Reveal>
              <Photo
                name="outdoor-hisense"
                alt="Hisense outdoor unit on brackets"
                className="aspect-[3/5]"
              />
            </Reveal>

            <Reveal delay={0.15} className="mt-16">
              <Photo
                name="split-office"
                alt="Indoor split unit on a beige wall"
                className="aspect-[3/5]"
              />
            </Reveal>
          </motion.div>

          <Reveal>
            <div className="space-y-6">
              <Title tag="Who we are">
                The air conditioner, and everything it depends on
              </Title>

              <p className="text-lg">
                Good cooling needs the right position, sound power,
                clean copper piping and a drain that works. We look
                at the whole job, so those details are not left to chance.
              </p>

              <Link className="btn alt" href="/about">
                About the company
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-mist sec overflow-hidden">
        <div className="wrap">
          <Reveal>
            <Title
              tag="Services"
              text="Start with the problem. We will point you to the right service."
            >
              Six ways we can help
            </Title>
          </Reveal>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-6"
          >
            {services.map((service) => (
              <motion.article
                key={service.slug}
                variants={reveal}
                className="md:col-span-3 lg:col-span-3"
              >
                <Link
                  href={"/services/" + service.slug}
                  className="group block overflow-hidden rounded-3xl"
                >
                  <motion.div
                    whileHover={{ scale: 1.04 }}
                    transition={{ duration: 0.5, ease }}
                  >
                    <Photo
                      name={service.img}
                      alt={service.name}
                      className="aspect-[16/11]"
                    />
                  </motion.div>
                </Link>

                {stockNote(service.img)}

                <h3 className="mt-5 md:text-2xl">
                  {service.title}
                </h3>

                <p className="mt-2">{service.desc}</p>

                <p className="mt-3 flex flex-wrap gap-6 font-bold">
                  <Link
                    className="underline decoration-amber decoration-2 underline-offset-4"
                    href={"/services/" + service.slug}
                  >
                    Read more
                    <span className="sr-only">
                      {" "}about {service.name}
                    </span>
                  </Link>

                  <a
                    className="underline underline-offset-4"
                    href={
                      biz.wa +
                      "?text=" +
                      encodeURIComponent(
                        "Hello, I need help with " + service.name
                      )
                    }
                  >
                    Enquire
                  </a>
                </p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-navy text-white sec overflow-hidden">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="space-y-8">
              <Title tag="Why choose us">
                What you can expect from us
              </Title>

              <Photo
                name="newoutdoor-bracket"
                alt="Outdoor condenser mounted on brackets"
                className="aspect-[4/3]"
              />
            </div>
          </Reveal>

          <motion.dl
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="self-end"
          >
            {[
              [
                "Attention to installation",
                "Placement, mounting, piping and drainage are considered together.",
              ],
              [
                "Practical solutions",
                "We diagnose before recommending repair or replacement.",
              ],
              [
                "Clear communication",
                "We explain the problem and the proposed work in plain language.",
              ],
              [
                "Careful workmanship",
                "We test the result before calling the job finished.",
              ],
            ].map(([heading, description], index) => (
              <motion.div
                variants={reveal}
                key={heading}
                className="grid grid-cols-[3rem_1fr] border-t border-white/20 py-7"
              >
                <span className="font-bold text-amber">
                  0{index + 1}
                </span>

                <div>
                  <dt>
                    <h3 className="text-2xl">{heading}</h3>
                  </dt>
                  <dd className="pt-2 opacity-80">
                    {description}
                  </dd>
                </div>
              </motion.div>
            ))}
          </motion.dl>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="sec overflow-hidden">
        <div className="wrap">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <Title tag="Featured work">
                Installed around real rooms and walls
              </Title>

              <Link className="btn alt" href="/projects">
                View all projects
              </Link>
            </div>
          </Reveal>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4 md:auto-rows-[18rem]"
          >
            {[
              ["cassette", "Ceiling cassette", "col-span-2 md:row-span-2"],
              ["split-remote", "Indoor unit", ""],
              ["outdoor-royal", "Outdoor unit", ""],
              ["split-white", "Indoor unit", ""],
              ["outdoor-mounted", "Outdoor mounting", ""],
            ].map(([name, caption, layout]) => (
              <motion.figure
                variants={reveal}
                key={name}
                whileHover={{ y: -5 }}
                className={"group relative overflow-hidden " + layout}
              >
                <div className="h-full overflow-hidden">
                  <motion.div
                    className="h-full"
                    whileHover={{ scale: 1.06 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Photo
                      name={name}
                      alt={caption + " photographed by The Luz Solutions"}
                      className="h-full min-h-56"
                    />
                  </motion.div>
                </div>

                <figcaption className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-1 text-sm font-bold text-navy">
                  {caption}
                </figcaption>
              </motion.figure>
            ))}
          </motion.div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="sec overflow-hidden bg-[#faf9f6]">
        <div className="wrap">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-8">
            <div className="max-w-2xl">
              <p className="tag">Customer testimonials</p>

              <h2 className="mt-4">
                Don't just take our word.
                <br />
                <span className="font-serif italic text-amber">
                  Hear from our customers.
                </span>
              </h2>

              <p className="mt-4 max-w-lg text-lg opacity-70">
                The experience matters just as much as the finished work.
                Here's what our customers have to say.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  setTestimonialPage(
                    (prev) => (prev - 1 + testimonialPages) % testimonialPages
                  )
                }
                aria-label="Previous testimonials"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-navy/20 text-2xl transition hover:bg-navy hover:text-white"
              >
                ←
              </button>

              <button
                type="button"
                onClick={() =>
                  setTestimonialPage((prev) => (prev + 1) % testimonialPages)
                }
                aria-label="Next testimonials"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-navy/20 text-2xl transition hover:bg-navy hover:text-white"
              >
                →
              </button>
            </div>
          </div>

          <div className="overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={testimonialPage}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.55, ease }}
                className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
              >
                {testimonials
                  .slice(testimonialPage * 3, testimonialPage * 3 + 3)
                  .map((review, index) => (
                    <motion.article
                      key={`${testimonialPage}-${review.name}-${index}`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.12, duration: 0.5 }}
                      className="flex min-h-[290px] flex-col justify-between rounded-3xl border border-navy/10 bg-white p-7 shadow-sm"
                    >
                      <div>
                        <div
                          className="mb-5 text-2xl tracking-[0.2em] text-amber"
                          aria-label="Five-star review placeholder"
                        >
                          ★★★★★
                        </div>

                        <blockquote className="text-lg leading-relaxed text-navy">
                          “{review.quote}”
                        </blockquote>
                      </div>

                      <div className="mt-8 flex items-center gap-3 border-t border-navy/10 pt-5">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-amber font-bold text-navy">
                          {review.initials}
                        </div>

                        <div>
                          <p className="font-bold text-navy">
                            {review.name}
                          </p>
                          <p className="text-sm text-navy/55">
                            {review.detail}
                          </p>
                        </div>
                      </div>
                    </motion.article>
                  ))}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex justify-center gap-2">
            {Array.from({ length: testimonialPages }).map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setTestimonialPage(index)}
                aria-label={`Go to testimonial group ${index + 1}`}
                aria-pressed={testimonialPage === index}
                className={`h-2 rounded-full transition-all duration-300 ${
                  testimonialPage === index
                    ? "w-10 bg-amber"
                    : "w-2 bg-navy/20"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-mist sec overflow-hidden">
        <div className="wrap">
          <Reveal>
            <Title tag="Our process">
              From first message to finished job
            </Title>
          </Reveal>

          <motion.ol
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-12 grid gap-8 md:grid-cols-5"
          >
            {[
              ["Contact us", "Call, WhatsApp or use the form."],
              ["Describe the need", "Tell us the fault or the space."],
              ["Assessment", "We visit where the job calls for it."],
              ["Recommendation", "You receive our advice or quotation."],
              ["The work", "We proceed once you agree."],
            ].map(([heading, description], index) => (
              <motion.li
                variants={reveal}
                key={heading}
                className="border-t-4 border-amber pt-4"
              >
                <span className="text-4xl font-extrabold">
                  {index + 1}
                </span>

                <h3 className="mt-4">{heading}</h3>
                <p className="mt-2 text-sm">{description}</p>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="sec overflow-hidden">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <Reveal>
            <Title tag="Why it matters">
              A well-kept AC is easier to live with
            </Title>
          </Reveal>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              [
                "Comfort",
                "A correctly sized unit cools the room more evenly.",
              ],
              [
                "Running cost",
                "Clean filters and coils let the unit work with less strain.",
              ],
              [
                "Fewer surprises",
                "Routine checks can catch leaks, blocked drains and loose connections early.",
              ],
            ].map(([heading, description]) => (
              <motion.div
                variants={reveal}
                key={heading}
                className="border-b border-navy/15 py-6"
              >
                <h3 className="text-2xl">{heading}</h3>
                <p className="pt-2">{description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* SERVICE AREAS */}
      <section className="overflow-hidden bg-amber py-16">
        <div className="wrap space-y-6">
          <Reveal>
            <h2>Where we work in Abuja</h2>
          </Reveal>

          <motion.ul
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-wrap gap-3"
          >
            {biz.areas.map((area) => (
              <motion.li
                variants={reveal}
                key={area}
                className="rounded-full bg-navy px-6 py-3 text-lg font-bold text-white"
              >
                {area}
              </motion.li>
            ))}
          </motion.ul>

          <Reveal>
            <p>Somewhere else in Abuja? Call us to ask.</p>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="sec overflow-hidden">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <Title tag="FAQ">
              Questions before you call
            </Title>
          </Reveal>

          <Reveal delay={0.15}>
            <Faq items={faqs} />
          </Reveal>
        </div>
      </section>

      {/* BLOG */}
      <section className="bg-mist sec overflow-hidden">
        <div className="wrap">
          <Reveal>
            <Title tag="Blog">
              Advice on looking after your AC
            </Title>
          </Reveal>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-10 grid gap-8 md:grid-cols-3"
          >
            {posts.map((post) => (
              <motion.article
                variants={reveal}
                key={post.slug}
                whileHover={{ y: -6 }}
              >
                <Link
                  href={"/blog/" + post.slug}
                  className="group"
                >
                  <div className="overflow-hidden rounded-2xl">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.5 }}
                    >
                      <Photo
                        name={post.img}
                        alt=""
                        className="aspect-[4/3]"
                      />
                    </motion.div>
                  </div>

                  <h3 className="mt-4 group-hover:underline">
                    {post.title}
                  </h3>

                  <p className="mt-2 text-sm">{post.desc}</p>
                </Link>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FINAL CTA */}
      <div className="pt-3">
        <Cta />
      </div>
    </>
  );
}
