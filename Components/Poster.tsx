import { motion } from "framer-motion";

function Poster() {
  return (
    <section
      id="home"
      className="relative w-full h-[100vh] md:h-[100vh] overflow-hidden bg-[#FAF9F6]"
    >
      {/* Background Image */}
      <img
        src="/paruluniversity.png"
        alt="Parul University"
        className="w-full h-full object-cover object-[48%] md:object-center"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/10 backdrop-blur-[3px]" />

      {/* Main Content */}
      <div className="absolute inset-0 flex flex-col md:flex-row justify-center items-center text-center text-white">
        <motion.img
          src="/aws-logo.webp"
          alt="AWS logo"
          className="h-18 md:h-24 mx-2"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
        <motion.h1
          className="text-3xl md:text-5xl font-bold drop-shadow-lg"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
        >
          Student Community Day
        </motion.h1>
      </div>
    </section>
  );
}

export default Poster;
