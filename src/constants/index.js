import { meta, shopify, starbucks, tesla } from "../assets/images";
import {
    car,
    contact,
    css,
    estate,
    express,
    git,
    github,
    html,
    javascript,
    linkedin,
    mongodb,
    motion,
    mui,
    nextjs,
    nodejs,
    pricewise,
    react,
    redux,
    sass,
    snapgram,
    summiz,
    tailwindcss,
    threads,
    typescript
} from "../assets/icons";

export const skills = [
    {
        imageUrl: css,
        name: "CSS",
        type: "Frontend",
    },
    {
        imageUrl: express,
        name: "Express",
        type: "Backend",
    },
    {
        imageUrl: git,
        name: "Git",
        type: "Version Control",
    },
    {
        imageUrl: github,
        name: "GitHub",
        type: "Version Control",
    },
    {
        imageUrl: html,
        name: "HTML",
        type: "Frontend",
    },
    {
        imageUrl: javascript,
        name: "JavaScript",
        type: "Frontend",
    },
    {
        imageUrl: mongodb,
        name: "MongoDB",
        type: "Database",
    },
    // {
    //     imageUrl: motion,
    //     name: "Motion",
    //     type: "Animation",
    // },
    // {
    //     imageUrl: mui,
    //     name: "Material-UI",
    //     type: "Frontend",
    // },
    // {
    //     imageUrl: nextjs,
    //     name: "Next.js",
    //     type: "Frontend",
    // },
    {
        imageUrl: nodejs,
        name: "Node.js",
        type: "Backend",
    },
    {
        imageUrl: react,
        name: "React",
        type: "Frontend",
    },
    // {
    //     imageUrl: redux,
    //     name: "Redux",
    //     type: "State Management",
    // },
    // {
    //     imageUrl: sass,
    //     name: "Sass",
    //     type: "Frontend",
    // },
    {
        imageUrl: tailwindcss,
        name: "Tailwind CSS",
        type: "Frontend",
    },
    // {
    //     imageUrl: typescript,
    //     name: "TypeScript",
    //     type: "Frontend",
    // }
];

export const experiences = [
    {
        title: "Web Developer",
        company_name: "Bharat Intern",
        icon: starbucks,
        iconBg: "#accbe1",
        date: "Nov 10,2023 - Dec 10,2023",
        points: [
           "Built and styled responsive web pages using HTML, CSS, and JavaScript.",
            "Converted UI designs into clean, functional, and user-friendly web interfaces.",
             "Ensured cross-browser compatibility and mobile responsiveness.",
              "Debugged issues and improved website performance and usability.",
        ],
    },
    {
        title: "MernStack Developer",
        company_name: "INDIBUS Software Solutions Pvt. Ltd.",
        icon: tesla,
        iconBg: "#fbc3bc",
        date: "Sept 2025 - Feb 2025",
        points: [
            "Developed and maintained scalable full-stack applications using MongoDB, Express.js, React.js, and Node.js in a production environment.",
            "Designed and implemented secure and efficient RESTful APIs, ensuring smooth integration between frontend and backend systems.",
            "Optimized database performance by writing efficient queries and managing data using MongoDB.",
            "Implemented authentication and authorization mechanisms using JWT and followed best security practices.",
        ],
    },
    // {
    //     title: "Web Developer",
    //     company_name: "Shopify",
    //     icon: shopify,
    //     iconBg: "#b7e4c7",
    //     date: "Jan 2022 - Jan 2023",
    //     points: [
    //         "Developing and maintaining web applications using React.js and other related technologies.",
    //         "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
    //         "Implementing responsive design and ensuring cross-browser compatibility.",
    //         "Participating in code reviews and providing constructive feedback to other developers.",
    //     ],
    // },
    // {
    //     title: "Full stack Developer",
    //     company_name: "Meta",
    //     icon: meta,
    //     iconBg: "#a2d2ff",
    //     date: "Jan 2023 - Present",
    //     points: [
    //         "Developing and maintaining web applications using React.js and other related technologies.",
    //         "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
    //         "Implementing responsive design and ensuring cross-browser compatibility.",
    //         "Participating in code reviews and providing constructive feedback to other developers.",
    //     ],
    // },
];

export const socialLinks = [
    {
        name: 'Contact',
        iconUrl: contact,
        link: '/contact',
    },
    {
        name: 'GitHub',
        iconUrl: github,
        link: 'https://github.com/jacobhimanshu',
    },
    {
        name: 'LinkedIn',
        iconUrl: linkedin,
        link: 'https://www.linkedin.com/in/himanshu-maurya-529181288/',
    }
];

export const projects = [
    {
        iconUrl: pricewise,
        theme: 'btn-back-red',
        name: 'AI Text-to-Image Generator (MERNSTACK)',
       description: "Built an AI-based text-to-image generator that allows users to create images from textual prompts, focusing on performance, usability, and clean UI.",

        link: 'https://frontend-text-to-image-ai-website.vercel.app/',
       
    },
    {
        iconUrl: threads,
        theme: 'btn-back-green',
        name: 'Idea Incubator System (MERNSTACK)',
        description: "Built a full-stack Idea Incubator platform where users can share ideas, provide feedback, and engage in discussions to refine and improve concepts.",
        link: 'https://idea-incubator-systemfrontend.vercel.app/',
    },
    {
        iconUrl: car,
        theme: 'btn-back-blue',
        name: 'Employee Management System (MERNSTACK)',
       description: "Built an Employee Management System to efficiently handle employee data, including adding, updating, and organizing records in a centralized system.",

        link: 'https://employee-management-app-frontent.vercel.app/',
    },
    {
        iconUrl: snapgram,
        theme: 'btn-back-pink',
        name: 'GitHub Repo Search & Bookmark(Reactjs)',
       description: "Developed a GitHub Repository Search and Bookmark application that allows users to search repositories and save favorites for quick access.",
        link: 'https://github-rep-search-and-bookmark.vercel.app/',
    },
    {
        iconUrl: estate,
        theme: 'btn-back-black',
        name: 'Login/SignUp (MERN)',
        description: "Developed a secure login and signup system enabling users to create accounts and authenticate seamlessly.",
        link: 'https://frontend-complete-login-signup-mern.vercel.app/',
    },
    {
        iconUrl: summiz,
        theme: 'btn-back-yellow',
        name: 'Todo List (Reactjs)',
        description: "Developed a Todo List application that allows users to add, manage, and delete daily tasks efficiently.",
        link: 'https://todolistmodern.netlify.app/',
    }
];