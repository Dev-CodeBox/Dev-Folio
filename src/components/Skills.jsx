import { skills } from "../data/SkillsData";

const categories = [...new Set(skills.map(skill => skill.category))];

const SkillBadge = ({ icon, name, color }) => (
    <div className="flex items-center gap-2 px-3 py-1 border border-white/20 rounded-md text-sm duration-200 shadow-sm transition-transform  hover:scale-105 hover:shadow-md" data-aos="fade-up">
        <span className="text-lg" style={{ color }}>
            {icon}
        </span>
        <span>{name}</span>
    </div>
);

const SkillCard = ({ title, skills }) => (
    <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 shadow-lg">
        <h3 className="text-xl font-semibold text-center text-accent mb-4" data-aos="fade-down">{title}</h3>
        <div className="flex flex-wrap gap-3 justify-center">
            {skills.map((skill, index) => (
                <SkillBadge
                    key={index}
                    icon={skill.icon}
                    name={skill.name}
                    color={skill.color}
                />
            ))}
        </div>
    </div>
);

const Skills = () => (
    <section id="skills" className="min-h-screen px-4 py-20 relative">
        <div className="absolute inset-0 pointer-events-none opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]" />
        <h2 className="text-4xl font-bold text-center text-accent mb-4">
            My Technical Toolbox
        </h2>
        <p className="text-center text-base-content/80 max-w-3xl mx-auto mb-10 md:text-lg">
            My stack for building full-stack apps — UI to backend.
        </p>
        <div className="max-w-6xl mx-auto grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => {
                const filteredSkills = skills.filter(skill => skill.category === category);
                return (
                    <SkillCard key={category} title={category} skills={filteredSkills} />
                );
            })}
        </div>
    </section>
);

export default Skills;
