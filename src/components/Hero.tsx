'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
  return (
      <motion.section
      id="hero"
      className="pt-24 pb-16 md:pt-32 md:pb-24"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="container mx-auto px-6 flex flex-col-reverse md:flex-row items-center gap-12">
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Hi, I'm <span className="text-blue-600 dark:text-blue-400">Howard</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-6">
            Forex Trader | Web Developer | Digital Systems Builder | Student
          </p>
          <p className="text-lg mb-8 max-w-2xl">
            I build high-performance web applications and trade financial markets with a data-driven approach.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Link
              href="#projects"
              className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-center"
            >
              View My Work
            </Link>
            <Link
              href="#contact"
              className="px-8 py-3 border border-blue-600 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-50 dark:hover:bg-gray-800 transition text-center"
            >
              Contact Me
            </Link>
          </div>
        </div>
        <div className="flex-1 flex justify-center">
          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-blue-600">
            <Image
              src="/profile.jpg" // Place your image in public/
              alt="Howard"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </motion.section>
  );
}