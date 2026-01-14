"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Check, ArrowRight, Menu, Users, Lightbulb, Heart, Shield, Globe } from "lucide-react";

interface OurStoryProps {
  title: string;
  content: string;
}

const OurStory: React.FC<OurStoryProps> = ({ title, content }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={ref}
      className="py-24 md:py-32 container"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold text-white mb-8">{title}</h2>
      <p className="text-[clamp(1rem,2vw,1.25rem)] text-gray-400 leading-relaxed">{content}</p>
    </motion.div>
  );
};

interface TeamMemberProps {
  name: string;
  role: string;
  imageUrl: string;
}

const TeamMember: React.FC<TeamMemberProps> = ({ name, role, imageUrl }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={ref}
      className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6 flex flex-col items-center"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: "easeInOut", delay: 0.2 }}
    >
      <div className="overflow-hidden rounded-full w-32 h-32 mb-4">
        <Image
          src={imageUrl}
          alt={name}
          width={200}
          height={200}
          className="object-cover"
        />
      </div>
      <h3 className="text-lg font-semibold text-white">{name}</h3>
      <p className="text-sm text-gray-400">{role}</p>
    </motion.div>
  );
};

interface OurTeamProps {
  teamMembers: TeamMemberProps[];
}

const OurTeam: React.FC<OurTeamProps> = ({ teamMembers }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={ref}
      className="py-24 md:py-32 container"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold text-white mb-8 text-center">Our Team</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {teamMembers.map((member, index) => (
          <TeamMember key={index} {...member} />
        ))}
      </div>
    </motion.div>
  );
};

interface ValueProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const Value: React.FC<ValueProps> = ({ icon, title, description }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={ref}
      className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: "easeInOut", delay: 0.1 }}
    >
      <div className="text-electric-blue-500 mb-4">{icon}</div>
      <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
      <p className="text-sm text-gray-400">{description}</p>
    </motion.div>
  );
};

interface OurValuesProps {
  values: ValueProps[];
}

const OurValues: React.FC<OurValuesProps> = ({ values }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={ref}
      className="py-24 md:py-32 container"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold text-white mb-8 text-center">Our Values</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {values.map((value, index) => (
          <Value key={index} {...value} />
        ))}
      </div>
    </motion.div>
  );
};

interface OurCommitmentProps {
  title: string;
  content: string;
}

const OurCommitment: React.FC<OurCommitmentProps> = ({ title, content }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={ref}
      className="py-24 md:py-32 container"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold text-white mb-8">{title}</h2>
      <p className="text-[clamp(1rem,2vw,1.25rem)] text-gray-400 leading-relaxed">{content}</p>
    </motion.div>
  );
};

interface SocialImpactProps {
  title: string;
  content: string;
}

const SocialImpact: React.FC<SocialImpactProps> = ({ title, content }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={ref}
      className="py-24 md:py-32 container"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold text-white mb-8">{title}</h2>
      <p className="text-[clamp(1rem,2vw,1.25rem)] text-gray-400 leading-relaxed">{content}</p>
    </motion.div>
  );
};

const HeroSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <div className="relative h-[calc(100vh-80px)] overflow-hidden">
      <Image
        src="https://placehold.co/1920x1080/0F172A/FFFFFF/png?text=About+Us+Hero"
        alt="Hero background"
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 via-pink-500/20 to-orange-500/20 blur-3xl" />
      <div className="absolute inset-0 opacity-5 mix-blend-overlay bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxwYXRoIGQ9Ik0wIDBoMzAwdjMwMEgweiIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMDUiLz48L3N2Zz4=')]" />

      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          ref={ref}
          className="text-center"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: "easeInOut" }}
        >
          <h1 className="text-[clamp(3rem,10vw,8rem)] font-bold text-white leading-[0.9] tracking-tight mb-4">
            About Lap World
          </h1>
          <p className="text-[clamp(1rem,2vw,1.25rem)] text-gray-400 max-w-3xl mx-auto">
            Learn more about our vision, mission, and the team behind Lap World.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

const Page = () => {
  const teamMembersData: TeamMemberProps[] = [
    {
      name: "John Doe",
      role: "CEO",
      imageUrl: "https://placehold.co/200x200/0F172A/FFFFFF/png?text=John+Doe",
    },
    {
      name: "Jane Smith",
      role: "CTO",
      imageUrl: "https://placehold.co/200x200/0F172A/FFFFFF/png?text=Jane+Smith",
    },
    {
      name: "Peter Jones",
      role: "Head of Design",
      imageUrl: "https://placehold.co/200x200/0F172A/FFFFFF/png?text=Peter+Jones",
    },
  ];

  const valuesData: ValueProps[] = [
    {
      icon: <Shield size={48} />,
      title: "Integrity",
      description: "We are committed to honesty and transparency in all our dealings.",
    },
    {
      icon: <Lightbulb size={48} />,
      title: "Innovation",
      description: "We constantly strive to develop cutting-edge solutions.",
    },
    {
      icon: <Heart size={48} />,
      title: "Customer Focus",
      description: "We prioritize our customers' needs and satisfaction.",
    },
  ];

  return (
    <div className="bg-near-black text-white font-inter overflow-hidden">
      <HeroSection />
      <OurStory
        title="Our Story"
        content="Lap World was founded with a vision to provide customizable, high-quality laptops to professionals, students, and tech enthusiasts in Bangalore. We believe that everyone deserves a laptop that perfectly fits their needs and style."
      />
      <OurTeam teamMembers={teamMembersData} />
      <OurValues values={valuesData} />
      <OurCommitment
        title="Our Commitment"
        content="We are committed to providing exceptional customer service and building long-lasting relationships with our clients. We stand behind the quality of our products and offer comprehensive support to ensure your satisfaction."
      />
      <SocialImpact
        title="Social Impact"
        content="We are dedicated to making a positive impact on our community. We partner with local organizations to support education and technology initiatives, empowering the next generation of innovators."
      />
    </div>
  );
};

export default Page;