import { Linkedin, Github } from "lucide-react";
import LeetCode from '../assets/social/leetcode.png';
import GFG from '../assets/social/gfg.png';
import CodeForces from '../assets/social/codeforces.png';
import CodeChef from '../assets/social/codechef.png';

function Social() {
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
            icon: LeetCode,
            color: "btn-warning",
            showLabel: true,
            isImage: true
        },
        {
            name: "GeeksforGeeks",
            href: "https://www.geeksforgeeks.org/user/dev_singh/",
            icon: GFG,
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
    );
}

export default Social;