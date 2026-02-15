'use client';

import { motion } from 'framer-motion';

import Image from 'next/image';
import Link from 'next/link';
import { FiExternalLink, FiGithub } from 'react-icons/fi';
import { projects } from '@/data/projects';

// Define Project type
type Project = {
  id: number;
  title: string;
  description: string;
  tech: string[];
  image: string;
  live?: string;    // optional
  github?: string;  // optional
  results?: string; // optional
};

export default function Projects() {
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
        <h2 className="text-3xl font-bold text-center mb-12">Featured Projects</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project: Project) => (
            <div
              key={project.id}
              className="bg-white dark:bg-gray-900 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition"
            >
              {/* Project Image */}
              <div className="relative h-48 w-full">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Project Details */}
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">{project.description}</p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, index) => (
                    <span
                      key={`${project.id}-${index}`}
                      className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Results */}
                {project.results && (
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                    📈 {project.results}
                  </p>
                )}

                {/* Links */}
                <div className="flex space-x-4">
                  {project.live && (
                    <Link
                      href={project.live}
                      target="_blank"
                      className="flex items-center text-blue-600 hover:underline"
                    >
                      <FiExternalLink className="mr-1" /> Live
                    </Link>
                  )}
                  {project.github && (
                    <Link
                      href={project.github}
                      target="_blank"
                      className="flex items-center text-gray-700 dark:text-gray-300 hover:underline"
                    >
                      <FiGithub className="mr-1" /> Code
                    </Link>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
