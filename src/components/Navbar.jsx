import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <header className="header">
      <NavLink to="/">
        {/* <img  alt='logo' className='w-18 h-18 object-contain' /> */}
        <button
          style={{
            fontWeight: "bold",
            fontSize: "1.5rem", // smaller size
            padding: "0.5rem 1rem", // button padding
            background: "linear-gradient(90deg, #ff6a00, #ee0979)",
            WebkitBackgroundClip: "text",
            color: "transparent",
            border: "2px solid #ff6a00", // optional border
            borderRadius: "8px", // rounded corners
            cursor: "pointer",
          }}
        >
          HM
        </button>
      </NavLink>
      <nav className="flex text-lg gap-7 font-medium">
        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive ? "text-blue-600" : "text-black"
          }
        >
          About
        </NavLink>
        <NavLink
          to="/projects"
          className={({ isActive }) =>
            isActive ? "text-blue-600" : "text-black"
          }
        >
          Projects
        </NavLink>
        <NavLink
          to="/resume"
          className={({ isActive }) =>
            isActive
              ? "text-blue-600 font-semibold"
              : "text-black hover:text-blue-600"
          }
        >
          Download Resume
        </NavLink>
      </nav>
    </header>
  );
};

export default Navbar;
