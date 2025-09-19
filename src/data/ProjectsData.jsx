import AIResumeAnalyzerVideo from '../assets/Project/AI Resume Analyzer.mp4';
import CafeWasteInsightSystemVideo from '../assets/Project/Cafe Waste Insight System.mp4';
import GIFGeneratorVideo from '../assets/Project/GIFGenerator.mp4';
import ImageGalleryVideo from '../assets/Project/ImageGallery.mp4';
import ModernChairVideo from '../assets/Project/ModernChair.mp4';
import ParallaxVideo from '../assets/Project/Parallex.mp4';
import ReadmeDevVideo from '../assets/Project/readme.dev.mp4';
import ShoppingCartVideo from '../assets/Project/ShoppingCart.mp4';
import SmartComplaintManagementSystemVideo from '../assets/Project/Smart Complaint Management System.mp4';
import TextSummarizerVideo from '../assets/Project/Text Summarizer.mp4';
import TopCoursesVideo from '../assets/Project/TopCourses.mp4';
import TravelWithDevVideo from '../assets/Project/TravelWithDev.mp4';
import WeatherAppVideo from '../assets/Project/WeatherApp.mp4';


const projectsData = [
    {
        id: 1,
        title: 'Cafe Waste Insight System',
        category: 'Full Stack',
        description: 'A full-stack web application that helps cafe administrators track food preparation, consumption, and waste in real time, reducing costs and supporting sustainability.',
        stack: ['Node.js', 'Express.js', 'MongoDB', 'React.js', 'Tailwind CSS', 'Twilio API'],
        videoSrc: CafeWasteInsightSystemVideo,
        githubLink: 'https://github.com/Dev-CodeBox/Cafe-Waste-Insight-System',
        liveLink: 'https://cafe-waste-insight-system.vercel.app/',
    },
    {
        id: 2,
        title: 'Smart Complaint Management System',
        category: 'Full Stack',
        description: 'A citizen complaint management system with user authentication, image and location-based complaint registration, and an admin dashboard to track and resolve issues.',
        stack: ['React.js', 'Tailwind CSS', 'DaisyUI', 'Node.js', 'Express.js', 'MongoDB', 'Cloudinary', 'JWT'],
        videoSrc: SmartComplaintManagementSystemVideo,
        githubLink: 'https://github.com/Dev-CodeBox/Smart-Complaint-Management-System',
        liveLink: 'https://smart-complaint-management-system.vercel.app',
    },
    {
        id: 3,
        title: 'README.dev',
        category: 'Full Stack',
        description: 'A full-stack web application that empowers developers to effortlessly generate well-structured README.md files by simply entering project content.',
        stack: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'React Markdown'],
        videoSrc: ReadmeDevVideo,
        githubLink: 'https://github.com/Dev-CodeBox/readme.dev',
        liveLink: 'https://readmedev.vercel.app/',
    },
    {
        id: 4,
        title: 'AI Resume Analyzer',
        category: 'Backend',
        description: 'A Django web app that analyzes PDF resumes and provides an AI-generated job-fit score, personalized feedback, and suggested career roles using Groq API.',
        stack: ['Python', 'Django', 'Groq API', 'Tailwind CSS', 'Vanilla JS'],
        videoSrc: AIResumeAnalyzerVideo,
        githubLink: 'https://github.com/Dev-CodeBox/resume_analyzer',
        liveLink: 'https://resume-analyzer-up88.onrender.com',
    },
    {
        id: 5,
        title: 'AI Text Summarizer',
        category: 'Backend',
        description: 'A simple yet powerful AI text summarization web app built with Django. Users can input a paragraph, choose a tone and summary length, and receive an AI-generated summary.',
        stack: ['Python', 'Django', 'Groq API', 'Tailwind CSS'],
        videoSrc: TextSummarizerVideo,
        githubLink: 'https://github.com/Dev-CodeBox/text_summarizer',
        liveLink: 'https://text-summarizer-pq79.onrender.com',
    },
    {
        id: 6,
        title: 'Shopping Cart',
        category: 'Frontend',
        description: 'A responsive shopping cart application built using modern React principles, where users can browse products, add/remove them to/from a cart, and navigate seamlessly between pages.',
        stack: ['React.js', 'React Router', 'Redux Toolkit', 'Tailwind CSS'],
        videoSrc: ShoppingCartVideo,
        githubLink: 'https://github.com/Dev-CodeBox/Shopping-Cart',
        liveLink: 'https://cerulean-fenglisu-cc49d5.netlify.app/',
    },
    {
        id: 7,
        title: 'GIF Generator',
        category: 'Frontend',
        description: 'An interactive web app where users can generate random GIFs or search for specific ones using the Giphy API. Axios handles requests for a seamless experience.',
        stack: ['React.js', 'Tailwind CSS', 'Axios', 'Giphy API'],
        videoSrc: GIFGeneratorVideo,
        githubLink: 'https://github.com/Dev-CodeBox/Gif-Generator',
        liveLink: 'https://gif-giphy-generator.netlify.app/',
    },
    {
        id: 8,
        title: 'Top Courses App',
        category: 'Frontend',
        description: 'A responsive app to browse and filter courses by category. Features include a like/unlike system with real-time toast notifications for user actions.',
        stack: ['React.js', 'Tailwind CSS', 'React Hot Toast'],
        videoSrc: TopCoursesVideo,
        githubLink: 'https://github.com/Dev-CodeBox/Top-Courses',
        liveLink: 'https://all-top-courses.netlify.app/',
    },
    {
        id: 9,
        title: 'Travel With Dev',
        category: 'Frontend',
        description: 'A travel blog website showcasing tourist destinations with a "Not Interested" button to remove places and a "Refresh" button to reload the list.',
        stack: ['React.js', 'Tailwind CSS'],
        videoSrc: TravelWithDevVideo,
        githubLink: 'https://github.com/Dev-CodeBox/Travel-With-Dev',
        liveLink: 'https://travel-with-dev.netlify.app/',
    },
    {
        id: 10,
        title: 'Weather App',
        category: 'Frontend',
        description: 'A responsive weather app that fetches real-time weather data via API and uses the Geolocation API to display conditions based on the user\'s location.',
        stack: ['HTML', 'CSS', 'JavaScript', 'API', 'Geolocation API'],
        videoSrc: WeatherAppVideo,
        githubLink: 'https://github.com/Dev-CodeBox/Weather-App',
        liveLink: 'https://weather-fetch-app.netlify.app/',
    },
    {
        id: 11,
        title: 'Adventure Scroll App',
        category: 'Frontend',
        description: 'An immersive web app with a parallax effect, where background elements move at different speeds to add depth to adventure-themed visuals.',
        stack: ['HTML', 'CSS', 'JavaScript'],
        videoSrc: ParallaxVideo,
        githubLink: 'https://github.com/Dev-CodeBox/Parallex-Effect',
    },
    {
        id: 12,
        title: 'Modern Chair UI',
        category: 'Frontend',
        description: 'A visually appealing product showcase page for a modern chair, with smooth animations and responsive design for e-commerce inspiration.',
        stack: ['HTML', 'CSS', 'JavaScript'],
        videoSrc: ModernChairVideo,
        githubLink: 'https://github.com/Dev-CodeBox/Modern-Chair',
        liveLink: 'https://mymodernchairweb.netlify.app/',
    },
    {
        id: 13,
        title: 'Image Gallery App',
        category: 'Frontend',
        description: 'A responsive image gallery app with a clean design, hover effects for zoom or captions, and mobile-friendly layouts using Flexbox or Grid.',
        stack: ['HTML', 'CSS'],
        videoSrc: ImageGalleryVideo,
        githubLink: 'https://github.com/Dev-CodeBox/Image-Gallery',
    },
];

export default projectsData;