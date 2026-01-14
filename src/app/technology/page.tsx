"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Check, ArrowRight, Menu, X, Zap, Lightbulb, Shield, BarChart, Users, Award } from "lucide-react";

interface InnovationProps {
  title: string;
  description: string;
}

const Innovation: React.FC<InnovationProps> = ({ title, description }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={ref}
      className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8 md:p-12"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <h3 className="text-2xl font-semibold text-white mb-4 bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">{title}</h3>
      <p className="text-gray-300">{description}</p>
    </motion.div>
  );
};

interface EngineeringProps {
  title: string;
  description: string;
}

const Engineering: React.FC<EngineeringProps> = ({ title, description }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={ref}
      className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8 md:p-12"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <h3 className="text-2xl font-semibold text-white mb-4 bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">{title}</h3>
      <p className="text-gray-300">{description}</p>
    </motion.div>
  );
};

interface SustainabilityProps {
  title: string;
  description: string;
}

const Sustainability: React.FC<SustainabilityProps> = ({ title, description }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={ref}
      className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8 md:p-12"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <h3 className="text-2xl font-semibold text-white mb-4 bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">{title}</h3>
      <p className="text-gray-300">{description}</p>
    </motion.div>
  );
};

interface ResearchAndDevelopmentProps {
  title: string;
  description: string;
}

const ResearchAndDevelopment: React.FC<ResearchAndDevelopmentProps> = ({ title, description }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={ref}
      className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8 md:p-12"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <h3 className="text-2xl font-semibold text-white mb-4 bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">{title}</h3>
      <p className="text-gray-300">{description}</p>
    </motion.div>
  );
};

interface QualityAssuranceProps {
  title: string;
  description: string;
}

const QualityAssurance: React.FC<QualityAssuranceProps> = ({ title, description }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={ref}
      className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8 md:p-12"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <h3 className="text-2xl font-semibold text-white mb-4 bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">{title}</h3>
      <p className="text-gray-300">{description}</p>
    </motion.div>
  );
};

const TechnologyHero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, -100]);

  return (
    <div className="relative overflow-hidden h-[calc(100vh-80px)]">
      <motion.div
        style={{ y: y1 }}
        className="absolute inset-0"
      >
        <Image
          src="https://placehold.co/1920x1080/0F172A/6366F1/png?text=Technology+Hero"
          alt="Technology background"
          fill
          className="object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 via-pink-500/20 to-orange-500/20 blur-3xl" />
      <div className="absolute inset-0 opacity-5 mix-blend-overlay bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxwYXRoIGQ9Ik0wIDBoMzAwdjMwMEgweiIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMDUiLz48L3N2Zz4=')]" />

      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex items-center justify-center h-full">
        <div className="text-center">
          <h1 className="text-[clamp(3rem,10vw,8rem)] font-bold text-white leading-[0.9] tracking-tight mb-4 bg-gradient-to-r from-purple-400 via-blue-500 to-cyan-500 bg-clip-text text-transparent">
            Technology at Lap World
          </h1>
          <p className="text-[clamp(1rem,2vw,1.25rem)] text-gray-300 mb-8">
            Explore the cutting-edge technology that powers our customizable laptops.
          </p>
        </div>
      </div>
    </div>
  );
};

const TechnologyGrid = () => {
  return (
    <section className="py-24 md:py-32">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Innovation
            title="Innovative Design"
            description="Our laptops feature a sleek and modern design, crafted with premium materials for a sophisticated look and feel."
          />
          <Engineering
            title="Advanced Engineering"
            description="We utilize state-of-the-art engineering techniques to ensure optimal performance, reliability, and energy efficiency."
          />
          <Sustainability
            title="Sustainable Practices"
            description="We are committed to sustainable manufacturing processes, minimizing our environmental impact and promoting responsible sourcing."
          />
          <ResearchAndDevelopment
            title="R&D Focus"
            description="Our dedicated research and development team continuously explores new technologies and innovations to enhance our products."
          />
          <QualityAssurance
            title="Quality Assurance"
            description="We adhere to rigorous quality assurance standards, ensuring that every laptop meets our exacting specifications for performance and durability."
          />
           <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8 md:p-12 flex items-center justify-center">
            <Image
              src="https://placehold.co/400x300/0F172A/FFFFFF/png?text=Tech+Image"
              alt="Technology visual"
              width={400}
              height={300}
              className="rounded-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

const Page = () => {
  return (
    <div className="bg-gray-900 text-white min-h-screen">
      <TechnologyHero />
      <TechnologyGrid />
    </div>
  );
};

export default Page;