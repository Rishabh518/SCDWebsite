function Tickets() {
  const tickets = [
    {
      title: "Early Bird Pass",
      price: "₹249",
      description:
        "⚡ LIMITED TIME OFFER! Grab your spot early and be among the first to experience AWS Student Community Day at Parul University.",
      features: [
        "Premium meal",
        "Premium welcome kit",
        "Expert sessions",
        "Win exciting goodies",
        "Attend any session (subject to seat availability)",
        "Booth visits",
        "Networking opportunities with peers",
      ],
      soldOut: true, // <-- new flag
    },
    {
      title: "Regular Pass",
      price: "₹399",
      description:
        "For those joining after the early bird phase. Enjoy all the benefits and make the most of the event experience.",
      features: [
        "Premium meal",
        "Premium welcome kit",
        "Expert sessions",
        "Win exciting goodies",
        "Attend any session (subject to seat availability)",
        "Booth visits",
        "Networking opportunities with peers",
      ],
    },
    {
      title: "Professional Pass",
      price: "₹499",
      description:
        "Designed for industry professionals eager to connect, share, and learn alongside the innovators.",
      features: [
        "Premium meal",
        "Premium welcome kit",
        "Expert sessions",
        "Win exciting goodies",
        "Attend any session (subject to seat availability)",
        "Booth visits",
        "Networking opportunities with peers",
      ],
    },
    {
      title: "Community Patron",
      price: "₹999",
      description:
        "Show your support for the student tech community and enjoy exclusive recognition throughout the event.",
      features: [
        "Patron status recognition during event",
        "Front-row seating for all sessions",
        "Exclusive social media mention",
        "Premium meal",
        "Premium welcome kit",
        "Networking with speakers and organizers",
      ],
    },
    {
      title: "Bulk Purchase (10 or more than 10)",
      price: "Dynamic Pricing",
      description:
        "For those joining after the early bird phase. Enjoy all the benefits and make the most of the event experience.",
      features: [
        "Premium meal",
        "Premium welcome kit",
        "Expert sessions",
        "Win exciting goodies",
        "Attend any session (subject to seat availability)",
        "Booth visits",
        "Networking opportunities with peers",
      ],
    },
  ];

  return (
    <section
      id="tickets"
      className="bg-[#FFFDF8] py-20 px-6 md:px-20 text-[#1C1C1C]"
    >
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
        Get Your Pass
      </h2>
      <p className="text-center text-gray-600 mb-12">
        Choose the perfect pass for your AWS Student Community Day experience
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {tickets.map((ticket, index) => (
          <div
            key={index}
            className={`relative rounded-2xl shadow-md p-6 transition-all border ${
              ticket.soldOut
                ? "bg-gray-100 border-gray-300 opacity-70"
                : "bg-white border-gray-200 hover:shadow-xl"
            }`}
          >
            {/* SOLD OUT Badge */}
            {ticket.soldOut && (
              <div className="absolute top-3 right-3 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                SOLD OUT
              </div>
            )}

            <h3
              className={`text-2xl font-semibold mb-2 ${
                ticket.soldOut ? "text-gray-600" : "text-[#FF9900]"
              }`}
            >
              {ticket.title}
            </h3>

            <p className="text-xl font-bold mb-4">
              {ticket.soldOut ? (
                <>
                  <span className="text-gray-400 line-through">₹249</span>
                </>
              ) : (
                ticket.price
              )}
            </p>

            <p
              className={`text-sm mb-6 ${
                ticket.soldOut ? "text-gray-500" : "text-[#555]"
              }`}
            >
              {ticket.description}
            </p>

            <ul className="text-sm text-[#333] space-y-2 mb-6">
              {ticket.features.map((feature, i) => (
                <li key={i}>• {feature}</li>
              ))}
            </ul>

            {ticket.soldOut ? (
              <button
                disabled
                className="mt-auto w-full font-semibold py-2 rounded-lg bg-gray-400 text-white cursor-not-allowed"
              >
                Sold Out
              </button>
            ) : (
              <a
                target="__blank"
                href="https://konfhub.com/aws-student-community-day-parul-university"
              >
                <button className="mt-auto w-full font-semibold py-2 rounded-lg bg-[#FF9900] text-white hover:bg-[#e88b00] transition-colors">
                  Buy Now
                </button>
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Tickets;
