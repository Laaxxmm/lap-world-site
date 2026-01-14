"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Check, ArrowRight, Menu, X, Monitor, Memory, HardDrive, Shield, CreditCard } from "lucide-react";

interface ProcessorSelectionProps {
  onSelect: (processor: string) => void;
}

const ProcessorSelection: React.FC<ProcessorSelectionProps> = ({ onSelect }) => {
  const processors = ["Intel Core i5", "Intel Core i7", "Intel Core i9", "AMD Ryzen 5", "AMD Ryzen 7", "AMD Ryzen 9"];
  const [selectedProcessor, setSelectedProcessor] = useState<string | null>(null);

  const handleProcessorClick = (processor: string) => {
    setSelectedProcessor(processor);
    onSelect(processor);
  };

  return (
    <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6">
      <h3 className="text-xl font-semibold mb-4 text-white">Processor</h3>
      <div className="grid grid-cols-2 gap-4">
        {processors.map((processor) => (
          <button
            key={processor}
            className={`rounded-lg py-2 px-4 text-sm ${
              selectedProcessor === processor
                ? "bg-blue-500 text-white shadow-[0_0_10px_rgba(61,90,254,0.4)]"
                : "bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white transition-colors duration-300"
            }`}
            onClick={() => handleProcessorClick(processor)}
          >
            {processor}
          </button>
        ))}
      </div>
    </div>
  );
};

interface MemoryOptionsProps {
  onSelect: (memory: string) => void;
}

const MemoryOptions: React.FC<MemoryOptionsProps> = ({ onSelect }) => {
  const memoryOptions = ["8GB", "16GB", "32GB", "64GB"];
  const [selectedMemory, setSelectedMemory] = useState<string | null>(null);

  const handleMemoryClick = (memory: string) => {
    setSelectedMemory(memory);
    onSelect(memory);
  };

  return (
    <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6">
      <h3 className="text-xl font-semibold mb-4 text-white">Memory</h3>
      <div className="grid grid-cols-2 gap-4">
        {memoryOptions.map((memory) => (
          <button
            key={memory}
            className={`rounded-lg py-2 px-4 text-sm ${
              selectedMemory === memory
                ? "bg-blue-500 text-white shadow-[0_0_10px_rgba(61,90,254,0.4)]"
                : "bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white transition-colors duration-300"
            }`}
            onClick={() => handleMemoryClick(memory)}
          >
            {memory}
          </button>
        ))}
      </div>
    </div>
  );
};

interface StorageChoicesProps {
  onSelect: (storage: string) => void;
}

const StorageChoices: React.FC<StorageChoicesProps> = ({ onSelect }) => {
  const storageOptions = ["256GB SSD", "512GB SSD", "1TB SSD", "2TB SSD"];
  const [selectedStorage, setSelectedStorage] = useState<string | null>(null);

  const handleStorageClick = (storage: string) => {
    setSelectedStorage(storage);
    onSelect(storage);
  };

  return (
    <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6">
      <h3 className="text-xl font-semibold mb-4 text-white">Storage</h3>
      <div className="grid grid-cols-2 gap-4">
        {storageOptions.map((storage) => (
          <button
            key={storage}
            className={`rounded-lg py-2 px-4 text-sm ${
              selectedStorage === storage
                ? "bg-blue-500 text-white shadow-[0_0_10px_rgba(61,90,254,0.4)]"
                : "bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white transition-colors duration-300"
            }`}
            onClick={() => handleStorageClick(storage)}
          >
            {storage}
          </button>
        ))}
      </div>
    </div>
  );
};

interface GraphicsCardsProps {
  onSelect: (graphicsCard: string) => void;
}

const GraphicsCards: React.FC<GraphicsCardsProps> = ({ onSelect }) => {
  const graphicsOptions = ["NVIDIA GeForce RTX 3050", "NVIDIA GeForce RTX 3060", "NVIDIA GeForce RTX 3070", "AMD Radeon RX 6600", "AMD Radeon RX 6700", "AMD Radeon RX 6800"];
  const [selectedGraphics, setSelectedGraphics] = useState<string | null>(null);

  const handleGraphicsClick = (graphicsCard: string) => {
    setSelectedGraphics(graphicsCard);
    onSelect(graphicsCard);
  };

  return (
    <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6">
      <h3 className="text-xl font-semibold mb-4 text-white">Graphics Card</h3>
      <div className="grid grid-cols-2 gap-4">
        {graphicsOptions.map((graphicsCard) => (
          <button
            key={graphicsCard}
            className={`rounded-lg py-2 px-4 text-sm ${
              selectedGraphics === graphicsCard
                ? "bg-blue-500 text-white shadow-[0_0_10px_rgba(61,90,254,0.4)]"
                : "bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white transition-colors duration-300"
            }`}
            onClick={() => handleGraphicsClick(graphicsCard)}
          >
            {graphicsCard}
          </button>
        ))}
      </div>
    </div>
  );
};

interface AccessoriesProps {
  onSelect: (accessories: string[]) => void;
}

const Accessories: React.FC<AccessoriesProps> = ({ onSelect }) => {
  const accessoriesOptions = ["Webcam", "Bluetooth Mouse", "Keyboard", "Laptop Bag"];
  const [selectedAccessories, setSelectedAccessories] = useState<string[]>([]);

  const handleAccessoryClick = (accessory: string) => {
    if (selectedAccessories.includes(accessory)) {
      setSelectedAccessories(selectedAccessories.filter((a) => a !== accessory));
    } else {
      setSelectedAccessories([...selectedAccessories, accessory]);
    }
    onSelect(selectedAccessories);
  };

  return (
    <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6">
      <h3 className="text-xl font-semibold mb-4 text-white">Accessories</h3>
      <div className="grid grid-cols-2 gap-4">
        {accessoriesOptions.map((accessory) => (
          <button
            key={accessory}
            className={`rounded-lg py-2 px-4 text-sm ${
              selectedAccessories.includes(accessory)
                ? "bg-blue-500 text-white shadow-[0_0_10px_rgba(61,90,254,0.4)]"
                : "bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white transition-colors duration-300"
            }`}
            onClick={() => handleAccessoryClick(accessory)}
          >
            {accessory}
          </button>
        ))}
      </div>
    </div>
  );
};

const HeroSection = () => {
  return (
    <div className="relative h-[calc(100vh-80px)] overflow-hidden">
      <Image
        src="https://placehold.co/1920x1080/0a0a0a/00FFCC/png?text=Hero"
        alt="Hero background"
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 via-pink-500/20 to-orange-500/20 blur-3xl" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-[clamp(3rem,10vw,8rem)] font-bold text-white leading-[0.9] tracking-tight mb-4">
            Customize Your Dream Laptop
          </h1>
          <p className="text-lg text-gray-300">
            Build the perfect laptop tailored to your needs.
          </p>
        </div>
      </div>
    </div>
  );
};

const CustomizationOptions = () => {
  const [selectedProcessor, setSelectedProcessor] = useState<string | null>(null);
  const [selectedMemory, setSelectedMemory] = useState<string | null>(null);
  const [selectedStorage, setSelectedStorage] = useState<string | null>(null);
  const [selectedGraphics, setSelectedGraphics] = useState<string | null>(null);
  const [selectedAccessories, setSelectedAccessories] = useState<string[]>([]);

  const handleProcessorSelect = (processor: string) => {
    setSelectedProcessor(processor);
  };

  const handleMemorySelect = (memory: string) => {
    setSelectedMemory(memory);
  };

  const handleStorageSelect = (storage: string) => {
    setSelectedStorage(storage);
  };

  const handleGraphicsSelect = (graphicsCard: string) => {
    setSelectedGraphics(graphicsCard);
  };

  const handleAccessoriesSelect = (accessories: string[]) => {
    setSelectedAccessories(accessories);
  };

  return (
    <section className="py-24 md:py-32">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <ProcessorSelection onSelect={handleProcessorSelect} />
          <MemoryOptions onSelect={handleMemorySelect} />
          <StorageChoices onSelect={handleStorageSelect} />
          <GraphicsCards onSelect={handleGraphicsSelect} />
          <Accessories onSelect={handleAccessoriesSelect} />
        </div>

        <div className="mt-12">
          <h2 className="text-2xl font-semibold text-white mb-4">Your Configuration</h2>
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6">
            <p className="text-gray-300">
              Processor: {selectedProcessor || "Not selected"}
            </p>
            <p className="text-gray-300">
              Memory: {selectedMemory || "Not selected"}
            </p>
            <p className="text-gray-300">
              Storage: {selectedStorage || "Not selected"}
            </p>
            <p className="text-gray-300">
              Graphics Card: {selectedGraphics || "Not selected"}
            </p>
            <p className="text-gray-300">
              Accessories: {selectedAccessories.length > 0 ? selectedAccessories.join(", ") : "None"}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

const Page = () => {
  return (
    <div className="bg-black min-h-screen text-white">
      <HeroSection />
      <CustomizationOptions />
    </div>
  );
};

export default Page;