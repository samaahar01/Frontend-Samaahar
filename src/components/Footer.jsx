import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <div>
      <footer className="bg-[#09122C] text-white py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <div>
              <h3 className="text-2xl font-bold mb-2">DON Bot</h3>
              <p className="text-white/70">
                Your AI-powered diet companion for a healthier lifestyle.
              </p>
            </div>

            {/* Links / Socials */}
            <div>
              <h4 className="font-semibold mb-3">Follow Us</h4>
              <ul className="space-y-2 text-white/70">
                <li>
                  <a
                    href="https://www.linkedin.com/company/sam-aahar/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#A1EAFB] transition"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.facebook.com/share/1CcojUAcjd/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#A1EAFB] transition"
                  >
                    Facebook
                  </a>
                </li>
                <li>
                  <a
                    href="https://youtube.com/@samaahar5453?si=RWkhxsi_QzW2SYWy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#A1EAFB] transition"
                  >
                    YouTube
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/sam_aahar?igsh=OWFyazN4amZycTM0"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#A1EAFB] transition"
                  >
                    Instagram
                  </a>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="font-semibold mb-3">Legal</h4>
              <ul className="space-y-2 text-white/70">
                <li>
                  <Link
                    to="/privacy"
                    className="hover:text-[#A1EAFB] transition"
                  >
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 text-center text-white/60">
            <p>© 2025 DON Bot. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
