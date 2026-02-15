'use client';

import { motion } from 'framer-motion';
export default function About() {
  return (
    <motion.section
      id="about"
      className="py-20 bg-gray-50 dark:bg-gray-800"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }} // animate once when 30% visible
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12">About Me</h2>
        <div className="max-w-3xl mx-auto text-lg text-gray-700 dark:text-gray-300 space-y-4">
          <p>
            I'm a passionate developer and trader with experience in building scalable web applications and analyzing financial markets. My background in computer science and self-taught trading journey have given me a unique perspective on system thinking and risk management.
          </p>
          <p>
            Currently, I'm focused on creating tools that bridge the gap between technology and trading, helping others make informed decisions through data.
          </p>
          <p>
            I believe in clean code, continuous learning, and sharing knowledge.
          </p>
        </div>
      </div>
    </motion.section>
  );
}