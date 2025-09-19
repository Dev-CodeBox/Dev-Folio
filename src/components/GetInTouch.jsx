import { FaLinkedin } from "react-icons/fa";

function GetInTouch() {
    return (
        <section id="contact" className="py-20 px-6 sm:px-8 md:px-12 bg-base-100 text-base-content">
            <div className="max-w-3xl mx-auto text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-accent mb-4">
                    Get in Touch
                </h2>
                <p className="text-md md:text-lg text-gray-600 dark:text-gray-400 mb-6">
                    Want to chat? Just shoot me a DM with a direct question on LinkedIn.
                    I'm always open to discussing new ideas, opportunities, or just geeking out over tech!
                </p>
                <a
                    href="https://www.linkedin.com/in/dev-in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-accent text-black font-medium px-6 py-3 rounded-full hover:bg-warning/90 transition"
                >
                    <FaLinkedin className="text-xl" />
                    Connect on LinkedIn
                </a>
            </div>
        </section>
    );
}

export default GetInTouch;
