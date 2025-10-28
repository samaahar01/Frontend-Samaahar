import { Link } from "react-router-dom";
import Logo from "../assets/client logo.jpg";

export default function Navbar() {
  return (
    <div>
        
         {/* Hero Section */}
        <nav className=" px-6 shadow-md">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3">
              <img
                src={Logo}
                alt="DON Bot Logo"
                className="h-20 w-20 object-contain"
              />
            </Link>

            {/* Navigation Links */}
            <div className="flex space-x-6 ">
              <Link
                to="/"
                className="hover:text-[#A1EAFB] transition font-medium"
              >
                Home
              </Link>
              <Link
                to="/privacy"
                className="hover:text-[#A1EAFB] transition font-medium"
              >
                Privacy Policy
              </Link>
            </div>
          </div>
        </nav>
    </div>
  )
}
