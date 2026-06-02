import React from "react";
import profile from "./profile.png";

function Home() {
  return (
    <main className="w-full min-h-screen bg-[#0f172a] text-white flex items-center px-6 pt-24">
      <section className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">
        
        {/* Left Content */}
        <div>
          <h3 className="text-cyan-400 text-2xl font-semibold mb-4 animate-pulse">
            Hello, It's Me
          </h3>

          <h1 className="text-6xl font-extrabold leading-tight mb-4">
            Robin Peter
          </h1>

          <h2 className="text-3xl font-bold mb-6">
            And I'm a{" "}
            <span className="text-cyan-400">
              Full Stack Developer
            </span>
          </h2>

          <p className="text-gray-300 leading-8 text-lg mb-8">
            I create modern, responsive and professional websites
            using React.js, Tailwind CSS and JavaScript.
            Passionate about building attractive UI designs and
            interactive user experiences.
          </p>

          <div className="flex gap-5 mb-10">
            <button className="bg-cyan-400 text-black px-8 py-3 rounded-full font-bold hover:scale-105 duration-300 shadow-lg shadow-cyan-500/40">
              Hire Me
            </button>

            <button className="border border-cyan-400 text-cyan-400 px-8 py-3 rounded-full font-bold hover:bg-cyan-400 hover:text-black duration-300">
              Download CV
            </button>
          </div>

          <div className="flex gap-5 text-3xl">
            <a
              href="/"
              className="border border-cyan-400 p-3 rounded-full text-cyan-400 hover:bg-cyan-400 hover:text-black duration-300"
            >
              🌐
            </a>

            <a
              href="/"
              className="border border-cyan-400 p-3 rounded-full text-cyan-400 hover:bg-cyan-400 hover:text-black duration-300"
            >
              💼
            </a>

            <a
              href="/"
              className="border border-cyan-400 p-3 rounded-full text-cyan-400 hover:bg-cyan-400 hover:text-black duration-300"
            >
              📸
            </a>

            <a
              href="/"
              className="border border-cyan-400 p-3 rounded-full text-cyan-400 hover:bg-cyan-400 hover:text-black duration-300"
            >
              🐦
            </a>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex justify-center">
          <img
            src={profile}
            alt="Profile"
            className="w-[350px] h-[350px] object-cover rounded-full border-4 border-cyan-400 shadow-[0_0_50px_cyan] hover:scale-105 duration-500"
          />
        </div>

      </section>
    </main>
  );
}

export default Home;