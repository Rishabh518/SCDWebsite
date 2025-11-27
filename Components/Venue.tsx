function Venue() {
  return (
    <section
      id="venue"
      className="bg-[#FFFDF8] py-16 px-6 md:px-20 flex flex-col md:flex-row items-center gap-10"
    >

      <div className="md:w-1/2 w-full">
        <img
          src="/paruluniversity.png" 
          alt="Parul University Campus"
          className="rounded-2xl shadow-lg w-full object-cover h-[350px] md:h-[450px]"
        />
      </div>


      <div className="md:w-1/2 w-full text-[#1C1C1C]">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#FF9900]">
          Venue Location
        </h2>

        <p className="text-base md:text-lg text-[#555] mb-4">
          AWS Student Community Day 2025 will be hosted at <strong>Parul University, Vadodara</strong> — 
          one of India’s leading innovation-driven campuses. Join us for a day of learning, networking, and inspiration 
          at Gujarat’s technology hub.
        </p>

        <p className="text-sm text-[#777] mb-6">
          📍 Parul University, P.O. Limda, Ta. Waghodia, Vadodara, Gujarat, 391760
        </p>

        {/* Google Map Embed */}
        <div className="w-full h-[300px] md:h-[350px] rounded-xl overflow-hidden shadow-md">
          <iframe
            title="Parul University Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3691.601247492126!2d73.36715819999999!3d22.293089900000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395fdb003c04a737%3A0x15b29a1b0f582a03!2sMedical%20Auditorium%20Parul%20University!5e0!3m2!1sen!2sin!4v1762839742942!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  );
}

export default Venue;
