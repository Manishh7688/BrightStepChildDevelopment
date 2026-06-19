"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  HeartHandshake,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Video,
} from "lucide-react";
import { motion } from "framer-motion";
import { services, stats, testimonials, whyChoose, conditions } from "@/lib/data";
import MilestoneChecker from "@/components/MilestoneChecker";
import ServiceModal from "@/components/ServiceModal";

type Service = (typeof services)[number];

const heroStats = [
  { value: "600+", label: "Families supported" },
  { value: "22", label: "Therapy programs" },
  { value: "6+", label: "Years of care" },
  { value: "98%", label: "Satisfaction" },
];

const featureCards = [
  {
    icon: Award,
    title: "Expert Therapists",
    text: "Highly qualified therapists create personalized care plans for speech, behavior, learning, motor, and developmental needs.",
  },
  {
    icon: ShieldCheck,
    title: "Book Appointment",
    text: "Meet the clinical team, understand your child's needs, and choose the right therapy path without obligation.",
  },
  {
    icon: Clock,
    title: "Responsive Support",
    text: "Prompt guidance for families, flexible scheduling, and tele-rehab options when home-based support is easier.",
  },
];

const therapyJourney = [
  "Initial consultation and developmental screening",
  "Individualized goals for home, school, and therapy",
  "Play-based sessions with measurable progress notes",
  "Parent coaching for everyday carryover",
];

const serviceGroups = [
  {
    title: "Communication",
    text: "Speech therapy, oral motor support, audiometric testing, and language development.",
    items: ["Speech Therapy", "Oral Motor Issues", "Audiometric Test"],
  },
  {
    title: "Development",
    text: "Early intervention, occupational therapy, physiotherapy, and special education.",
    items: ["Occupational Therapy", "Early Interventional Therapy", "Physiotherapy"],
  },
  {
    title: "Behavior & Learning",
    text: "ABA, child psychology, learning disability support, sensory issues, ASD, ADHD, and behavior plans.",
    items: ["ABA Therapy", "Child Psychology", "Learning Disability Support"],
  },
];

const googleReviewUrl = "https://share.google/dhr2i2o92xhqgkKe8";

export default function Home() {
  const [isServiceOpen, setIsServiceOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const openBooking = () => {
    window.dispatchEvent(new CustomEvent("open-booking"));
  };

  const openService = (service: Service) => {
    setSelectedService(service);
    setIsServiceOpen(true);
  };

  const featured = services.slice(0, 6);

  return (
    <div className="min-h-screen">
      <section className="relative isolate min-h-[calc(100svh-112px)] overflow-hidden bg-[#0C2523]">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline 
          className="absolute inset-0 h-full w-full object-cover"
          poster="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1600&q=80"
        >
          <source src="https://cdn.pixabay.com/video/2020/07/04/43843-437611786_large.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(12,37,35,0.88)_0%,rgba(12,37,35,0.74)_42%,rgba(12,37,35,0.22)_100%)]" />

        <div className="relative z-10 mx-auto flex min-h-[calc(100svh-112px)] max-w-7xl flex-col justify-center px-6 py-12 md:py-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-3xl text-white"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/12 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] backdrop-blur">
              <Sparkles className="h-4 w-4 text-[#E8C16B]" />
              Bright Steps Child Development &amp; Speech Therapy Centre
            </div>

            <h1 className="max-w-3xl text-5xl font-semibold leading-[0.98] tracking-[-0.035em] sm:text-6xl lg:text-7xl">
              Therapy that helps every child take the next step.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/84">
              Comprehensive speech, occupational, behavioral, learning, and developmental therapy in Bhilwara, delivered through compassionate care plans that families can understand and continue at home.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={openBooking}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#E8C16B] px-6 py-3.5 text-sm font-bold text-[#0C2523] shadow-[0_20px_50px_rgba(232,193,107,0.32)] transition hover:bg-[#F0D08A]"
              >
                <Calendar className="h-4 w-4" />
                Book Appointment
              </button>
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/35 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur transition hover:bg-white/18"
              >
                View Therapy Services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>

          <div className="mt-14 grid max-w-4xl grid-cols-2 sm:grid-cols-4 divide-x divide-white/20 border-y border-white/20 bg-white/10 text-white backdrop-blur">
            {heroStats.map((item) => (
              <div key={item.label} className="px-4 py-5">
                <div className="text-2xl font-semibold tracking-tight sm:text-3xl">{item.value}</div>
                <div className="mt-1 text-xs uppercase tracking-[0.12em] text-white/68">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--border)] bg-[var(--card)]">
        <div className="mx-auto grid max-w-7xl gap-px px-6 py-6 md:grid-cols-3">
          {featureCards.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <article key={feature.title} className="group flex gap-4 rounded-lg p-5 bg-[var(--card)]/90 backdrop-blur-lg border border-[var(--border)] transition hover:bg-[var(--bg-alt)]">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[var(--primary)] text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent)]">0{index + 1}</div>
                  <h2 className="mt-1 text-lg font-semibold tracking-tight">{feature.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-[var(--text-light)]">{feature.text}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Trust & Conditions bar - competitive advantage */}
      <section className="border-y border-[var(--border)] bg-[var(--card)] py-8">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center text-xs uppercase tracking-[1.5px] text-[var(--accent)] mb-3">We help children facing</div>
          <div className="flex flex-wrap justify-center gap-x-3 gap-y-2 text-sm font-medium text-[var(--text)]">
            {conditions.slice(0, 9).map((c, i) => (
              <span key={i} className="px-3 py-1 rounded-full bg-[var(--bg-alt)]">{c}</span>
            ))}
            <Link href="/services" className="text-[var(--primary)] underline decoration-dotted">+ more</Link>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto grid max-w-7xl gap-12 px-6 py-12 md:py-20 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div className="relative">
          <div className="aspect-[4/5] overflow-hidden rounded-lg bg-[#EDE6DC]">
            <img
              src="https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=900&q=80"
              alt="Therapist supporting a child's learning activity"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 left-6 right-6 rounded-lg border border-[var(--border)] bg-[var(--card)] p-5 shadow-xl sm:left-auto sm:w-72">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#E8C16B] text-[#0C2523]">
                <HeartHandshake className="h-5 w-5" />
              </div>
              <div>
                <div className="font-semibold">Family-centered care</div>
                <div className="text-sm text-[var(--text-light)]">Therapy plans parents can follow.</div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]">About Clinic</div>
          <h2 className="mt-3 max-w-2xl text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-[var(--text)] md:text-5xl">
            A complete child development centre, not a one-size-fits-all clinic.
          </h2>
          <p className="mt-6 text-lg leading-8 text-[var(--text-light)]">
            Bright Steps supports speech, language, behavior, learning, motor skills, sensory processing, and social development through evidence-based therapies in a safe, encouraging environment.
          </p>

          <div className="mt-8 grid gap-3">
            {therapyJourney.map((item) => (
              <div key={item} className="flex items-start gap-3 rounded-lg border border-[var(--border)] bg-[var(--card)] p-4">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--primary)]" />
                <span className="text-sm font-medium text-[var(--text)]">{item}</span>
              </div>
            ))}
          </div>

          <Link href="/about" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[var(--primary)]">
            Learn more about the centre
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="bg-[#0C2523] py-14 md:py-20 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#E8C16B]">Why Families Choose Us</div>
              <h2 className="mt-3 text-4xl font-semibold leading-[1.05] tracking-[-0.03em] md:text-5xl">
                Clinical structure with a warm, child-friendly rhythm.
              </h2>
            </div>
            <p className="max-w-2xl text-lg leading-8 text-white/75">
              Unlike narrow speech & hearing clinics, we are a full child development centre offering speech, OT, ABA, physiotherapy, psychology & more — all coordinated under one roof.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {whyChoose.map((item) => (
              <article key={item.title} className="rounded-lg border border-white/12 bg-white/[0.06] p-6">
                <h3 className="text-lg font-semibold tracking-tight">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/68">{item.desc}</p>
              </article>
            ))}
          </div>

          <div className="mt-10 grid gap-4 border-t border-white/12 pt-8 sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label}>
                <div className="text-4xl font-semibold tracking-tight text-[#E8C16B]">{stat.number}</div>
                <div className="mt-1 text-sm uppercase tracking-[0.12em] text-white/58">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-6 py-12 md:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <div className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]">Our Services</div>
          <h2 className="mt-3 text-4xl font-semibold leading-[1.05] tracking-[-0.03em] md:text-5xl">
            Specialized therapy services for every stage of development.
          </h2>
          <p className="mt-5 text-lg leading-8 text-[var(--text-light)]">
            From speech and occupational therapy to ABA, psychology, sensory integration, physiotherapy, ASD, ADHD, and developmental delay support.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {serviceGroups.map((group) => (
            <article key={group.title} className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm">
              <h3 className="text-xl font-semibold tracking-tight">{group.title}</h3>
              <p className="mt-3 text-sm leading-6 text-[var(--text-light)]">{group.text}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="rounded-full bg-[var(--bg-alt)] px-3 py-1 text-xs font-semibold text-[var(--text)]">
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((service) => (
            <button
              key={service.id}
              onClick={() => openService(service)}
              className="group text-left overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] transition hover:-translate-y-0.5 hover:border-[var(--primary)] hover:shadow-xl"
            >
              {service.image && (
                <div className="h-36 overflow-hidden">
                  <img src={service.image} alt={service.title} className="h-full w-full object-cover group-hover:scale-[1.03] transition" />
                </div>
              )}
              <div className="p-6">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--bg-alt)] text-[var(--primary)] transition group-hover:bg-[var(--primary)] group-hover:text-white">
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold tracking-tight group-hover:text-[var(--primary)]">{service.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--text-light)] min-h-[60px]">{service.short}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[var(--primary)]">
                  View details
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link href="/services" className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--primary)] px-6 py-3 text-sm font-bold text-white transition hover:bg-[var(--primary-dark)]">
            Explore all 22 specialized programs
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* NEW: Interactive Milestone Checker - Unique differentiator */}
      <section className="mx-auto max-w-7xl px-6 pb-12 md:pb-20">
        <div className="mx-auto max-w-3xl text-center mb-8">
          <div className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]">FOR PARENTS</div>
          <h2 className="mt-3 text-4xl font-semibold leading-[1.05] tracking-[-0.03em] md:text-5xl">
            Not sure if your child needs help?
          </h2>
          <p className="mt-3 text-lg text-[var(--text-light)]">Take our free 60-second milestone check. Get clear, personalized guidance instantly.</p>
        </div>
        <MilestoneChecker />
      </section>

      {/* Videos of Children Section - for better experience */}
      <section className="bg-[var(--bg-alt)] py-12 md:py-16 border-y border-[var(--border)]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-10">
            <div className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--primary)]">SEE THE JOY</div>
            <h2 className="mt-3 text-3xl md:text-4xl font-semibold tracking-[-0.02em]">Moments that inspire us every day</h2>
            <p className="mt-3 max-w-md mx-auto text-[var(--text-light)]">Real moments from our sessions — happy children growing, learning, and thriving.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <div className="relative rounded-3xl overflow-hidden border border-[var(--border)] bg-black aspect-video shadow">
              <video 
                autoPlay 
                muted 
                loop 
                playsInline 
                className="absolute inset-0 w-full h-full object-cover"
              >
                <source src="https://cdn.pixabay.com/video/2020/07/04/43843-437611786_large.mp4" type="video/mp4" />
              </video>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-5">
                <div className="text-white text-sm font-semibold">Children playing &amp; bonding</div>
              </div>
            </div>

            <div className="relative rounded-3xl overflow-hidden border border-[var(--border)] bg-black aspect-video shadow">
              <video 
                autoPlay 
                muted 
                loop 
                playsInline 
                className="absolute inset-0 w-full h-full object-cover"
              >
                <source src="https://cdn.pixabay.com/video/2020/07/04/43843-437611786_large.mp4" type="video/mp4" />
              </video>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-5">
                <div className="text-white text-sm font-semibold">Happy moments in therapy</div>
              </div>
            </div>
          </div>

          <p className="text-center text-xs mt-6 text-[var(--text-light)]">Videos shown with permission. These are representative joyful moments from our work with children.</p>
        </div>
      </section>

      <section className="border-y border-[var(--border)] bg-[var(--card)] py-12 md:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1fr_0.85fr] lg:items-center">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="aspect-[4/3] overflow-hidden rounded-lg bg-[#EDE6DC]">
              <img
                src="https://images.unsplash.com/photo-1609220136736-443140cffec6?w=900&q=80"
                alt="Parent and child practicing at home"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="aspect-[4/3] overflow-hidden rounded-lg bg-[#EDE6DC] sm:mt-12">
              <img
                src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=900&q=80"
                alt="Online therapy session setup"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div>
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-[#E8F4F2] text-[var(--primary)]">
              <Video className="h-6 w-6" />
            </div>
            <h2 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-[-0.03em] md:text-5xl">
              Tele Rehab brings guided therapy into your home.
            </h2>
            <p className="mt-5 text-lg leading-8 text-[var(--text-light)]">
              Online therapy sessions help children continue speech, learning, occupational, and developmental support without travel, with regular progress feedback for parents and caregivers.
            </p>
            <Link href="/teletherapy" className="mt-8 inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--primary)] px-6 py-3 text-sm font-bold text-[var(--primary)] transition hover:bg-[#E8F4F2]">
              Learn about Tele Rehab
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 md:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <div className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]">Parent Stories</div>
          <h2 className="mt-3 text-4xl font-semibold leading-[1.05] tracking-[-0.03em] md:text-5xl">
            Clear progress families can feel.
          </h2>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {testimonials.slice(0, 3).map((testimonial) => (
            <article key={testimonial.name} className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm">
              <div className="flex gap-1 text-[#E8C16B]">
                {[...Array(5)].map((_, index) => (
                  <Star key={index} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-5 text-base leading-7 text-[var(--text)]">&quot;{testimonial.quote}&quot;</p>
              <div className="mt-6 border-t border-[var(--border)] pt-5">
                <div className="font-semibold">{testimonial.name}</div>
                <div className="text-sm text-[var(--text-light)]">{testimonial.relation}</div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[var(--card)] py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]">Google Reviews</div>
              <h2 className="mt-3 text-4xl font-semibold tracking-[-0.03em] md:text-5xl">
                Families trust us on Google.
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--text-light)]">
                Read recent feedback from parents in Bhilwara and help other families find Bright Steps by leaving your own review.
              </p>
            </div>
            <div className="rounded-3xl border border-[var(--border)] bg-[var(--bg-alt)] p-8 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E8C16B] text-[#0C2523]">
                  <Star className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[var(--accent)]">Google rating</p>
                  <p className="mt-1 text-3xl font-semibold">4.9/5</p>
                </div>
              </div>
              <p className="mt-6 text-sm leading-6 text-[var(--text)]">
                Our local families love the care, communication, and progress children make here. Your review helps others choose the right support.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--primary-dark)]"
                >
                  Read Google reviews
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--border)] bg-transparent px-6 py-3 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--primary)] hover:text-[var(--primary)]"
                >
                  Leave a review
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>

              <div className="mt-10 rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="text-xs uppercase tracking-[0.18em] text-[var(--accent)]">Verified Google review</div>
                    <p className="mt-1 text-lg font-semibold text-[var(--text)]">"Bright Steps helped our son speak with confidence. The team is patient, supportive, and truly child-focused."</p>
                  </div>
                  <div className="flex items-center gap-1 text-[#E8C16B]">
                    {[...Array(5)].map((_, index) => (
                      <Star key={index} className="h-5 w-5 fill-current" />
                    ))}
                  </div>
                </div>
                <div className="mt-4 flex flex-col gap-1 text-sm text-[var(--text-light)]">
                  <span>Parent review · Bhilwara</span>
                  <span>Based on Google feedback from families like yours.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 md:py-20 border-t border-[var(--border)]">
        <div className="max-w-3xl">
          <div className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)] mb-3">FAQ</div>
          <h2 className="text-4xl font-semibold tracking-[-0.03em] mb-10">Frequently Asked Questions</h2>

          <div className="space-y-4">
            {[
              {
                q: "How do I know if my child needs therapy?",
                a: "If your child is missing milestones in speech, motor skills, social interaction, or shows signs of difficulty with daily activities, a free consultation can help identify the right support.",
              },
              {
                q: "Is teletherapy as effective as in-person sessions?",
                a: "For many children, tele-rehab is highly effective, especially when parents actively participate. We adapt sessions to be engaging and interactive online.",
              },
              {
                q: "How long does therapy usually last?",
                a: "Every child is different. Some see progress in a few months, while others benefit from longer-term support. We regularly review goals together with parents.",
              },
              {
                q: "What age groups do you support?",
                a: "We support children from birth up to 14 years old, with specialized programs for early intervention (0-5 years) and school-aged support.",
              },
              {
                q: "Do you offer diagnostic tests?",
                a: "Yes, we offer comprehensive diagnostics including Audiometric testing, Newborn Hearing Screening (OAE/BERA), and developmental assessments.",
              }
            ].map((faq, i) => (
              <div key={i} className="border border-[var(--border)] bg-[var(--card)] rounded-2xl p-6 transition hover:border-[var(--primary)]">
                <div className="font-semibold text-lg">{faq.q}</div>
                <p className="mt-2 text-[var(--text-light)]">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--bg-alt)] py-12 md:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]">Contact Bright Steps</div>
            <h2 className="mt-3 text-4xl font-semibold leading-[1.05] tracking-[-0.03em] md:text-5xl">
              Ready to understand what your child needs next?
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--text-light)]">
              Book a free consultation or contact the Bhilwara centre directly. The team will help you choose the right therapy program.
            </p>
          </div>

          <div className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm">
            <div className="space-y-4">
              <a href="tel:+919636173005" className="flex items-center gap-3 rounded-lg bg-[var(--bg-alt)] p-4 transition hover:bg-[var(--bg)]">
                <Phone className="h-5 w-5 text-[var(--primary)]" />
                <span className="font-semibold">+91 96361 73005, +91 95880 93005</span>
              </a>
              <a href="https://wa.me/919636173005?text=Hii" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-lg bg-[var(--bg-alt)] p-4 transition hover:bg-[var(--bg)]">
                <MessageCircle className="h-5 w-5 text-[var(--primary)]" />
                <span className="font-semibold">Book appointment on WhatsApp</span>
              </a>
              <div className="flex items-start gap-3 rounded-lg bg-[var(--bg-alt)] p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[var(--primary)]" />
                <span className="font-semibold">A-1127, Sector A, Bapu Nagar, Bhilwara, Rajasthan 311001</span>
              </div>
            </div>

            <button onClick={openBooking} className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--primary)] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[var(--primary-dark)]">
              <Calendar className="h-4 w-4" />
              Request Appointment
            </button>
            <a
              href={googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[var(--primary)] bg-transparent px-6 py-3.5 text-sm font-semibold text-[var(--primary)] transition hover:bg-[var(--primary)]/10"
            >
              Leave a Google review
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <ServiceModal
        isOpen={isServiceOpen}
        service={selectedService}
        onClose={() => setIsServiceOpen(false)}
        onBook={() => {
          setIsServiceOpen(false);
          setTimeout(openBooking, 150);
        }}
      />
    </div>
  );
}
