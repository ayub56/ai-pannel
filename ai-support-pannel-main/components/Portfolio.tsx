import React, { useState } from 'react';
import type { Project } from '../types';
import { GitHubIcon } from './icons/GitHubIcon';
import { LinkedInIcon } from './icons/LinkedInIcon';
import { generateProfileImage } from '../services/geminiService';

const projects: Project[] = [
  {
    title: 'E-Commerce Platform',
    description: 'A full-featured online store built with React, Node.js, and MongoDB. Includes payment gateway integration and an admin dashboard.',
    imageUrl: 'https://images.unsplash.com/photo-1522199755839-a2bacb67c546?w=500&q=80',
    liveUrl: '#',
    githubUrl: '#',
    tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
  },
  {
    title: 'AI-Powered Recipe Generator',
    description: 'A web app that uses the Gemini API to generate unique cooking recipes based on user-provided ingredients and preferences.',
    imageUrl: 'https://images.unsplash.com/photo-1495195129352-aeb3c65e5e6e?w=500&q=80',
    liveUrl: '#',
    githubUrl: '#',
    tags: ['Next.js', 'Gemini API', 'Tailwind CSS'],
  },
];

const skills: string[] = [
  'JavaScript (ES6+)', 'TypeScript', 'React', 'Node.js', 'Python',
  'Express.js', 'MongoDB', 'SQL', 'REST APIs', 'GraphQL', 'Docker', 'Git', 'Gemini API'
];

const Portfolio: React.FC = () => {
  const [avatarUrl, setAvatarUrl] = useState('https://i.pravatar.cc/150?u=alexdoe');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateAvatar = async () => {
    setIsGenerating(true);
    setError(null);
    const prompt = "A professional, minimalist, abstract avatar for a web developer's portfolio, vibrant colors, clean lines, tech theme";
    try {
      const base64Image = await generateProfileImage(prompt);
      const imageUrl = `data:image/jpeg;base64,${base64Image}`;
      setAvatarUrl(imageUrl);
    } catch (err) {
      setError('Could not generate image. Please try again.');
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="animate-fade-in">
      <section className="flex flex-col md:flex-row items-center text-center md:text-left md:space-x-8 p-4 bg-gray-50 rounded-lg">
        <div className="relative flex-shrink-0">
           <img 
            src={avatarUrl} 
            alt="Alex Doe" 
            className="w-36 h-36 rounded-full object-cover border-4 border-primary shadow-lg"
          />
          {isGenerating && (
            <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center">
              <div className="w-8 h-8 border-4 border-t-white border-gray-400 rounded-full animate-spin"></div>
            </div>
          )}
        </div>

        <div className="mt-4 md:mt-0">
          <h1 className="text-4xl font-bold text-dark">Alex Doe</h1>
          <p className="text-secondary text-xl font-medium mt-1">Full-Stack Developer & AI Enthusiast</p>
          <p className="mt-3 text-gray-600 max-w-2xl">
            Passionate developer with a knack for building elegant and efficient web solutions.
            Graduate of the Saylani Web & Mobile App Development program.
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center md:justify-start gap-4">
            <div className="flex space-x-4">
              <a href="#" className="text-gray-500 hover:text-primary transition-colors"><GitHubIcon /></a>
              <a href="#" className="text-gray-500 hover:text-primary transition-colors"><LinkedInIcon /></a>
            </div>
             <button
              onClick={handleGenerateAvatar}
              disabled={isGenerating}
              className="px-4 py-2 text-sm bg-primary text-white rounded-full shadow-md hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center"
            >
                {isGenerating ? 'Generating...' : 'Generate AI Avatar'}
            </button>
          </div>
           {error && <p className="text-red-500 text-xs mt-2 text-center md:text-left">{error}</p>}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-3xl font-bold text-primary mb-4">My Skills</h2>
        <div className="flex flex-wrap gap-2">
          {skills.map(skill => (
            <span key={skill} className="bg-secondary/20 text-secondary text-sm font-semibold px-3 py-1 rounded-full">
              {skill}
            </span>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-3xl font-bold text-primary mb-6">My Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map(project => (
            <div key={project.title} className="bg-white border border-gray-200 rounded-lg shadow-md overflow-hidden transition-transform hover:scale-105 duration-300">
              <img src={project.imageUrl} alt={project.title} className="w-full h-48 object-cover"/>
              <div className="p-5">
                <h3 className="text-xl font-bold text-dark">{project.title}</h3>
                <div className="flex flex-wrap gap-2 my-2">
                  {project.tags.map(tag => (
                     <span key={tag} className="bg-gray-200 text-gray-700 text-xs font-medium px-2 py-0.5 rounded-md">
                       {tag}
                     </span>
                  ))}
                </div>
                <p className="text-gray-600 mb-4">{project.description}</p>
                <div className="flex space-x-4">
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">Live Demo</a>
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">GitHub</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
