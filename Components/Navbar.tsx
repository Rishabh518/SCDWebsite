import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { Link } from "react-scroll";

function Navbar() {
  const [menu, setMenu] = useState(false);
  const toggleMenu = () => setMenu(!menu);

  const navItems = [
    "Home",
    "About",
    "Tickets",
    "Venue",
    "Agenda",
    "Speakers",
    "Sponsors",
    "Volunteers",
  ];

  return (
    <nav className="fixed top-0 left-0 w-full bg-[#FAF9F6] shadow-sm z-50">
      <div className="w-full px-4 md:px-8 py-2 flex justify-between items-center">


        <div className="flex items-center gap-2 font-semibold text-lg">
          <img
            src="/Screenshot_2025-11-12_at_4.50.32_PM-removebg-preview (1).png"
            alt="logo"
            className="h-12 w-auto md:h-14"
          />
          <img
            src="/Screenshot_2025-11-12_at_9.55.29_PM-removebg-preview.png"
            alt="logo"
            className="h-12 md:h-14 w-40 md:w-48"
          />
        </div>


        <ul className="hidden lg:flex gap-8 text-[#555] font-medium">
          {navItems.map((item) => (
            <li key={item}>
              <Link
                to={item.toLowerCase()}
                smooth={true}
                duration={600}
                offset={-70}
                className="hover:text-[#FF9900] cursor-pointer transition"
              >
                {item}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop Button */}
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="https://konfhub.com/aws-student-community-day-parul-university"
        >
          <button className="hidden lg:block bg-[#FF9900] text-white px-5 py-2 rounded-lg hover:bg-orange-500 transition">
            Get Tickets
          </button>
        </a>

        {/* Mobile Menu Icon */}
        <button
          className="lg:hidden text-3xl text-[#1C1C1C]"
          onClick={toggleMenu}
          aria-label="Toggle Menu"
        >
          {menu ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {menu && (
        <div className="lg:hidden bg-[#FAF9F6] shadow-inner border-t">
          <ul className="flex flex-col items-center py-4 space-y-4 font-medium text-[#1C1C1C]">
            {navItems.map((item) => (
              <li key={item}>
                <Link
                  to={item.toLowerCase()}
                  smooth={true}
                  duration={600}
                  offset={-70}
                  onClick={() => setMenu(false)}
                  className="hover:text-[#FF9900] cursor-pointer transition"
                >
                  {item}
                </Link>
              </li>
            ))}
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://konfhub.com/aws-student-community-day-parul-university"
            >
              <button className="bg-[#FF9900] text-white px-5 py-2 rounded-lg hover:bg-orange-500 transition">
                Get Tickets
              </button>
            </a>
          </ul>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
