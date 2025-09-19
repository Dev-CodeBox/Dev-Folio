import { useState } from 'react';
import ProjectCard from './ProjectCard';
import projectsData from '../data/ProjectsData';

const categories = ['All', 'Frontend', 'Backend', 'Full Stack', 'Mobile Apps'];

function Projects() {
    const [selectedCategory, setSelectedCategory] = useState('Full Stack');

    const filtered = selectedCategory === 'All'
        ? projectsData
        : projectsData.filter(p => p.category === selectedCategory);

    return (
        <section id="projects" className="min-h-screen px-6 py-20">
            <div className="text-center mb-12">
                <h2 className="text-4xl font-bold font-serif text-accent mb-3">Featured Projects</h2>
                <p className="text-base-content/70 max-w-2xl mx-auto text-sm md:text-base">
                    A curated set of full-stack apps I’ve built — frontend to backend.
                </p>
                <div className="flex flex-wrap justify-center gap-3 mt-6" data-aos="fade-up">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            className={`btn btn-soft font-medium  ${selectedCategory === cat
                                ? 'btn-accent '
                                : 'btn-default'
                                }`}
                            onClick={() => setSelectedCategory(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto" data-aos="fade-up">
                {filtered.map(project => (
                    <ProjectCard key={project.id} {...project} />
                ))}
            </div>
        </section>
    );
}

export default Projects;
