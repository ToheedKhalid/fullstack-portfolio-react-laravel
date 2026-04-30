import Image from "../../assets/banner.jpg";
import { ArrowRight } from "lucide-react";

const roles = [
  {
    title: "Backend Developer",
    desc: `I build the engine that powers web applications. With Laravel 12 and
PHP OOP, I design secure REST APIs, implement JWT and Sanctum-based
authentication, and enforce role-based access control across multi-tier
systems. I architect optimized MySQL schemas with complex joins and
indexed queries — achieving up to 40% improvement in query performance.
Every API I ship is versioned, validated, and production-tested.`,
  },
  {
    title: "Frontend Developer",
    desc: `I craft interfaces that users actually enjoy using. With React.js and
Tailwind CSS, I build component-based SPAs featuring client-side
routing via React Router and global state management using Context API.
I follow a mobile-first approach — ensuring every layout is fully
responsive, cross-browser compatible, and visually consistent across
Chrome, Firefox, and Safari. Clean UI is not an afterthought for me,
it is part of the architecture.`,
  },
  {
    title: "Full Stack Problem Solver",
    desc: `What makes me different is that I own the full picture — database to
browser. I have worked in two production companies, contributed to live
platforms serving real users, and built full-stack projects from zero
to deployment. I don't get stuck at the boundary between frontend and
backend — I cross it. Whether it is a broken API, a slow query, or a
layout that breaks on mobile, I find it and I fix it.`,
  },
];

const About = () => {
  return (
    <div className="text-white px-6 md:px-16 lg:px-24 py-16">

      {/* ── Heading ── */}
      <h1 className="text-3xl sm:text-4xl font-bold mb-10 text-center md:text-left">
        About <span className="text-[#465697]">Me</span>
      </h1>

      <div className="bg-[#222b52] rounded-2xl p-6 md:p-10">

        {/* ── Grid: Image + Roles ── */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">

          {/* ── LEFT — Image ── */}
          <div className="md:col-span-4 flex justify-center">
            <img
              src={Image}
              alt="Toheed Khalid"
              className="w-56 h-56 sm:w-64 sm:h-64 md:w-full md:h-80 object-cover object-center rounded-xl shadow-lg"
            />
          </div>

          {/* ── RIGHT — Roles ── */}
          <div className="md:col-span-8 flex flex-col gap-8">
            {roles.map((role, index) => (
              <div key={index}>

                {/* Title */}
                <div className="flex items-center gap-2 mb-2">
                  <ArrowRight className="text-[#465697] w-5 h-5 shrink-0" />
                  <h2 className="text-lg sm:text-xl font-semibold text-[#465697]">
                    {role.title}
                  </h2>
                </div>

                {/* Description */}
                <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                  {role.desc}
                </p>

                {/* Divider — last item pe nahi */}
                {index !== roles.length - 1 && (
                  <hr className="mt-6 border-gray-600" />
                )}

              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

export default About;