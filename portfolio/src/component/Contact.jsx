import React from "react";

function Contact() {
  return (
    <>
      <main className="w-full min-h-screen bg-[#0f172a] text-white pt-28 pb-16 px-6">
        
        <section className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">
          
          {/* Left Side */}
          <div>
            <h3 className="text-cyan-300 text-xl font-semibold mb-3">
              Contact Me
            </h3>

            <h1 className="text-5xl font-extrabold leading-tight mb-6">
              Let's Work <span className="text-cyan-400">Together</span>
            </h1>

            <p className="text-gray-200 leading-8 text-lg mb-8">
              Have any project idea or want to build a modern website?
              Feel free to contact me. I am always open for new
              opportunities and collaborations.
            </p>

            {/* Contact Info */}
            <div className="space-y-5">
              
              <div className="bg-[#1e293b] p-5 rounded-2xl border border-cyan-500/20 hover:scale-105 duration-300">
                <h2 className="text-xl font-semibold text-cyan-400">
                  📧 Email
                </h2>
                <p className="text-gray-400 mt-2">
                  robin9005@gmail.com
                </p>
              </div>

              <div className="bg-[#1e293b] p-5 rounded-2xl border border-cyan-500/20 hover:scale-105 duration-300">
                <h2 className="text-xl font-semibold text-cyan-400">
                  📞 Phone
                </h2>
                <p className="text-gray-400 mt-2">
                  +91 8081116766
                </p>
              </div>

              <div className="bg-[#1e293b] p-5 rounded-2xl border border-cyan-500/20 hover:scale-105 duration-300">
                <h2 className="text-xl font-semibold text-cyan-400">
                  📍 Location
                </h2>
                <p className="text-gray-400 mt-2">
                  Azad nagar Amouse air  port Lucknow
                </p>
              </div>

            </div>
          </div>

          {/* Right Side Form */}
          <div className="bg-[#1e293b] p-8 rounded-3xl border border-cyan-500/20 shadow-lg">
            
            <form className="space-y-6">
              
              <div>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full bg-[#0f172a] border border-gray-700 rounded-xl px-5 py-4 outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full bg-[#0f172a] border border-gray-700 rounded-xl px-5 py-4 outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <input
                  type="text"
                  placeholder="Subject"
                  className="w-full bg-[#0f172a] border border-gray-700 rounded-xl px-5 py-4 outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <textarea
                  rows="5"
                  placeholder="Your Message"
                  className="w-full bg-[#0f172a] border border-gray-700 rounded-xl px-5 py-4 outline-none focus:border-cyan-400"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-cyan-400 text-black font-bold py-4 rounded-xl hover:scale-105 duration-300 shadow-lg shadow-cyan-500/40"
              >
                Send Message
              </button>

            </form>
          </div>

        </section>
      </main>
    </>
  );
}

export default Contact;