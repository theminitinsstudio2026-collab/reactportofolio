import React from "react";

function Services() {
  return (
    <>
      <main className="w-full min-h-screen bg-[#0f172a] text-white pt-28 pb-16 px-6">
        
        <section className="max-w-7xl mx-auto">
          
          {/* Heading */}
          <div className="text-center mb-16">
            <h3 className="text-cyan-400 text-xl font-semibold mb-3">
              My Services
            </h3>

            <h1 className="text-5xl font-extrabold">
              What I <span className="text-cyan-400">Provide</span>
            </h1>
          </div>

          {/* Services Cards */}
          <div className="grid md:grid-cols-3 gap-10">

            {/* Card 1 */}
            <div className="bg-[#1e293b] p-8 rounded-3xl border border-cyan-500/20 hover:-translate-y-3 duration-300 shadow-lg hover:shadow-cyan-500/20">
              
              <div className="text-5xl mb-6 text-cyan-400">
                💻
              </div>

              <h2 className="text-3xl font-bold mb-4">
                Web Development
              </h2>

              <p className="text-gray-400 leading-7 mb-6">
                Building modern, responsive and high-performance websites
                using React.js, Tailwind CSS and JavaScript.
              </p>

              <button className="bg-cyan-400 text-black px-6 py-3 rounded-full font-semibold hover:scale-105 duration-300">
                Read More
              </button>
            </div>

            {/* Card 2 */}
            <div className="bg-[#1e293b] p-8 rounded-3xl border border-cyan-500/20 hover:-translate-y-3 duration-300 shadow-lg hover:shadow-cyan-500/20">
              
              <div className="text-5xl mb-6 text-cyan-400">
                🎨
              </div>

              <h2 className="text-3xl font-bold mb-4">
                UI / UX Design
              </h2>

              <p className="text-gray-400 leading-7 mb-6">
                Creating attractive and user-friendly website interfaces
                with clean layouts and smooth user experiences.
              </p>

              <button className="bg-cyan-400 text-black px-6 py-3 rounded-full font-semibold hover:scale-105 duration-300">
                Read More
              </button>
            </div>

            {/* Card 3 */}
            <div className="bg-[#1e293b] p-8 rounded-3xl border border-cyan-500/20 hover:-translate-y-3 duration-300 shadow-lg hover:shadow-cyan-500/20">
              
              <div className="text-5xl mb-6 text-cyan-400">
                🚀
              </div>

              <h2 className="text-3xl font-bold mb-4">
                SEO Marketing
              </h2>

              <p className="text-gray-400 leading-7 mb-6">
                Optimizing websites for better performance, visibility
                and higher ranking on search engines.
              </p>

              <button className="bg-cyan-400 text-black px-6 py-3 rounded-full font-semibold hover:scale-105 duration-300">
                Read More
              </button>
            </div>

          </div>

        </section>
      </main>
    </>
  );
}

export default Services;