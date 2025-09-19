import { useState } from 'react';
import { experiencesData } from '../data/EdExAchData';
import { FaArrowRight } from 'react-icons/fa';

const filters = ['All', 'Education', 'Experience', 'Achievements'];

function EdExAch() {
    const [filter, setFilter] = useState('Education');

    const filtered = filter === 'All'
        ? experiencesData
        : experiencesData.filter(item => item.type === filter);

    return (
        <section id="edex" className="py-20 px-4 sm:px-6 lg:px-8 relative">
            <div className="text-center mb-14" >
                <h2 className="text-4xl font-bold font-serif text-accent mb-4">
                    Education & Experience
                </h2>
                <p className="text-base-content/70 max-w-2xl mx-auto text-sm md:text-base">
                    My academic journey, work experience, and accomplishments on a unified timeline.
                </p>
                <div className="flex flex-wrap justify-center gap-3 mt-6">
                    {filters.map(f => (
                        <button
                            key={f}
                            className={`btn btn-soft font-medium ${filter === f ? 'btn-accent' : 'btn-default'
                                }`}
                            onClick={() => setFilter(f)}
                        >
                            {f}
                        </button>
                    ))}
                </div>
            </div>
            <div className="relative max-w-5xl mx-auto" >
                <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[2px] bg-base-300 rounded-full" />
                <div className="space-y-14" >
                    {filtered.map((item, idx) => {
                        const isLeft = idx % 2 === 0;
                        return (
                            <div
                                key={idx}
                                className={`relative flex flex-col md:flex-row items-center gap-5 ${isLeft ? 'md:flex-row-reverse' : ''
                                    }`}
                                data-aos={isLeft ? 'fade-up' : 'fade-down'}
                            >
                                <div className="absolute left-1/2 transform -translate-x-1/2 bg-accent w-4 h-4 rounded-full z-10 border-2 border-base-100" />

                                <div
                                    className={`w-full md:w-[46%] rounded-2xl border border-white/10 bg-base-100/10 backdrop-blur-md shadow-sm hover:shadow-md hover:scale-[1.015] transition-transform p-6 ${isLeft ? 'md:mr-auto' : 'md:ml-auto'
                                        }`}
                                >
                                    <div className="flex items-center gap-3 mb-2 text-accent text-lg font-semibold">
                                        {item.logo ? (
                                            <img src={item.logo} alt={item.title} className="w-7 h-7 rounded-md object-contain" />
                                        ) : (
                                            <span className="text-xl">
                                                {item.type === 'Education'
                                                    ? 'Education'
                                                    : item.type === 'Experience'
                                                        ? 'Experience'
                                                        : item.type === 'Achievements'
                                                            ? 'Achievements'
                                                            : 'All'}
                                            </span>
                                        )}
                                        {item.title}
                                    </div>
                                    <div className="text-base-content text-sm mb-1 font-medium">{item.institution}</div>
                                    <div className="text-xs text-base-content/70 italic mb-2">{item.duration}</div>

                                    <p className="text-sm text-base-content/80 mb-3">{item.description}</p>
                                    {item.stack && (
                                        <div className="flex flex-wrap gap-2 mt-2">
                                            {item.stack.map((tech, i) => (
                                                <span
                                                    key={i}
                                                    className="badge badge-accent px-3 py-1 text-xs font-medium rounded-full border border-base-300 shadow-sm"
                                                >
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                    {item.link && (
                                        <a
                                            href={item.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="group inline-block mt-4 text-xs font-semibold"
                                        >
                                            <div className=' flex items-center gap-1.5 text-accent'>
                                                View Profile
                                                <FaArrowRight className="text-accent transform transition-transform duration-300 group-hover:translate-x-1" />
                                            </div>
                                        </a>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

export default EdExAch;