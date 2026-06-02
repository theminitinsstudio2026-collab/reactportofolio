import React from "react";

function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-10 border-t border-slate-700">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
        
        {/* About */}
        <div>
          <h2 className="text-2xl font-bold">Robin Peter</h2>
          <p className="text-gray-400 mt-2">
            Web Developer & Digital Marketer passionate about building modern
            websites and growing brands online.
          </p>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Contact</h3>
          <p className="text-gray-400">📧 robinpeter760@gmail.com</p>
          <p className="text-gray-400">📱 +91 8081116766</p>
          <p className="text-gray-400">📍 Lucknow, Uttar Pradesh, India</p>
        </div>

        {/* Social Links */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Follow Me</h3>
          <div className="flex gap-4">
            <a href="#" className="hover:text-blue-400">
              Facebook
            </a>
            <a href="#" className="hover:text-blue-400">
              Instagram
            </a>
            <a href="#" className="hover:text-blue-400">
              LinkedIn
            </a>
            <a href="#" className="hover:text-blue-400">
              GitHub
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-700 mt-8 pt-4 text-center">
        <p className="text-gray-500 text-sm">
          © 2026 Robin Peter. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;