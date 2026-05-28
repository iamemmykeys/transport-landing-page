import { FaBus, FaTruck, FaPlaneArrival, FaCar } from "react-icons/fa";

const services = [
  {
    icon: <FaCar />,
    title: "Executive Ride Services",
    description:
      "Premium and comfortable transportation for business meetings, special events, and everyday travel.",
  },

  {
    icon: <FaPlaneArrival />,
    title: "Airport Transfer",
    description:
      "Reliable airport pickup and drop-off services with professional drivers and timely arrivals.",
  },

  {
    icon: <FaTruck />,
    title: "Logistics & Cargo Transport",
    description:
      "Secure and efficient transportation solutions for parcels, goods, and commercial cargo deliveries.",
  },

  {
    icon: <FaBus />,
    title: "City Bus Transportation",
    description:
      "Safe, affordable, and dependable bus services designed for convenient urban and intercity travel.",
  },
];

function Services() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold">
            Transportation Solutions Tailored to Your Needs
          </h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            From executive rides and airport transfers to cargo logistics and
            city bus transportation, we deliver safe, reliable, and efficient
            mobility solutions.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {" "}
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-gray-100 p-8 rounded-2xl hover:shadow-xl transition"
            >
              <h3 className="text-2xl font-semibold mb-4">{service.title}</h3>

              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
