function Speakers() {
  return (
    <section
      id="speakers"
      className="bg-[#FFFDF8] py-24 px-6 md:px-20 text-center text-[#1C1C1C]"
    >
      <h2 className="text-3xl md:text-4xl font-bold mb-6 text-[#FF9900]">
        Speakers
      </h2>

      <p className="text-lg md:text-xl text-[#555] max-w-2xl mx-auto">
        We’re curating an incredible lineup of industry experts, AWS professionals,
        and community leaders who will share insights on Cloud, AI, DevOps, and
        emerging technologies.
        <br />
        Stay tuned — the official speaker list for{" "}
        <strong>AWS Student Community Day 2025</strong> will be announced soon!
      </p>

      <div className="mt-10">
        <span className="inline-block bg-[#FF9900] text-white px-6 py-3 rounded-lg text-lg font-semibold shadow-md">
          Coming Soon
        </span>
      </div>
    </section>
  );
}

export default Speakers;
