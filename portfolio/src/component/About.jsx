import React from "react";
import profile from "./profile.png";

function About() {
  return (
    <>
      <main className="w-full min-h-screen bg-[#0f172a] text-white pt-28 pb-16 px-6">
        
        <section className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">
          
          {/* Left Side Image */}
          <div className="flex justify-center">
            <img
              src={profile}
              alt="about"
              className="w-[350px] h-[350px] object-cover rounded-3xl border-4 border-cyan-400 shadow-[0_0_40px_cyan]"
            />
          </div>

          {/* Right Side Content */}
          <div>
            <h3 className="text-cyan-400 text-xl font-semibold mb-3">
              About Me
            </h3>

            <h1 className="text-5xl font-extrabold leading-tight mb-6">
              Full Stack <span className="text-cyan-400">Developer</span>
            </h1>

            <p className="text-gray-300 leading-8 text-lg mb-6">
              I am a passionate Full Stack Developer with experience in
              creating responsive and modern web applications using
              React.js, Tailwind CSS, JavaScript, Node.js and MongoDB.
              I love building beautiful UI designs and user-friendly
              digital experiences.
            </p>

            <p className="text-gray-400 leading-7 mb-8">
              My goal is to develop professional websites that are fast,
              scalable and visually attractive. I continuously learn new
              technologies to improve my development skills.
            </p>

            {/* Buttons */}
            <div className="flex gap-5">
              
              <button className="bg-cyan-400 text-black font-semibold px-7 py-3 rounded-full hover:scale-105 duration-300 shadow-lg shadow-cyan-500/40">
                Download CV
              </button>

              <button className="border border-cyan-400 text-cyan-400 px-7 py-3 rounded-full hover:bg-cyan-400 hover:text-black duration-300">
                Contact Me
              </button>

            </div>
          </div>

        </section>
      </main>
    </>
  );
}

export default About;
