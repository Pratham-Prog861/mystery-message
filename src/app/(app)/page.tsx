"use client";

import Link from "next/link";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Autoplay from "embla-carousel-autoplay";
import messages from "@/messages.json";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import {
  Mail,
  ShieldCheck,
  Eye,
  Zap,
  Lock,
  MessageSquare,
  Users,
  Star,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "End-to-End Privacy",
    description:
      "Your identity is never revealed. Every message is fully anonymous and encrypted at rest.",
  },
  {
    icon: Zap,
    title: "Instant Delivery",
    description:
      "Messages arrive in real-time. No delays, no queues — just immediate, seamless communication.",
  },
  {
    icon: Eye,
    title: "No Trace Left",
    description:
      "Once deleted, messages vanish permanently. No logs, no backups — zero digital footprint.",
  },
  {
    icon: Lock,
    title: "You Control Access",
    description:
      "Toggle message acceptance on or off at any time. You're always in full control.",
  },
  {
    icon: MessageSquare,
    title: "Authentic Feedback",
    description:
      "Anonymity unlocks honesty. Receive genuine thoughts people would never say out loud.",
  },
  {
    icon: Users,
    title: "Built for Everyone",
    description:
      "Creators, professionals, students — anyone who wants real, unfiltered opinions.",
  },
];

const steps = [
  {
    step: "01",
    title: "Create Your Profile",
    description: "Sign up in seconds. No personal info required beyond a username.",
  },
  {
    step: "02",
    title: "Share Your Link",
    description: "Get a unique URL. Share it anywhere — social media, bio, or chat.",
  },
  {
    step: "03",
    title: "Receive Messages",
    description: "Anyone can send you anonymous messages through your link.",
  },
  {
    step: "04",
    title: "Read & Respond",
    description: "View messages on your private dashboard. Manage or delete anytime.",
  },
];

const stats = [
  { value: "50K+", label: "Active Users" },
  { value: "2M+", label: "Messages Sent" },
  { value: "100%", label: "Anonymous" },
  { value: "0", label: "Data Sold" },
];

export default function Home() {
  const plugin = useRef(Autoplay({ delay: 3000, stopOnInteraction: false }));

  return (
    <div className="flex flex-col min-h-screen bg-black text-white overflow-x-hidden">

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative flex flex-col items-center justify-center min-h-[92vh] px-6 py-24 text-center overflow-hidden">
        {/* Background grid */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        {/* Radial glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-125 h-125 bg-primary/10 rounded-full blur-[130px] pointer-events-none" />
        {/* Top-left accent */}
        <div className="absolute top-20 left-10 w-75 h-75 bg-cyan-500/5 rounded-full blur-[80px] pointer-events-none" />

        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary text-sm font-semibold mb-10 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            Anonymous &amp; Encrypted
          </div>

          <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-8 leading-[0.9]">
            The World of
            <br />
            <span className="bg-clip-text text-transparent bg-linear-to-r from-primary via-cyan-400 to-primary bg-size-[200%] animate-[shimmer_3s_linear_infinite]">
              Mystery Secrets
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-xl text-zinc-400 mb-12 leading-relaxed">
            Mystery Message is the premium hub for anonymous feedback.
            <br className="hidden md:block" />
            Unveil truths. Protect identities. Stay free.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/sign-up">
              <Button
                size="lg"
                className="h-14 px-10 text-lg font-bold bg-primary hover:bg-primary/90 shadow-[0_0_50px_-8px_hsl(var(--primary)/0.6)] transition-all hover:scale-105 active:scale-95 hover:shadow-[0_0_70px_-8px_hsl(var(--primary)/0.8)]"
              >
                Start Your Journey
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link href="/sign-in">
              <Button
                size="lg"
                variant="outline"
                className="h-14 px-10 text-lg font-bold border-white/10 bg-white/5 hover:bg-white/10 backdrop-blur-sm transition-all"
              >
                Login
              </Button>
            </Link>
          </div>

          {/* Trust line */}
          <p className="mt-10 text-xs text-zinc-600 uppercase tracking-widest font-semibold">
            Trusted by creators, professionals & curious minds worldwide
          </p>
        </div>
      </section>

      {/* ── STATS ─────────────────────────────────────────────── */}
      <section className="border-y border-white/6 bg-white/2 py-14 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((s) => (
            <div key={s.label} className="space-y-1">
              <div className="text-4xl md:text-5xl font-black bg-clip-text text-transparent bg-linear-to-r from-primary to-cyan-400">
                {s.value}
              </div>
              <div className="text-xs uppercase tracking-widest text-zinc-500 font-semibold">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── WHISPERS CAROUSEL ─────────────────────────────────── */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-b from-transparent via-primary/3 to-transparent pointer-events-none" />
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-12">
            <div className="h-px flex-1 bg-linear-to-r from-transparent via-white/20 to-white/20" />
            <h2 className="text-sm font-black uppercase tracking-[0.3em] text-zinc-400 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" />
              Live Whispers
            </h2>
            <div className="h-px flex-1 bg-linear-to-l from-transparent via-white/20 to-white/20" />
          </div>

          <Carousel
            plugins={[plugin.current]}
            opts={{ loop: true, align: "start" }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {messages.map((message, index) => (
                <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                  <Card className="h-full border-white/8 bg-zinc-900/60 backdrop-blur-xl hover:border-primary/40 transition-all duration-500 group relative overflow-hidden">
                    <div className="absolute inset-0 bg-linear-to-br from-primary/3 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <CardHeader className="pb-3 relative">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                        <span className="text-xs text-primary font-mono uppercase tracking-widest">
                          Anonymous
                        </span>
                      </div>
                      <CardTitle className="text-lg font-bold text-white/90 group-hover:text-primary transition-colors">
                        {message.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="relative">
                      <p className="text-zinc-400 leading-relaxed italic text-sm">
                        &ldquo;{message.content}&rdquo;
                      </p>
                      <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/6 text-xs text-zinc-600 font-mono">
                        <div className="flex items-center gap-1.5">
                          <Mail className="w-3.5 h-3.5 text-primary/60" />
                          <span>RECEIVED</span>
                        </div>
                        <span>{message.received}</span>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </section>

      {/* ── FEATURES ──────────────────────────────────────────── */}
      <section className="py-28 px-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-xs uppercase tracking-[0.3em] text-primary font-bold mb-4">
              Why Mystery Message
            </p>
            <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-6">
              Built for Real Honesty
            </h2>
            <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
              Every feature is crafted to protect privacy while enabling
              authentic, meaningful communication.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f) => (
              <div
                key={f.title}
                className="group p-7 rounded-2xl border border-white/[0.07] bg-white/2hover:bg-white/5 hover:border-primary/30 transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl -translate-x-4 -translate-y-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                  <f.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-lg font-bold mb-2 text-white">{f.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────── */}
      <section className="py-28 px-6 border-t border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-b from-primary/3 to-transparent pointer-events-none" />
        <div className="max-w-5xl mx-auto relative">
          <div className="text-center mb-20">
            <p className="text-xs uppercase tracking-[0.3em] text-primary font-bold mb-4">
              Simple Process
            </p>
            <h2 className="text-4xl md:text-6xl font-black tracking-tight">
              Up in 60 Seconds
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {/* Connector line */}
            <div className="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] h-px bg-linear-to-r from-transparent via-primary/30 to-transparent" />
            {steps.map((s, i) => (
              <div key={s.step} className="flex flex-col items-center text-center group">
                <div className="relative mb-6">
                  <div className="w-16 h-16 rounded-2xl border border-primary/30 bg-primary/5 flex items-center justify-center group-hover:bg-primary/15 group-hover:border-primary/60 transition-all duration-300">
                    <span className="text-2xl font-black text-primary">{s.step}</span>
                  </div>
                </div>
                <h3 className="text-lg font-bold mb-2">{s.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────── */}
      <section className="py-28 px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-xs uppercase tracking-[0.3em] text-primary font-bold mb-4">
              Voices
            </p>
            <h2 className="text-4xl md:text-6xl font-black tracking-tight">
              What People Say
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                quote: "Finally got honest feedback on my portfolio. Things I'd never hear from friends.",
                handle: "@designer_anon",
                stars: 5,
              },
              {
                quote: "I use this for team retrospectives. People say things they'd never say in a meeting.",
                handle: "@startup_founder",
                stars: 5,
              },
              {
                quote: "The simplest, cleanest anonymous messaging tool I've found. Nothing else comes close.",
                handle: "@productmanager",
                stars: 5,
              },
            ].map((t, i) => (
              <div
                key={i}
                className="p-7 rounded-2xl border border-white/8 bg-white/2hover:border-primary/30 transition-all duration-300 flex flex-col gap-4"
              >
                <div className="flex gap-1">
                  {Array.from({ length: t.stars }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-zinc-300 text-sm leading-relaxed italic flex-1">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <p className="text-zinc-600 text-xs font-mono">{t.handle}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────── */}
      <section className="py-28 px-6 border-t border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-r from-primary/5 via-cyan-500/5 to-primary/5 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-75 bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="relative max-w-3xl mx-auto text-center">
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-6">
            Ready to Hear the{" "}
            <span className="bg-clip-text text-transparent bg-linear-to-r from-primary to-cyan-400">
              Truth?
            </span>
          </h2>
          <p className="text-zinc-400 text-lg mb-10 max-w-xl mx-auto">
            Join thousands who get honest, anonymous feedback every day.
            It's free. It's private. It's powerful.
          </p>
          <Link href="/sign-up">
            <Button
              size="lg"
              className="h-14 px-12 text-lg font-bold bg-primary hover:bg-primary/90 shadow-[0_0_60px_-8px_hsl(var(--primary)/0.6)] transition-all hover:scale-105 active:scale-95"
            >
              Get Started Free
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* ── FOOTER ────────────────────────────────────────────── */}
      <footer className="border-t border-white/5 py-16 px-6 bg-black">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="space-y-4">
            <h3 className="text-2xl font-black bg-clip-text text-transparent bg-linear-to-r from-primary to-cyan-500">
              Mystery Message
            </h3>
            <p className="max-w-xs text-zinc-600 text-sm leading-relaxed">
              The premier destination for secure, anonymous communication.
              Trusted by thousands worldwide.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-10 text-sm">
            <div className="space-y-4">
              <h4 className="font-bold text-white uppercase tracking-widest text-xs">
                Product
              </h4>
              <nav className="flex flex-col space-y-2.5 text-zinc-500">
                <Link href="#" className="hover:text-primary transition-colors">Features</Link>
                <Link href="#" className="hover:text-primary transition-colors">Security</Link>
                <Link href="#" className="hover:text-primary transition-colors">Pricing</Link>
              </nav>
            </div>
            <div className="space-y-4">
              <h4 className="font-bold text-white uppercase tracking-widest text-xs">
                Company
              </h4>
              <nav className="flex flex-col space-y-2.5 text-zinc-500">
                <Link href="#" className="hover:text-primary transition-colors">About</Link>
                <Link href="#" className="hover:text-primary transition-colors">Contact</Link>
                <Link href="#" className="hover:text-primary transition-colors">Careers</Link>
              </nav>
            </div>
            <div className="space-y-4 col-span-2 md:col-span-1">
              <h4 className="font-bold text-white uppercase tracking-widest text-xs">
                Legal
              </h4>
              <nav className="flex flex-col space-y-2.5 text-zinc-500 text-xs">
                <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
                <Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link>
                <span className="text-zinc-700 pt-2">© 2024 Mystery Message.</span>
              </nav>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
