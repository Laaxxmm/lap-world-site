"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  Check,
  Menu,
  X,
  ChevronRight,
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  User,
  Users,
  Mail,
  Phone,
  MapPin,
  Globe,
  Star,
  Zap,
  Activity,
  BarChart,
  PieChart,
  Shield,
  Lock,
  Unlock,
  Eye,
  Search,
  Home,
  Settings,
  FileText,
  Image as ImageIcon,
  Play,
  Pause,
  Calendar,
  Clock,
  CreditCard,
  DollarSign,
  ShoppingCart,
  Tag,
  Filter,
  Grid,
  List,
  Layout,
  Box,
  Layers,
  Monitor,
  Smartphone,
  Briefcase,
  Award,
  PenTool,
  Book,
  BookOpen,
  GraduationCap,
  Lightbulb,
  Heart,
  ThumbsUp,
  Smile,
  Frown,
  MessageCircle,
  Share2,
} from "lucide-react";

interface LaptopGalleryProps {
  laptops: {
    id: number;
    name: string;
    imageUrl: string;
    description: string;
  }[];
}

const LaptopGallery: React.FC<LaptopGalleryProps> = ({ laptops }) => {
  const galleryRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(galleryRef, { once: true, amount: 0.3 });

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.6, 0.05, -0.01, 0.9] } },
  };

  return (
    <section className="py-24 md:py-32 bg-gray-900">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-white mb-8 text-center">Our Laptops</h2>
        <div ref={galleryRef} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {laptops.map((laptop) => (
            <motion.div
              key={laptop.id}
              className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6"
              variants={itemVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
            >
              <div className="overflow-hidden rounded-2xl mb-4">
                <motion.div whileHover={{ scale: 1.1 }} transition={{ duration: 0.6 }}>
                  <Image
                    src={laptop.imageUrl}
                    alt={laptop.name}
                    width={600}
                    height={400}
                    className="object-cover w-full h-64"
                  />
                </motion.div>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{laptop.name}</h3>
              <p className="text-gray-300">{laptop.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

interface SpecificationsComparisonProps {
  specifications: {
    id: number;
    laptopName: string;
    processor: string;
    ram: string;
    storage: string;
    display: string;
    price: string;
  }[];
}

const SpecificationsComparison: React.FC<SpecificationsComparisonProps> = ({ specifications }) => {
  const comparisonRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(comparisonRef, { once: true, amount: 0.3 });

  const tableVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: [0.6, 0.05, -0.01, 0.9] } },
  };

  return (
    <section className="py-24 md:py-32 bg-gray-800">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-white mb-8 text-center">Specifications Comparison</h2>
        <motion.div
          ref={comparisonRef}
          className="overflow-x-auto"
          variants={tableVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <table className="min-w-full divide-y divide-gray-700">
            <thead>
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Laptop
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Processor
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  RAM
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Storage
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Display
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Price
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {specifications.map((spec) => (
                <tr key={spec.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-white">{spec.laptopName}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">{spec.processor}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">{spec.ram}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">{spec.storage}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">{spec.display}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">{spec.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  );
};

interface PricingDetailsProps {
  pricingPlans: {
    id: number;
    planName: string;
    price: string;
    features: string[];
  }[];
}

const PricingDetails: React.FC<PricingDetailsProps> = ({ pricingPlans }) => {
  const pricingRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(pricingRef, { once: true, amount: 0.3 });

  const planVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.6, 0.05, -0.01, 0.9] } },
  };

  return (
    <section className="py-24 md:py-32 bg-gray-900">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-white mb-8 text-center">Pricing Details</h2>
        <div ref={pricingRef} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingPlans.map((plan) => (
            <motion.div
              key={plan.id}
              className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6"
              variants={planVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
            >
              <h3 className="text-xl font-semibold text-white mb-2">{plan.planName}</h3>
              <p className="text-2xl font-bold text-blue-400 mb-4">{plan.price}</p>
              <ul className="list-disc pl-5 text-gray-300">
                {plan.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

interface FeaturedLaptopsProps {
  featuredLaptops: {
    id: number;
    name: string;
    imageUrl: string;
    description: string;
    price: string;
  }[];
}

const FeaturedLaptops: React.FC<FeaturedLaptopsProps> = ({ featuredLaptops }) => {
  const featuredRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(featuredRef, { once: true, amount: 0.3 });

  const laptopVariants = {
    hidden: { opacity: 0, x: 30 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: [0.6, 0.05, -0.01, 0.9] } },
  };

  return (
    <section className="py-24 md:py-32 bg-gray-800">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-white mb-8 text-center">Featured Laptops</h2>
        <div ref={featuredRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredLaptops.map((laptop) => (
            <motion.div
              key={laptop.id}
              className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6"
              variants={laptopVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
            >
              <div className="overflow-hidden rounded-2xl mb-4">
                <motion.div whileHover={{ scale: 1.1 }} transition={{ duration: 0.6 }}>
                  <Image
                    src={laptop.imageUrl}
                    alt={laptop.name}
                    width={600}
                    height={400}
                    className="object-cover w-full h-64"
                  />
                </motion.div>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{laptop.name}</h3>
              <p className="text-gray-300 mb-2">{laptop.description}</p>
              <p className="text-lg font-bold text-blue-400">{laptop.price}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

interface LaptopCategoriesProps {
  categories: {
    id: number;
    name: string;
    imageUrl: string;
  }[];
}

const LaptopCategories: React.FC<LaptopCategoriesProps> = ({ categories }) => {
  const categoriesRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(categoriesRef, { once: true, amount: 0.3 });

  const categoryVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.6, 0.05, -0.01, 0.9] } },
  };

  return (
    <section className="py-24 md:py-32 bg-gray-900">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-white mb-8 text-center">Laptop Categories</h2>
        <div ref={categoriesRef} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((category) => (
            <motion.div
              key={category.id}
              className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6"
              variants={categoryVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
            >
              <div className="overflow-hidden rounded-2xl mb-4">
                <motion.div whileHover={{ scale: 1.1 }} transition={{ duration: 0.6 }}>
                  <Image
                    src={category.imageUrl}
                    alt={category.name}
                    width={600}
                    height={400}
                    className="object-cover w-full h-64"
                  />
                </motion.div>
              </div>
              <h3 className="text-xl font-semibold text-white">{category.name}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const HeroSection = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(heroRef, { once: true, amount: 0.3 });

  return (
    <section className="relative h-[calc(100vh-80px)] bg-gray-900 overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://placehold.co/1920x1080/0a0a0a/00FFCC/png?text=Hero"
          alt="Hero background"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 via-pink-500/20 to-orange-500/20 blur-3xl" />
      </div>
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex items-center justify-center h-full">
        <div ref={heroRef} className="text-center">
          <motion.h1
            className="text-[clamp(3rem,10vw,8rem)] font-bold text-white leading-[0.9] mb-4"
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 1, ease: [0.6, 0.05, -0.01, 0.9] }}
          >
            Our Laptops
          </motion.h1>
          <motion.p
            className="text-[clamp(1rem,2vw,1.25rem)] text-gray-300 mb-8"
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.6, 0.05, -0.01, 0.9] }}
          >
            Modern customizable laptops for everyone.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.6, 0.05, -0.01, 0.9] }}
          >
            <Link href="/" className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-2xl transition-colors duration-300">
              Explore More
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Page = () => {
  const laptopsData = [
    {
      id: 1,
      name: "LapWorld Pro 15",
      imageUrl: "https://placehold.co/600x400/0a0a0a/3D5AFE/png?text=LapWorld+Pro+15",
      description: "The ultimate professional laptop with powerful performance and stunning display.",
    },
    {
      id: 2,
      name: "LapWorld Air 13",
      imageUrl: "https://placehold.co/600x400/0a0a0a/3D5AFE/png?text=LapWorld+Air+13",
      description: "Lightweight and portable, perfect for students and on-the-go professionals.",
    },
    {
      id: 3,
      name: "LapWorld Gamer X",
      imageUrl: "https://placehold.co/600x400/0a0a0a/3D5AFE/png?text=LapWorld+Gamer+X",
      description: "High-performance gaming laptop with dedicated graphics and advanced cooling.",
    },
  ];

  const specificationsData = [
    {
      id: 1,
      laptopName: "LapWorld Pro 15",
      processor: "Intel Core i9",
      ram: "32GB",
      storage: "1TB SSD",
      display: "15.6\" 4K OLED",
      price: "$2499",
    },
    {
      id: 2,
      laptopName: "LapWorld Air 13",
      processor: "Apple M2",
      ram: "16GB",
      storage: "512GB SSD",
      display: "13.3\" Retina",
      price: "$1299",
    },
    {
      id: 3,
      laptopName: "LapWorld Gamer X",
      processor: "AMD Ryzen 9",
      ram: "64GB",
      storage: "2TB SSD",
      display: "17.3\" 144Hz",
      price: "$2999",
    },
  ];

  const pricingData = [
    {
      id: 1,
      planName: "Basic",
      price: "$99/month",
      features: ["Standard Support", "500GB Storage", "Basic Features"],
    },
    {
      id: 2,
      planName: "Pro",
      price: "$199/month",
      features: ["Priority Support", "1TB Storage", "Advanced Features", "Customization Options"],
    },
    {
      id: 3,
      planName: "Enterprise",
      price: "$499/month",
      features: ["24/7 Support", "Unlimited Storage", "All Features", "Dedicated Account Manager"],
    },
  ];

  const featuredData = [
    {
      id: 1,
      name: "LapWorld Ultra",
      imageUrl: "https://placehold.co/600x400/0a0a0a/3D5AFE/png?text=LapWorld+Ultra",
      description: "Our most advanced laptop with cutting-edge technology and premium design.",
      price: "$3499",
    },
    {
      id: 2,
      name: "LapWorld Creator",
      imageUrl: "https://placehold.co/600x400/0a0a0a/3D5AFE/png?text=LapWorld+Creator",
      description: "Designed for creative professionals with powerful performance and color-accurate display.",
      price: "$2799",
    },
    {
      id: 3,
      name: "LapWorld Student",
      imageUrl: "https://placehold.co/600x400/0a0a0a/3D5AFE/png?text=LapWorld+Student",
      description: "Affordable and reliable laptop for students with long battery life and essential features.",
      price: "$799",
    },
  ];

  const categoriesData = [
    {
      id: 1,
      name: "Gaming Laptops",
      imageUrl: "https://placehold.co/600x400/0a0a0a/3D5AFE/png?text=Gaming+Laptops",
    },
    {
      id: 2,
      name: "Business Laptops",
      imageUrl: "https://placehold.co/600x400/0a0a0a/3D5AFE/png?text=Business+Laptops",
    },
    {
      id: 3,
      name: "Student Laptops",
      imageUrl: "https://placehold.co/600x400/0a0a0a/3D5AFE/png?text=Student+Laptops",
    },
  ];

  return (
    <div className="bg-gray-900 min-h-screen">
      <HeroSection />
      <LaptopGallery laptops={laptopsData} />
      <SpecificationsComparison specifications={specificationsData} />
      <PricingDetails pricingPlans={pricingData} />
      <FeaturedLaptops featuredLaptops={featuredData} />
      <LaptopCategories categories={categoriesData} />
    </div>
  );
};

export default Page;