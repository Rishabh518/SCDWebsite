import { FaLinkedin, FaInstagram, FaMeetup, FaWhatsapp } from "react-icons/fa";

function About() {
  return (
    <section
      id="about"
      className="bg-[#FFFDF8] py-16 px-6 md:px-20 flex flex-col md:flex-row items-center gap-10"
    >
      {/* Left: Image */}
      <div className="md:w-1/2 w-full">
        <img
          src="/rishabh.jpeg" 
          alt="AWS Student Community Day Parul University"
          className="rounded-2xl shadow-lg w-full object-cover"
        />
      </div>

      {/* Right: Text */}
      <div className="md:w-1/2 w-full text-[#1C1C1C]">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#FF9900]">
          About the Event
        </h2>

        <p className="text-base md:text-lg leading-relaxed text-[#555]">
          <span className="font-semibold text-[#1C1C1C]">AWS Cloud Club Parul University </span> 
          is a dynamic, student-led community supported by 
          <span className="text-[#FF9900] font-medium"> Amazon Web Services (AWS)</span>. 
          Our mission is to empower students with the right skills, tools, and opportunities 
          to explore the cloud, build innovative solutions, and collaborate with peers and industry leaders. 
          We regularly host technical workshops, hackathons, and mentorship sessions to help students
          transform ideas into impactful projects. 
          <br /><br />
          The 
          <span className="font-semibold text-[#FF9900]"> AWS Student Community Day (SCD) </span> 
          is the flagship annual event of the AWS Cloud Club. It’s a one-day, 
          <span className="font-medium"> student-driven conference</span> designed to celebrate technology, 
          innovation, and collaboration. Organized entirely by student leaders with guidance from AWS, 
          SCD brings together cloud enthusiasts, developers, and industry experts to share knowledge, 
          showcase real-world use cases, and inspire the next generation of builders.
  
        
        </p>
        <div className="mt-8 flex items-center gap-6">
          <a
            href="https://www.linkedin.com/company/aws-cloud-clubs-parul-university/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-[#1C1C1C] hover:text-[#FF9900] transition"
          >
            <FaLinkedin className="text-2xl" />
            <span className="font-medium hidden sm:block">LinkedIn</span>
          </a>

          <a
            href="https://www.instagram.com/awscloudclub_pu/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-[#1C1C1C] hover:text-[#FF9900] transition"
          >
            <FaInstagram className="text-2xl" />
            <span className="font-medium hidden sm:block">Instagram</span>
          </a>

          <a
            href="https://www.meetup.com/aws-cloud-club-at-parul-university"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-[#1C1C1C] hover:text-[#FF9900] transition"
          >
            <FaMeetup className="text-2xl" />
            <span className="font-medium hidden sm:block">Meetup</span>
          
          </a>
          <a
            href="https://whatsapp.com/channel/0029VbBG9bwBVJlDRCzKNe15"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-[#1C1C1C] hover:text-[#FF9900] transition"
          >
            <FaWhatsapp className="text-2xl" />
            <span className="font-medium hidden sm:block">Whatsapp</span>
          
          </a>
        </div>
      </div>
    </section>
  );
}

export default About;
