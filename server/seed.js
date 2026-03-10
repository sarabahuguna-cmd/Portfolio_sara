require('dotenv').config();
const mongoose = require('mongoose');
const Project = require('./models/Project');

const projects = [
  {
    title: 'Bloom — Brand Identity',
    description: 'A full brand identity system for a sustainable floral boutique, including logo, palette, and collateral.',
    longDescription: 'Crafted a complete visual identity for Bloom, a sustainable floral boutique. Included logo design, typography system, color palette, packaging design, and brand guidelines.',
    category: 'creative',
    tags: ['Branding', 'Illustrator', 'Typography', 'UI/UX'],
    image: '',
    githubUrl: '',
    liveUrl: '',
    featured: true,
    year: '2024',
  },
  {
    title: 'Velvet — E-Commerce Platform',
    description: 'A full-stack MERN e-commerce platform with a cozy aesthetic, JWT auth, and Stripe payments.',
    longDescription: 'Built a complete e-commerce platform with product management, cart, checkout with Stripe, and an admin dashboard. Designed with an aesthetic dark rose theme.',
    category: 'technical',
    tags: ['React', 'Node.js', 'MongoDB', 'Stripe', 'JWT'],
    image: '',
    githubUrl: 'https://github.com',
    liveUrl: '',
    featured: true,
    year: '2024',
  },
  {
    title: 'Reverie — Photo Journal App',
    description: 'A React + Firebase photo journaling app with mood tracking, tags, and aesthetic UI.',
    longDescription: 'A personal photo journaling application that lets users capture moments with mood tags, custom captions, and date filtering. Built with React and Firebase Firestore.',
    category: 'both',
    tags: ['React', 'Firebase', 'Photography', 'UI Design'],
    image: '',
    githubUrl: 'https://github.com',
    liveUrl: '',
    featured: true,
    year: '2023',
  },
  {
    title: 'Coterie — Social Zine',
    description: 'A digital arts & culture zine website built with Next.js and a Sanity CMS backend.',
    longDescription: 'Designed and developed a digital arts zine platform with content management via Sanity CMS. Features article categorization, author profiles, and a lush editorial design.',
    category: 'both',
    tags: ['Next.js', 'Sanity CMS', 'Editorial Design', 'CSS'],
    image: '',
    githubUrl: 'https://github.com',
    liveUrl: '',
    featured: false,
    year: '2024',
  },
  {
    title: 'Petal — UI Component Library',
    description: 'A custom React component library with soft, aesthetic design tokens and Storybook documentation.',
    longDescription: 'Built a full React UI component library inspired by cottage-core aesthetics. Features 30+ components with full Storybook documentation and npm publishing.',
    category: 'technical',
    tags: ['React', 'Storybook', 'CSS Variables', 'npm'],
    image: '',
    githubUrl: 'https://github.com',
    liveUrl: '',
    featured: false,
    year: '2023',
  },
  {
    title: 'Luminary — Illustration Series',
    description: 'A digital illustration series exploring the intersection of nature, technology, and femininity.',
    longDescription: 'A personal illustration project exploring surreal landscapes where technology meets organic forms. Created in Procreate with custom brushes.',
    category: 'creative',
    tags: ['Procreate', 'Digital Art', 'Illustration', 'Character Design'],
    image: '',
    githubUrl: '',
    liveUrl: '',
    featured: false,
    year: '2024',
  },
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✨ Connected to MongoDB');
    await Project.deleteMany({});
    await Project.insertMany(projects);
    console.log(`🌸 Seeded ${projects.length} projects!`);
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
};

seed();
