
import { FaLinkedin, FaInstagram, FaMeetup, FaWhatsapp } from "react-icons/fa6";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-50 dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800 py-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
 
          <div>
            <h2 className="text-2xl font-bold text-blue-600 mb-2">
              AWS Community Day 2025
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Hosted at Parul University, Vadodara — a student-led celebration of cloud,
              innovation, and collaboration with AWS and emerging technologies.
            </p>
          </div>


          <div>
            <h3 className="text-lg font-semibold text-blue-500 mb-3">Quick Links</h3>
            <ul className="space-y-2 text-gray-600 dark:text-gray-400 text-sm">
              <li><a href="#home" className="hover:text-blue-600 transition">Home</a></li>
              <li><a href="#about" className="hover:text-blue-600 transition">About</a></li>
              <li><a href="#tickets" className="hover:text-blue-600 transition">Tickets</a></li>
              <li><a href="#agenda" className="hover:text-blue-600 transition">Agenda</a></li>
              <li><a href="#speakers" className="hover:text-blue-600 transition">Speakers</a></li>
              <li><a href="#sponsors" className="hover:text-blue-600 transition">Sponsors</a></li>
              
            </ul>
          </div>


          <div>
            <h3 className="text-lg font-semibold text-blue-500 mb-3">Connect With Us</h3>
            <div className="flex space-x-5">
              <a
                href="https://www.linkedin.com/company/aws-cloud-clubs-parul-university/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 dark:text-gray-400 hover:text-blue-600 text-xl transition"
              >
                <FaLinkedin />
              </a>
              <a
                href="https://www.instagram.com/awscloudclub_pu/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 dark:text-gray-400 hover:text-blue-600 text-xl transition"
              >
                <FaInstagram />
              </a>
              <a
                href="https://www.meetup.com/aws-cloud-club-at-parul-university"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 dark:text-gray-400 hover:text-blue-600 text-xl transition"
              >
                <FaMeetup className="text-2xl" />
              </a>
               <a
                   href="https://whatsapp.com/channel/0029VbBG9bwBVJlDRCzKNe15"
                          target="_blank"
                          rel="noopener noreferrer"
                         className="text-gray-600 dark:text-gray-400 hover:text-blue-600 text-xl transition"
                        >
                          <FaWhatsapp className="text-2xl" />
        
                        
                        </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 dark:border-gray-800 mt-8 pt-6 text-center text-sm text-gray-500 dark:text-gray-400">
          <p>
            © {year} AWS Student Community Day — Parul University. All rights reserved.
          </p>
          <p className="mt-1">
            Built with ❤️ by the AWS Cloud Club Team.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
