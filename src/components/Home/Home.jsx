import myImage from "../../assets/banner.jpg";

const Home = () => {
  return (
    <div className="w-full text-white grid grid-cols-12 gap-4 items-center p-10 md:p-20">

      {/* ── TEXT — mobile: full width, desktop: 6 columns ── */}
      <div className="col-span-12 md:col-span-6 mt-12 text-center md:text-left">

        <h1 className="font-extrabold text-3xl sm:text-4xl md:text-5xl">
          Hello I am Toheed
        </h1>

        <p className="mt-5 text-sm sm:text-base text-gray-300 leading-relaxed">
          Hi, I'm Toheed Khalid — a Full Stack Developer who turns ideas into
          real, production-ready web applications. I specialize in building
          powerful backends with Laravel and crafting smooth, responsive
          frontends with React.js and Tailwind CSS. I don't just write code —
          I build things that work, scale, and matter.
        </p>

        <button className="text-white rounded-full px-4 py-2 bg-[#465697] mt-4 hover:bg-[#3a4a7a] active:scale-95 transition">
          Contact Me
        </button>

      </div>

      {/* ── IMAGE — mobile: full width, desktop: 6 columns ── */}
      <div className="col-span-12 md:col-span-6 flex justify-center mt-6 md:mt-12">
        <img
          src={myImage}
          alt="Toheed Khalid"
          className="w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 object-cover object-center rounded-2xl"
        />
      </div>

    </div>
  );
};

export default Home;