import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import "./Navbar.css";
import { IoIosArrowDown } from "react-icons/io";
import { IoMenu } from "react-icons/io5";

const Navbar = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredDropdown, setHoveredDropdown] = useState(null);

  const handleMouseEnter = (id) => setHoveredDropdown(id);
  const handleMouseLeave = () => setHoveredDropdown(null);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="logo" onClick={()=>navigate("/")}>
          <img src="/assets/images/Black-and-White-Minimalist-Professional-Initial-Logo-1.png" alt="Logo" className="logo-img" />
        </div>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <Link to="/">Home</Link>
          <div
            className="dropdown"
            onMouseEnter={() => handleMouseEnter("pages")}
            onMouseLeave={handleMouseLeave}
          ><div className="dropdowntextandIcon">
              <span >Pages </span><IoIosArrowDown />
            </div>
            <AnimatePresence>
              {hoveredDropdown === "pages" && (
                <motion.div
                  className="dropdown-content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="dropdown-items">
                    <Link to="/about-us">About</Link>
                    <Link to="/team">Team</Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Services Dropdown */}
          <div
            className="dropdown"
            onMouseEnter={() => handleMouseEnter("services")}
            onMouseLeave={handleMouseLeave}
          ><div className="dropdowntextandIcon">
              <span >Services </span><IoIosArrowDown />
            </div>
            <AnimatePresence>
              {hoveredDropdown === "services" && (
                <motion.div
                  className="dropdown-content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="dropdown-items">
                    <Link to="/services/web">Web Development</Link>
                    <Link to="/services/design">Design</Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Projects Dropdown */}
          <div
            className="dropdown"
            onMouseEnter={() => handleMouseEnter("projects")}
            onMouseLeave={handleMouseLeave}
          ><div className="dropdowntextandIcon">
              <span >Projects </span><IoIosArrowDown />
            </div>
            <AnimatePresence>
              {hoveredDropdown === "projects" && (
                <motion.div
                  className="dropdown-content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="dropdown-items">
                    <Link to="/projects">Projects</Link>
                    <Link to="/clients">Clients</Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Blog Dropdown */}
          <div
            className="dropdown"
            onMouseEnter={() => handleMouseEnter("blog")}
            onMouseLeave={handleMouseLeave}
          >
            <div className="dropdowntextandIcon">
              <span >Blog </span><IoIosArrowDown />
            </div>
            <AnimatePresence>
              {hoveredDropdown === "blog" && (
                <motion.div
                  className="dropdown-content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="dropdown-items">
                    <Link to="/blog/latest">Latest</Link>
                    <Link to="/blog/archive">Archive</Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link to="/contact-us">Contact Us</Link>
        </div>

        <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? (
            <span className="close-icon">✕</span>
          ) : (
            <>
             <IoMenu className="menu-icon"/>
            </>
          )}
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
