import { BsBrowserChrome } from 'react-icons/bs';
import { FaGithub } from 'react-icons/fa';

function ProjectCard({ title, description, stack, videoSrc, githubLink, liveLink }) {
    return (
        <div className="group relative p-5 rounded-2xl border border-white/10 backdrop-blur-md shadow-md transition-transform hover:-translate-y-1 hover:shadow-xl ">
            <div className="relative w-full h-52 overflow-hidden rounded-xl mb-4">
                <video
                    src={videoSrc}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover rounded-xl transition-transform duration-300 group-hover:scale-105"
                />
            </div>
            <h3 className="text-xl font-semibold text-accent">{title}</h3>
            <p className="text-sm text-base-content/80 mt-2 leading-relaxed">{description}</p>
            <div className="flex flex-wrap gap-2 mt-4" data-aos="fade-down">
                {stack.map((tech, i) => (
                    <span
                        key={i}
                        className="px-3 py-1 text-xs text-accent font-medium rounded-full bg-gradient-to-br from-base-200 to-base-300  shadow-sm border border-base-300"
                    >
                        {tech}
                    </span>
                ))}
            </div>
            <div className="flex gap-3 mt-5" >
                <a href={liveLink} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-accent" data-aos="fade-right">
                    <BsBrowserChrome />
                    Live Demo
                </a>
                <a href={githubLink} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-default" data-aos="fade-left">
                    <FaGithub />
                    GitHub
                </a>
            </div>
        </div>
    );
}

export default ProjectCard;
