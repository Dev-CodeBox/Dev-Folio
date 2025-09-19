import { Linkedin, Github } from "lucide-react";
import leetcode from '../assets/social/leetcode.png';
import gfg from '../assets/social/gfg.png';
import CodeForces from '../assets/social/codeforces.png';
import CodeChef from '../assets/social/codechef.png';

function Footer() {
    const socialLinks = [
        {
            name: "LinkedIn",
            href: "https://www.linkedin.com/in/dev-in",
            icon: Linkedin,
            color: "btn-primary",
            showLabel: true,
            isImage: false
        },
        {
            name: "GitHub",
            href: "https://github.com/Dev-CodeBox",
            icon: Github,
            color: "",
            showLabel: true,
            isImage: false
        },
        {
            name: "LeetCode",
            href: "https://leetcode.com/u/Dev-Singh/",
            icon: leetcode,
            color: "btn-warning",
            showLabel: true,
            isImage: true
        },
        {
            name: "GeeksforGeeks",
            href: "https://auth.geeksforgeeks.org/user/devraj",
            icon: gfg,
            color: "btn-success",
            showLabel: true,
            isImage: true
        },
        {
            name: "CodeForces",
            href: "https://codeforces.com/profile/Demonic-Dev",
            icon: CodeForces,
            color: "btn-accent",
            showLabel: true,
            isImage: true
        },
        {
            name: "CodeChef",
            href: "https://www.codechef.com/users/dev_cc",
            icon: CodeChef,
            color: "btn-error",
            showLabel: true,
            isImage: true
        },
    ];

    return (
        <footer className="relative bg-base-200 text-base-content pt-10 pb-0">
            <div className="text-center space-y-4 max-w-3xl mx-auto px-4">
                <h2 className="text-2xl md:text-3xl font-bold text-accent">
                    Let’s Connect
                </h2>
                <p className="text-sm text-base-content/80">
                    Got a question, collaboration idea, or just want to say hi? <br />
                    I’m always open for a good tech talk.
                </p>
                <div className="flex gap-4 mt-6 mx-1.5 flex-wrap justify-center" >
                    {socialLinks.map((social) => (
                        <a
                            key={social.name}
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`group btn btn-soft ${social.color} transition-all duration-300 hover:scale-105 flex gap-2 items-center`}
                            aria-label={`Visit ${social.name} profile`}
                        >
                            <span className="transition-transform duration-300 group-hover:scale-125">
                                {social.isImage ? (
                                    <img
                                        src={social.icon}
                                        alt={social.name}
                                        className="w-6 h-6"
                                    />
                                ) : (
                                    <social.icon size={24} />
                                )}
                            </span>
                            {social.showLabel && (
                                <span className="text-sm font-medium">
                                    {social.name}
                                </span>
                            )}
                        </a>
                    ))}
                </div>
                <p className="text-xs text-base-content/60 mt-6">
                    © {new Date().getFullYear()} Dev Raj Singh • All rights reserved
                </p>
            </div>
            <img
                src="https://capsule-render.vercel.app/api?type=waving&height=100&color=0:3730a3,50:9d174d,100:0c0a09&section=footer&reversal=true"
                alt="Footer Wave"
                width="100%"
                className="mt-2.5"
            />
        </footer>
    );
}

export default Footer;