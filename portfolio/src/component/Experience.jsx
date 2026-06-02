import React from "react";

function Experience() {
  return (
    <>
      <main className="w-full min-h-screen bg-[#0f172a] text-white pt-28 pb-16 px-6">
        
        <section className="max-w-7xl mx-auto">
          
          {/* Heading */}
          <div className="text-center mb-16">
            <h3 className="text-cyan-400 text-xl font-semibold mb-3">
              My Journey
            </h3>

            <h1 className="text-5xl font-extrabold">
              Work <span className="text-cyan-400">Experience</span>
            </h1>
          </div>

          {/* Experience Cards */}
          <div className="grid md:grid-cols-2 gap-10">

            {/* Card 1 */}
            <div className="bg-[#1e293b] p-8 rounded-3xl border border-cyan-500/20 hover:-translate-y-3 duration-300 shadow-lg hover:shadow-cyan-500/20">
              
              <span className="text-cyan-400 font-semibold">
                2025 - Present
              </span>

              <h2 className="text-3xl font-bold mt-3 mb-4">
                Frontend Developer
              </h2>

              <h4 className="text-gray-300 text-lg mb-4">
                Hanumant Technology
              </h4>

              <p className="text-gray-400 leading-7">
                Developed responsive and modern web applications using
                React.js and Tailwind CSS. Worked on UI/UX design,
                reusable components and website optimization.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-[#1e293b] p-8 rounded-3xl border border-cyan-500/20 hover:-translate-y-3 duration-300 shadow-lg hover:shadow-cyan-500/20">
              
              <span className="text-cyan-400 font-semibold">
                2024 - 2025
              </span>

              <h2 className="text-3xl font-bold mt-3 mb-4">
                Web Designer
              </h2>

              <h4 className="text-gray-300 text-lg mb-4">
                Freelance Projects
              </h4>

              <p className="text-gray-400 leading-7">
                Designed professional portfolio websites, landing pages
                and business websites with modern animations and clean
                user interfaces for clients.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-[#1e293b] p-8 rounded-3xl border border-cyan-500/20 hover:-translate-y-3 duration-300 shadow-lg hover:shadow-cyan-500/20">
              
              <span className="text-cyan-400 font-semibold">
                2023 - 2024
              </span>

              <h2 className="text-3xl font-bold mt-3 mb-4">
                React Developer
              </h2>

              <h4 className="text-gray-300 text-lg mb-4">
                Internship
              </h4>

              <p className="text-gray-400 leading-7">
                Built reusable React components, worked with APIs,
                handled responsive layouts and improved website
                performance for better user experience.
              </p>
            </div>

            {/* Card 4 */}
            <div className="bg-[#1e293b] p-8 rounded-3xl border border-cyan-500/20 hover:-translate-y-3 duration-300 shadow-lg hover:shadow-cyan-500/20">
              
              <span className="text-cyan-400 font-semibold">
                2022 - 2023
              </span>

              <h2 className="text-3xl font-bold mt-3 mb-4">
                UI Designer
              </h2>

              <h4 className="text-gray-300 text-lg mb-4">
                Personal Projects
              </h4>

              <p className="text-gray-400 leading-7">
                Created attractive UI layouts, mobile responsive designs
                and interactive website interfaces using HTML, CSS and
                JavaScript.
              </p>
            </div>

          </div>

        </section>
      </main>
    </>
  );
}

export default Experience;