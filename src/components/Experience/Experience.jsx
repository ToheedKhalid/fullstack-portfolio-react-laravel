// Experience.jsx

const experiences = [
  {
    company: "4X CODE (Pvt) Ltd",
    role: "Full Stack Developer",
    period: "Jan 2026 – Present",
    current: true,
    points: [
      "Developed scalable Laravel 12 applications using MVC architecture, role-based access control, and modular CRUD systems serving active production traffic, with React.js powering dynamic frontend interfaces.",

      "Designed optimized MySQL schemas with complex joins, indexed queries, and stored procedures — achieving up to 40% improvement in query performance, ensuring seamless data flow to React-based UIs.",

      "Built and versioned RESTful APIs with Sanctum token authentication, structured JSON responses, and request validation, efficiently consumed by React.js frontends using modern state management.",

      "Implemented server-side middleware for access control, input validation, and business logic enforcement across multi-tier application workflows, integrated with responsive React.js client applications."
    ],
  }, // ✅ yahan comma missing tha

  {
    company: "Techware House",
    role: "Frontend Developer",
    period: "Jul 2025 – Nov 2025",
    current: false,
    points: [
      "Built a fully responsive e-commerce UI using HTML5, CSS3, Tailwind CSS, and JavaScript — ensuring cross-browser rendering across Chrome, Firefox, and Safari.",

      "Developed dynamic features using Core PHP and AJAX, enabling seamless data fetching without page reloads and improving overall user experience.",

      "Integrated product listings, cart, and checkout flows using AJAX with REST API endpoints in collaboration with backend developers."
    ],
  },
];

const Experience = () => {
  return (
    <div className="text-white px-6 md:px-16 lg:px-24 py-16">

      {/* Heading */}
      <h1 className="text-3xl sm:text-4xl font-bold mb-10 text-center md:text-left">
        Work <span className="text-[#465697]">Experience</span>
      </h1>

      {/* Timeline */}
      <div className="flex flex-col gap-6">
        {experiences.map((exp, index) => (
          <div
            key={index}
            className="bg-[#222b52] rounded-2xl p-6 md:p-8 border-l-4 border-[#465697]"
          >

            {/* Top Row */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-1">
              <h2 className="text-lg sm:text-xl font-bold text-white">
                {exp.company}
              </h2>
              <span className="text-sm text-gray-400 bg-[#171d32] px-3 py-1 rounded-full w-fit">
                {exp.period}
              </span>
            </div>

            {/* Role */}
            <div className="flex items-center gap-3 mb-4">
              <span className="text-[#465697] font-semibold text-sm sm:text-base">
                {exp.role}
              </span>
              {exp.current && (
                <span className="text-xs bg-green-500 text-white px-2 py-0.5 rounded-full">
                  Current
                </span>
              )}
            </div>

            {/* Points */}
            <ul className="flex flex-col gap-2">
              {exp.points.map((point, i) => (
                <li key={i} className="flex items-start gap-2 text-sm sm:text-base text-gray-300">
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

export default Experience;