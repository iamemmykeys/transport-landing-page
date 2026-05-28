const stats = [
  {
    number: "15+",
    label: "Years Experience",
  },

  {
    number: "500+",
    label: "Vehicles",
  },

  {
    number: "10,000+",
    label: "Satisfied Customers",
  },

  {
    number: "24/7",
    label: "Customer Support",
  },
];

function Stats() {
  return (
    <section className="py-20 bg-blue-600 text-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 text-center">

          {stats.map((stat, index) => (
            <div key={index}>
              <h2 className="text-4xl md:text-5xl font-bold mb-3">
                {stat.number}
              </h2>

              <p className="text-lg">
                {stat.label}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Stats;