// src/data/projects.ts
export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tech: string[];
  github?: string;
  live?: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'Portfolio Website',
    description: 'A personal portfolio website built with Next.js and Tailwind CSS.',
    image: '/images/portfolio.png',
    tech: ['Next.js', 'React', 'Tailwind CSS', 'TypeScript'],
    github: 'https://github.com/kipcolehoward-star/portfolio',
    live: 'https://yourwebsite.com',
  },
  {
    id: 2,
    title: 'E-commerce Store',
    description: 'A full-stack e-commerce application with product catalog and shopping cart.',
    image: '/images/ecommerce.png',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    github: 'https://github.com/kipcolehoward-star/ecommerce-store',
    live: 'https://ecommerce.yourwebsite.com',
  },
  {
    id: 3,
    title: 'Blog Platform',
    description: 'A modern blog platform with markdown support and user authentication.',
    image: '/images/blog.png',
    tech: ['Next.js', 'React', 'Firebase', 'Tailwind CSS'],
    github: 'https://github.com/kipcolehoward-star/blog-platform',
    live: 'https://blog.yourwebsite.com',
  },
  {
    id: 4,
    title: 'Blog Platform',
    description: 'A modern blog platform with markdown support and user authentication.',
    image: '/images/blog.png',
    tech: ['Next.js', 'React', 'Firebase', 'Tailwind CSS'],
    github: 'https://github.com/kipcolehoward-star/blog-platform',
    live: 'https://blog.yourwebsite.com',
  },
];
