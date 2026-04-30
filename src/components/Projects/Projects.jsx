// Projects.jsx

const projects = [
    {
        title: "Chicky Cart",
        subtitle: "Full Stack E-Commerce Platform",
        period: "2024 – 2025",
        stack: ["Laravel", "React.js", "Tailwind CSS", "REST API", "MySQL"],
        points: [
            "Designed a Laravel REST API backend with endpoints for product management, order processing, and JWT-based user authentication supporting multiple user roles.",
            "Built a React.js frontend with component-based architecture, client-side routing via React Router, and global state management using Context API and hooks.",
            "Implemented a mobile-first responsive UI with Tailwind CSS and integrated a secure payment pipeline backed by a normalized MySQL database.",
        ],
    },
    {
        title: "Laravel E-Commerce REST API",
        subtitle: "Backend API Project",
        period: "2025",
        stack: ["Laravel", "PHP", "MySQL", "Sanctum", "Stripe"],
        points: [
            "Architected a full-featured REST API covering product catalog, cart management, order lifecycle, and Stripe payment gateway integration with webhook handling.",
            "Enforced role-based access control (admin, vendor, customer) with Sanctum and JWT authentication via custom Middleware protecting all API routes.",
            "Eliminated N+1 query issues using Eloquent ORM eager loading, significantly reducing API response times across high-traffic endpoints.",
        ],
    },
    {
        title: "Dropkrate",
        subtitle: "Live Production Frontend",
        period: "2025",
        stack: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS"],
        points: [
            "Delivered the frontend of a live e-commerce platform with reusable UI components, dark/light theme support, and fully responsive layouts across all screen sizes.",
            "Improved Lighthouse performance score through lazy loading, image optimization, and removal of render-blocking resources.",
        ],
    },
];

const Projects = () => {
    return (
        <div className="text-white px-6 md:px-16 lg:px-24 py-16">

            {/* Heading */}
            <h1 className="text-3xl sm:text-4xl font-bold mb-10 text-center md:text-left">
                My <span className="text-[#465697]">Projects</span>
            </h1>

            {/* Grid — mobile: 1 col, tablet: 2 col, desktop: 3 col */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((proj, index) => (
                    <div
                        key={index}
                        className="bg-[#222b52] rounded-2xl p-6 flex flex-col gap-4 hover:border border-[#465697] transition"
                    >

                        {/* Title + Period */}
                        <div className="flex items-start justify-between gap-2">
                            <div>
                                <h2 className="text-lg font-bold text-white">{proj.title}</h2>
                                <p className="text-sm text-[#465697]">{proj.subtitle}</p>
                            </div>
                            <span className="text-xs text-gray-400 bg-[#171d32] px-2 py-1 rounded-full shrink-0">
                                {proj.period}
                            </span>
                        </div>

                        {/* Tech Stack Tags */}
                        <div className="flex flex-wrap gap-2">
                            {proj.stack.map((tech, i) => (
                                <span
                                    key={i}
                                    className="text-xs bg-[#171d32] text-[#465697] border border-[#465697] px-2 py-1 rounded-full"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>

                        {/* Points */}
                        <ul className="flex flex-col gap-2">
                            {proj.points.map((point, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                                    <span className="text-[#465697] mt-1 shrink-0">▹</span>
                                    {point}
                                </li>
                            ))}
                        </ul>

                    </div>
                ))}
            </div>
        </div>
    );
};

export default Projects;