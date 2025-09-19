import { Typewriter } from 'react-simple-typewriter';
import img from '../assets/img.jpg';

function Main() {
    return (
        <main id="home" className="relative w-full mt-24 px-6 py-20 md:py-28 lg:py-34 flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-28">
            <div className="absolute inset-0 pointer-events-none opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]" />
            <div className="relative w-72 h-72 group z-10" data-aos="fade-right">
                <div className="absolute inset-0 rounded-xl bg-white/60 dark:bg-white/10 backdrop-blur-md ring-1 ring-gray-300 dark:ring-white/20 rotate-6 group-hover:rotate-8 transition-transform duration-300 ease-in-out z-0 shadow-lg" />
                <div className="absolute inset-0 rounded-xl bg-white/40 dark:bg-white/10 backdrop-blur-md ring-1 ring-gray-300 dark:ring-white/20 -rotate-6 group-hover:-rotate-8 transition-transform duration-300 ease-in-out z-0 shadow-md" />
                <img
                    src={img}
                    alt="Dev Raj Singh profile image"
                    className="relative z-10 w-full h-full object-cover rounded-xl border-4 border-white shadow-xl dark:shadow-lg"
                />
            </div>
            <div className="flex flex-col text-center lg:text-left items-center lg:items-start max-w-xl" data-aos="fade-left">
                <h1 className="text-xl md:text-2xl lg:text-4xl font-bold font-serif">
                    Hi, I'm <span className="text-accent">Dev Raj Singh</span>
                </h1>
                <h2 className="text-lg md:text-xl mt-3 text-primary font-mono">
                    <Typewriter
                        words={[
                            'MERN Stack Developer',
                            'Node.js & Django Backend Dev',
                            'API & Database Specialist',
                            'AI Integration Expert',
                        ]}
                        loop={true}
                        cursor
                        cursorStyle="_"
                        typeSpeed={90}
                        deleteSpeed={10}
                        delaySpeed={2000}
                    />
                </h2>
                <p className="mt-4 text-sm md:text-base font-light max-w-md">
                    I develop full-stack applications, design scalable backends with Node.js and Django, integrate AI solutions, and turn complex problems into clean, efficient code.
                </p>
                <div className="mt-8 flex flex-wrap gap-4 justify-center lg:justify-start">
                    <a
                        href="/Dev-Raj-Singh-Resume.pdf"
                        download="Dev-Raj-Singh-Resume.pdf"
                        className="btn btn-outline btn-primary"
                        aria-label="Download Resume"
                    >
                        Resume
                    </a>
                    <a href="#contact">
                        <button aria-label="Contact Me" className="btn btn-outline btn-accent">Contact Me</button>
                    </a>
                </div>
            </div>
        </main>
    );
}

export default Main;