import { useState, useEffect } from 'react';
import { HiOutlineColorSwatch } from 'react-icons/hi';
import { Github } from "lucide-react";

function Navbar() {
    const [theme, setTheme] = useState('forest');

    const navItems = [
        { label: 'Ed-Ex', href: '#edex', style: 'btn-accent' },
        { label: 'Skills', href: '#skills', style: 'btn-accent' },
        { label: 'Projects', href: '#projects', style: 'btn-accent' },
        { label: 'Services', href: '#services', style: 'btn-accent' },
        { label: 'Contact', href: '#contact', style: 'btn-accent' },
    ];

    const themes = ['aqua', 'business', 'corporate', 'dracula', 'forest'];

    const cycleTheme = () => {
        const currentIndex = themes.indexOf(theme);
        const nextIndex = (currentIndex + 1) % themes.length;
        setTheme(themes[nextIndex]);
        document.documentElement.setAttribute('data-theme', themes[nextIndex]);
    };

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    const closeDrawer = () => {
        const drawerCheckbox = document.getElementById('my-drawer-4');
        if (drawerCheckbox) drawerCheckbox.checked = false;
    };

    return (
        <section className="fixed top-0 left-0 w-full z-50 backdrop-blur-md ">
            <div className="max-w-7xl mx-auto flex justify-between items-center px-4 py-3" data-aos="fade-down">
                <a href="#home" className="text-xl md:text-2xl font-serif font-bold flex items-center gap-1">
                    <span className="text-accent">Dev-Folio</span>
                </a>
                <nav className="hidden md:flex gap-2">
                    {navItems.map(({ label, href, style }, idx) => (
                        <a
                            key={idx}
                            href={href}
                            className={`btn btn-dash btn-sm md:btn-md ${style} transition-all duration-200`}
                        >
                            {label}
                        </a>
                    ))}
                </nav>
                <div className="flex items-center gap-3">
                    <button onClick={cycleTheme} className="btn btn-sm btn-ghost text-xl">
                        <HiOutlineColorSwatch className='text-accent' />
                    </button>
                    <button className="btn btn-sm btn-soft hidden md:inline-flex">
                        <a
                            href="https://github.com/Dev-CodeBox"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1"
                        >
                            <Github className='text-sm' />Git Visit
                        </a>
                    </button>
                    <label htmlFor="my-drawer-4" className="btn btn-sm btn-ghost md:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none"
                            viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </label>
                </div>
            </div>
            <div className="drawer drawer-end z-40">
                <input id="my-drawer-4" type="checkbox" className="drawer-toggle" />
                <div className="drawer-side backdrop-blur-lg bg-base-200/80">
                    <label htmlFor="my-drawer-4" className="drawer-overlay"></label>
                    <ul className="menu p-4 w-80 min-h-full">
                        {navItems.map(({ label, href, style }, idx) => (
                            <li key={idx}>
                                <a
                                    href={href}
                                    className={`btn w-full ${style} btn-sm mb-2`}
                                    onClick={closeDrawer}
                                >
                                    {label}
                                </a>
                            </li>
                        ))}
                        <li className="mt-4">
                            <button onClick={cycleTheme} className="btn btn-outline w-full">
                                <HiOutlineColorSwatch className="text-xl mr-2" />
                                Switch Theme
                            </button>
                        </li>
                        <li className="mt-2">
                            <a
                                href="https://github.com/Dev-CodeBox"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-soft w-full"
                            >
                                Git Visit
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </section>
    );
}

export default Navbar;