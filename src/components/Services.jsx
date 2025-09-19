import { FaArrowRight } from "react-icons/fa";
import ServicesData from "../data/ServicesData";

function Services() {
    const { quickServices, highlights, detailedServices } = ServicesData();

    return (
        <section id="services" className=" relative min-h-screen text-accent py-20 px-6">
            <div className="absolute inset-0 pointer-events-none opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]" />
            <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-start">
                <div data-aos="fade-right">
                    <h2 className="text-4xl font-bold text-accent mb-4">
                        What Can I Do For <br className="hidden md:block" /> Your Needs
                    </h2>
                    <p className="text-base-content/80 mb-8 max-w-md">
                        It is easier to entrust the work to the experts because they are
                        able to provide the best results with reliable quality.
                    </p>
                    <div className="grid grid-cols-3 gap-4 mb-10">
                        {highlights.map((item, idx) => (
                            <div
                                key={idx}
                                className="bg-base-200 rounded-xl px-4 py-6 text-center shadow-sm backdrop-blur-md border border-base-300 p-6 hover:-translate-y-1 transition"
                            >
                                <h3 className="text-lg font-bold text-accent">{item.label}</h3>
                                <p className="text-sm mt-1">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                    <div className="space-y-6">
                        {quickServices.map((item, idx) => (
                            <div
                                key={idx}
                                className="group flex items-center justify-between hover:bg-base-300 px-4 py-3 rounded-xl transition backdrop-blur-md border border-base-300 p-6 shadow-md hover:-translate-y-1"
                            >
                                <div className="flex items-center gap-4">
                                    <img
                                        src={item.icon}
                                        alt={item.title}
                                        className="w-12 h-12 object-cover rounded-lg transition hover:translate-y-1"
                                    />
                                    <div>
                                        <h4 className="text-accent font-semibold">{item.title}</h4>
                                        <p className="text-sm text-base-content/60">{item.subtitle}</p>
                                    </div>
                                </div>
                                <FaArrowRight className="text-accent transform transition-transform duration-300 group-hover:translate-x-1" />
                            </div>
                        ))}
                    </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6" data-aos="fade-left">
                    {detailedServices.map((service, idx) => (
                        <div
                            key={idx}
                            className="bg-base-200 p-6 rounded-xl shadow-md hover:-translate-y-1 transition backdrop-blur-md border border-base-300 "
                        >
                            <h3 className="text-lg font-bold text-accent">{service.title}</h3>
                            <p className="text-sm text-base-content/80 mt-2">{service.desc}</p>
                            <button className="text-accent text-sm mt-3 hover:underline">
                                show more →
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
