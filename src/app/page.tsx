"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Check, ArrowRight, Menu, X, Monitor, Smartphone, Briefcase, Award, Lightbulb, Heart, Users, Star } from "lucide-react";

interface HeroSectionProps {
  title: string;
  subtitle: string;
}

function HeroSection({ title, subtitle }: HeroSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);

  return (
    <section className="relative h-[calc(100vh-80px)] overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://placehold.co/1920x1080/0a0a0a/00FFCC/png?text=Hero"
          alt="Hero background"
          fill
          className="object-cover"
          style={{ scale: scale.get() }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 via-pink-500/20 to-orange-500/20 blur-3xl" />
        <div className="absolute inset-0 opacity-5 mix-blend-overlay bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxwYXRoIGQ9Ik0wIDBoMzAwdjMwMEgweiIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMDUiLz48L3N2Zz4=')]" />
      </div>

      <div ref={ref} className="container relative z-10 flex items-center justify-center h-full">
        <div className="text-center">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-[clamp(3rem,10vw,8rem)] font-bold text-white leading-[0.9] tracking-tight mb-4 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent"
          >
            {title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="text-[clamp(1rem,2vw,1.25rem)] text-gray-300 mb-8"
          >
            {subtitle}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          >
            <Link href="#" className="inline-block bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-2xl transition-colors duration-300">
              Customize Your Laptop
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

interface CustomizationOptionsProps { }

function CustomizationOptions({ }: CustomizationOptionsProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section className="py-24 md:py-32 bg-gray-900">
      <div className="container">
        <motion.h2
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold text-white text-center mb-12"
        >
          Endless Customization Options
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6"
          >
            <Monitor size={48} className="text-blue-500 mb-4" />
            <h3 className="text-[clamp(1.25rem,3vw,2rem)] font-semibold text-white mb-2">Display</h3>
            <p className="text-[clamp(1rem,2vw,1.25rem)] text-gray-300">
              Choose from a variety of display options, including size, resolution, and refresh rate.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6"
          >
            <Smartphone size={48} className="text-blue-500 mb-4" />
            <h3 className="text-[clamp(1.25rem,3vw,2rem)] font-semibold text-white mb-2">Components</h3>
            <p className="text-[clamp(1rem,2vw,1.25rem)] text-gray-300">
              Select the perfect components for your needs, including CPU, GPU, RAM, and storage.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6"
          >
            <Briefcase size={48} className="text-blue-500 mb-4" />
            <h3 className="text-[clamp(1.25rem,3vw,2rem)] font-semibold text-white mb-2">Accessories</h3>
            <p className="text-[clamp(1rem,2vw,1.25rem)] text-gray-300">
              Add accessories to complete your setup, including keyboards, mice, and headphones.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

interface BenefitsProps { }

function Benefits({ }: BenefitsProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section className="py-24 md:py-32 bg-gradient-to-br from-gray-900 to-gray-800">
      <div className="container">
        <motion.h2
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold text-white text-center mb-12"
        >
          Why Choose Lap World?
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6"
          >
            <Award size={48} className="text-green-500 mb-4" />
            <h3 className="text-[clamp(1.25rem,3vw,2rem)] font-semibold text-white mb-2">High Quality</h3>
            <p className="text-[clamp(1rem,2vw,1.25rem)] text-gray-300">
              We use only the highest quality components to ensure your laptop lasts for years to come.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6"
          >
            <Lightbulb size={48} className="text-yellow-500 mb-4" />
            <h3 className="text-[clamp(1.25rem,3vw,2rem)] font-semibold text-white mb-2">Innovation</h3>
            <p className="text-[clamp(1rem,2vw,1.25rem)] text-gray-300">
              We are constantly innovating to bring you the latest and greatest in laptop technology.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6"
          >
            <Heart size={48} className="text-red-500 mb-4" />
            <h3 className="text-[clamp(1.25rem,3vw,2rem)] font-semibold text-white mb-2">Customer Focused</h3>
            <p className="text-[clamp(1rem,2vw,1.25rem)] text-gray-300">
              We are committed to providing the best possible customer service.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
            className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6"
          >
            <Users size={48} className="text-blue-500 mb-4" />
            <h3 className="text-[clamp(1.25rem,3vw,2rem)] font-semibold text-white mb-2">For Everyone</h3>
            <p className="text-[clamp(1rem,2vw,1.25rem)] text-gray-300">
              Whether you're a professional, student, or tech enthusiast, we have a laptop for you.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

interface CustomerTestimonialsProps { }

function CustomerTestimonials({ }: CustomerTestimonialsProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section className="py-24 md:py-32 bg-gray-900">
      <div className="container">
        <motion.h2
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold text-white text-center mb-12"
        >
          What Our Customers Say
        </motion.h2>
        <div className="overflow-x-hidden">
          <motion.div
            initial={{ x: 0 }}
            animate={{ x: "-100%" }}
            transition={{ duration: 30,
              repeat: Infinity,
              ease: "linear", }}
            className="flex space-x-8 w-max"
          >
            {Array.from({ length: 5 }, (_, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6 w-[400px] flex-shrink-0">
                <div className="flex items-center mb-4">
                  <Image
                    src="https://placehold.co/50x50/0a0a0a/FFFFFF/png?text=User"
                    alt="User avatar"
                    width={50}
                    height={50}
                    className="rounded-full mr-4"
                  />
                  <div>
                    <h4 className="text-[clamp(1rem,2vw,1.25rem)] font-semibold text-white">John Doe</h4>
                    <div className="flex items-center">
                      <Star size={16} className="text-yellow-500" />
                      <Star size={16} className="text-yellow-500" />
                      <Star size={16} className="text-yellow-500" />
                      <Star size={16} className="text-yellow-500" />
                      <Star size={16} className="text-yellow-500" />
                    </div>
                  </div>
                </div>
                <p className="text-[clamp(0.875rem,1.5vw,1rem)] text-gray-300">
                  "I love my new Lap World laptop! It's fast, reliable, and the customization options are amazing."
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

interface CTAProps { }

function CTA({ }: CTAProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section className="py-24 md:py-32 bg-gradient-to-br from-purple-700 to-blue-700 relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(61,90,254,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(61,90,254,0.03)_1px,transparent_1px)] bg-[length:60px_60px]" />
      <div className="container relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center"
        >
          <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold text-white mb-8">
            Ready to Build Your Dream Laptop?
          </h2>
          <p className="text-[clamp(1rem,2vw,1.25rem)] text-gray-300 mb-8">
            Start customizing your perfect laptop today!
          </p>
          <Link href="#" className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-2xl transition-colors duration-300">
            Get Started Now
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

export default function Page() {
  return (
    <div className="bg-gray-950 text-white">
      <HeroSection title="Modern Customisable Laptops for Everyone" subtitle="Experience the power of personalization with Lap World. Design your dream laptop today." />
      <CustomizationOptions />
      <Benefits />
      <CustomerTestimonials />
      <CTA />
    </div>
  );
}