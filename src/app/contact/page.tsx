"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Check, Mail, User, Phone, MapPin, Globe, MessageCircle, Share2 } from "lucide-react";

interface ContactFormProps { }

const ContactForm: React.FC<ContactFormProps> = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here (e.g., send data to an API)
    console.log("Form submitted:", formState);
    // Reset the form after submission
    setFormState({ name: "", email: "", message: "" });
  };

  return (
    <motion.div
      className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8 md:p-12"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <h2 className="text-2xl md:text-3xl font-semibold text-white mb-6">
        Send us a message
      </h2>
      <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-gray-300 text-sm font-medium mb-2">
            Your Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formState.name}
            onChange={handleChange}
            className="shadow-sm bg-gray-700 border border-gray-600 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
            placeholder="Enter your name"
            required
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-gray-300 text-sm font-medium mb-2">
            Your Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formState.email}
            onChange={handleChange}
            className="shadow-sm bg-gray-700 border border-gray-600 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
            placeholder="Enter your email"
            required
          />
        </div>
        <div>
          <label htmlFor="message" className="block text-gray-300 text-sm font-medium mb-2">
            Your Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={formState.message}
            onChange={handleChange}
            className="shadow-sm bg-gray-700 border border-gray-600 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
            placeholder="Leave a comment..."
            required
          ></textarea>
        </div>
        <button
          type="submit"
          className="py-3 px-5 text-sm font-medium text-center text-white rounded-lg bg-gradient-to-r from-purple-600 to-blue-500 hover:bg-gradient-to-l focus:ring-4 focus:outline-none focus:ring-purple-300 dark:focus:ring-blue-800"
        >
          Send Message
        </button>
      </form>
    </motion.div>
  );
};

interface ContactInfoProps { }

const ContactInfo: React.FC<ContactInfoProps> = () => {
  return (
    <motion.div
      className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8 md:p-12"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
    >
      <h2 className="text-2xl md:text-3xl font-semibold text-white mb-6">
        Contact Information
      </h2>
      <div className="space-y-4">
        <div className="flex items-center space-x-3">
          <Mail size={20} className="text-blue-400" />
          <a href="mailto:info@lapworld.com" className="text-gray-300 hover:text-blue-400 transition-colors duration-300">
            info@lapworld.com
          </a>
        </div>
        <div className="flex items-center space-x-3">
          <Phone size={20} className="text-blue-400" />
          <a href="tel:+919876543210" className="text-gray-300 hover:text-blue-400 transition-colors duration-300">
            +91 98765 43210
          </a>
        </div>
        <div className="flex items-center space-x-3">
          <MapPin size={20} className="text-blue-400" />
          <span className="text-gray-300">
            123 Tech Park, Bangalore, India
          </span>
        </div>
        <div className="flex items-center space-x-3">
          <Globe size={20} className="text-blue-400" />
          <a href="#" className="text-gray-300 hover:text-blue-400 transition-colors duration-300">
            www.lapworld.com
          </a>
        </div>
      </div>
      <div className="mt-8">
        <h3 className="text-xl font-semibold text-white mb-3">
          Connect with us
        </h3>
        <div className="flex space-x-4">
          <a href="#" className="text-gray-300 hover:text-blue-400 transition-colors duration-300">
            <MessageCircle size={24} />
          </a>
          <a href="#" className="text-gray-300 hover:text-blue-400 transition-colors duration-300">
            <Share2 size={24} />
          </a>
        </div>
      </div>
    </motion.div>
  );
};

interface HeroSectionProps { }

const HeroSection: React.FC<HeroSectionProps> = () => {
  return (
    <section className="relative py-24 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 via-pink-500/20 to-orange-500/20 blur-3xl" />
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          <h1 className="text-[clamp(3rem,10vw,8rem)] font-bold text-white leading-[0.9] tracking-tight mb-4 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
            Contact Us
          </h1>
          <p className="text-[clamp(1rem,2vw,1.25rem)] text-gray-300 max-w-3xl mx-auto">
            We're here to help! Get in touch with our team for any inquiries, support, or feedback.
          </p>
        </div>
      </div>
    </section>
  );
};

const Page = () => {
  return (
    <div className="bg-gray-900 min-h-screen text-white">
      <HeroSection />
      <section className="py-24 md:py-32">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ContactForm />
            <ContactInfo />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Page;