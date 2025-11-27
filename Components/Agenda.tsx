function Agenda() {
  return (
    <section
      id="agenda"
      className="bg-[#FFFDF8] py-24 px-6 md:px-20 text-center text-[#1C1C1C]"
    >
      <h2 className="text-3xl md:text-4xl font-bold mb-6 text-[#FF9900]">
        Event Agenda
      </h2>

      <p className="text-lg md:text-xl text-[#555] max-w-2xl mx-auto">
        Our detailed agenda featuring sessions, workshops, and keynote talks will be
        announced soon. Stay tuned for exciting updates on the lineup of speakers and
        topics at <strong>AWS Student Community Day 2025</strong>!
      </p>

      <div className="mt-10">
        <span className="inline-block bg-[#FF9900] text-white px-6 py-3 rounded-lg text-lg font-semibold shadow-md">
          Coming Soon
        </span>
      </div>
    </section>
  );
}

export default Agenda;
