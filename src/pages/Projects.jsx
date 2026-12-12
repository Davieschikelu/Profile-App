import React from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

export default function Projects() {
    const projects = [
         {
            id: 1,
            title: "Clip to Plan",
            description: "A workout planning application where you upload videos and create personalized workout plans.",
            link: "https://clip-to-plan.vercel.app/",
            tags: ["HTML/CSS", "JavaScript", "Mobile First", "Responsive Design"],
            image: "/clip.png"
        },
        {
            id: 2,
            title: "Valentine App",
            description: "A couple application where individuals can create questions or write letters to their spouses.",
            link: "https://valentine-kappa-khaki.vercel.app/",
            tags: ["React", "Tailwind", "Fullstack"],
            image: "/thrive.png"
        },
        {
            id: 3,
            title: "Hair Salon Website",
            description: "A modern, responsive website for a luxury hair salon.",
            link: "https://barbing-salon-demo.vercel.app/",
            tags: ["Frontend", "HTML/CSS", "JavaScript","React"],
            image: "/barb.png"
        },
        {
            id: 4,
            title: "We Vote App",
            description: "A secure voting application where individuals can either create an election or vote for their preferred candidate.",
            link: "https://we-vote-theta.vercel.app/",
            tags: ["React", "Authentication", "State Management"],
            image: "/wevote.png"
        },
        {
            id: 5,
            title: "Fashion Brand Web Concept",
            description: "A simple, highly responsive and visually appealing website for a premium fashion brand (Louis Vuitton inspired).",
            link: "https://louis-vuitton-omega.vercel.app/",
            tags: ["Responsive Design", "UI/UX", "CSS"],
            image: "/ecomerce.png"
        },
        {
            id: 6,
            title: "Loan Management Website",
            description: "A clean, simple loan offering website designed with user accessibility in mind.",
            link: "https://davieschikelu.github.io/loan-website2/",
            tags: ["Frontend", "HTML/CSS", "JavaScript"],
            image: "/loan.png"
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
            <div className="max-w-6xl mx-auto">
                <header className="mb-16 text-center">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
                        Selected Works
                    </h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        A showcase of my recent formal projects, demonstrating expertise in frontend development, responsive design, and fullstack problem-solving.
                    </p>
                    <div className="mt-6 flex justify-center">
                        <a 
                            href="https://github.com/Davieschikelu" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-3 border border-gray-300 shadow-sm text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 hover:text-amber-800 transition-colors duration-200"
                        >
                            <FaGithub className="w-5 h-5" />
                            View GitHub Profile
                        </a>
                    </div>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projects.map((project) => (
                        <div 
                            key={project.id} 
                            className="group flex flex-col bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg hover:border-amber-700 hover:-translate-y-1 transition-all duration-300"
                        >
                            <div className="w-full h-48 md:h-56 overflow-hidden bg-gray-100">
                                {project.image ? (
                                    <img 
                                        src={project.image} 
                                        alt={project.title} 
                                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                                        No Image
                                    </div>
                                )}
                            </div>
                            <div className="p-8 flex flex-col flex-grow">
                                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-amber-800 transition-colors duration-200">
                                    {project.title}
                                </h3>
                                <p className="text-gray-600 mb-6 flex-grow leading-relaxed">
                                    {project.description}
                                </p>
                                <div className="mt-auto pt-6 border-t border-gray-100 flex items-center justify-between">
                                    <div className="flex flex-wrap gap-2">
                                        {project.tags.slice(0, 3).map(tag => (
                                            <span key={tag} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                    <a 
                                        href={project.link} 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        className="text-gray-400 hover:text-amber-700 transition-colors duration-200"
                                        aria-label={`Visit ${project.title}`}
                                    >
                                        <FaExternalLinkAlt className="w-5 h-5" />
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}