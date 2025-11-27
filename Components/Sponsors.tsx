

export default function Sponsors() {
  return (
    <section id='sponsors' className="py-20 bg-[#FFFDF8] text-[#1C1C1C] px-6 md:px-20">
      <h2 className="text-4xl md:text-5xl font-bold mb-12 text-[#FF9900] text-left">
        Our Sponsors
      </h2>

      <div className="space-y-12">
        <div>
          <h3 className="text-2xl font-semibold mb-4 text-[#1C1C1C] uppercase">
            Title Sponsor
          </h3>
          <a href="https://aws.amazon.com/" target="__blank">
          <div className="bg-white shadow-md rounded-xl p-6 w-full md:w-[350px] flex items-center justify-start gap-4 hover:shadow-lg transition-all">
            <img
              src="/aws-logo.webp"
              alt="AWS"
              className="h-14 object-contain"
            />
            <p className="font-medium text-lg text-[#333]">Amazon Web Services</p>
          </div>
          </a>
        </div>

        <div>
          <h3 className="text-2xl font-semibold mb-4 text-[#C5A100] uppercase">
            Gold Sponsor
          </h3>
          <div className="bg-white shadow-sm rounded-xl p-6 w-full md:w-[350px] text-[#777] font-medium italic">
            Coming Soon
          </div>
        </div>

        {/* Silver Sponsor */}
        <div>
          <h3 className="text-2xl font-semibold mb-4 text-[#555] uppercase">
            Silver Sponsor
          </h3>
          <div className="bg-white shadow-sm rounded-xl p-6 w-full md:w-[350px] text-[#777] font-medium italic">
            Coming Soon
          </div>
        </div>

        {/* Bronze Sponsor */}
        <div>
          <h3 className="text-2xl font-semibold mb-4 text-[#B87333] uppercase">
            Bronze Sponsor
          </h3>
          <div className="bg-white shadow-sm rounded-xl p-6 w-full md:w-[350px] text-[#777] font-medium italic">
            Coming Soon
          </div>
        </div>
 

      <div>
          <h3 className="text-2xl font-semibold mb-4 text-[#e1730c] uppercase">
            Community partners
          </h3>
          <div className="bg-white shadow-sm rounded-xl p-6 w-full md:w-[350px] text-[#777] font-medium italic">
            Coming Soon
          </div>
        </div>
   </div>

      
    </section>
  );
}
