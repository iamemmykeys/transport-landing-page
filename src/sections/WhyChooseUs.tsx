import {
  FaShieldAlt,
  FaClock,
  FaMapMarkedAlt,
  FaHeadset,
} from "react-icons/fa";

const features = [
  {
    icon: <FaShieldAlt />,
    title: "Safety & Reliability",
    description:
      "Our commitment to safety and dependable service ensures every journey is secure and stress-free.",
  },

  {
    icon: <FaClock />,
    title: "24/7 Availability",
    description:
      "We operate around the clock to meet your transportation needs whenever you need us.",
  },

  {
    icon: <FaMapMarkedAlt />,
    title: "Nationwide Coverage",
    description:
      "From city routes to long-distance logistics, our services are available across multiple destinations.",
  },

  {
    icon: <FaHeadset />,
    title: "Dedicated Support",
    description:
      "Our customer support team is always available to assist with bookings, inquiries, and updates.",
  },
];

function WhyChooseUs() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold">
            Why Choose Us
          </h2>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            We combine professionalism, comfort, safety, and reliability
            to deliver transportation solutions you can trust.
          </p>
        </div>

        {/* Features */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition duration-300"
            >
              <div className="text-5xl text-blue-600 mb-6">
                {feature.icon}
              </div>

              <h3 className="text-xl font-semibold mb-4">
                {feature.title}
              </h3>

              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;