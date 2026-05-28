function CallToAction() {
  return (
    <section className="py-20 bg-blue-600 text-white">
      <div className="max-w-7xl mx-auto px-6 text-center">

        {/* Heading */}
        <h2 className="text-3xl md:text-5xl font-bold mb-6">
          Ready to Move With Comfort & Confidence?
        </h2>

        {/* Subtitle */}
        <p className="text-white/80 max-w-2xl mx-auto mb-10 text-lg">
          Book your ride, airport pickup, or logistics delivery today.
          Fast, reliable, and professional transportation services at your fingertips.
        </p>

        {/* Buttons */}
        <div className="flex flex-col md:flex-row gap-4 justify-center">

          <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
            Book a Ride
          </button>

          <button className="border border-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition">
            Contact Us
          </button>

        </div>

      </div>
    </section>
  );
}

export default CallToAction;