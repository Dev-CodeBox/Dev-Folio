import web_development from "../assets/service/web-development.png";
import app_development from "../assets/service/app-development.png";
import ui_ux from "../assets/service/ui-ux-design.png";

const ServicesData = () => {
    const quickServices = [
        {
            title: "Web Development",
            subtitle: "20+ Projects",
            icon: web_development,
        },
        {
            title: "App Development",
            subtitle: "22+ Projects",
            icon: app_development,
        },
        {
            title: "UI/UX & Frontend",
            subtitle: "18+ Projects",
            icon: ui_ux,
        },
    ];

    const highlights = [
        {
            label: "25+",
            desc: "Projects Completed",
        },
        {
            label: "10+",
            desc: "Consulted Brands",
        },
        {
            label: "5+",
            desc: "Years Experience",
        },
    ];

    const detailedServices = [
        {
            title: "Web Development",
            desc: "Full-stack websites with React, Node.js, APIs & databases."
        },
        {
            title: "App Development",
            desc: "Cross-platform apps built with React Native."
        },
        {
            title: "UI/UX & Frontend",
            desc: "Modern, accessible interfaces with great user experience."
        }
    ];

    return { quickServices, highlights, detailedServices };
};

export default ServicesData;