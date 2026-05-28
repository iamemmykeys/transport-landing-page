import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectCube, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-cube";
import "swiper/css/effect-fade";

import bus from "../assets/images/city long bus.jpg";
import truck from "../assets/images/truck.jpg";
import logistics from "../assets/images/logistics.jpg";
import pickup from "../assets/images/airport pickup.jpg";
import citytranspot from "../assets/images/city transpot.jpg";

const slides = [
  {
    image: bus,
    title: "Luxury City Transpot",
    description: "Comfortable long-distance bus services.",
  },
  {
    image: truck,
    title: "Fast Logistics Delivery",
    description: "Reliable cargo transportation nationwide.",
  },

  {
    image: logistics,
    title: "Smart Logistics Solutions",
    description: "Efficient transport for businesses.",
  },

  {
    image: pickup,
    title: "Airport Pickup Services",
    description: "Professional and timely airport transfers.",
  },

  {
    image: citytranspot,
    title: "Urban Transportation",
    description: "Affordable city transportation solutions.",
  },
];

function Hero() {
  const isMobile = window.innerWidth < 768;
  return (
    <section className="min-h-screen bg-gray-100 flex items-center pt-0 overflow-hidden">
      {" "}
      <div className="max-w-7xl mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-10 items-center overflow-hidden">
        {" "}
        {/* LEFT CONTENT */}
        <div>
          <h1 className="text-3xl md:text-6xl font-bold leading-tight">
            Fast & Reliable
            <span className="text-blue-600"> Transportation</span>
          </h1>

          <p className="mt-6 text-gray-600 text-lg">
            Travel comfortably with our modern transportation services.
          </p>

          <div className="mt-8 flex gap-4">
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
              Get Started
            </button>

            <button className="border border-gray-400 px-6 py-3 rounded-lg hover:bg-gray-200 transition">
              Learn More
            </button>
          </div>
        </div>
        {/* RIGHT IMAGE SLIDER */}
        <div className="w-full max-w-full overflow-hidden">
          {" "}
          <Swiper
            className="w-full overflow-hidden rounded-2xl"
            effect={isMobile ? "fade" : "cube"}
            grabCursor={true}
            cubeEffect={
              !isMobile
                ? {
                    shadow: true,
                    slideShadows: true,
                    shadowOffset: 20,
                    shadowScale: 0.94,
                  }
                : undefined
            }
            modules={[Autoplay, Pagination, EffectCube, EffectFade]}
            spaceBetween={0}
            slidesPerView={1}
            loop={true}
            speed={1800}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            pagination={{ clickable: true }}
          >
            {slides.map((slides, index) => (
              <SwiperSlide key={index}>
                <div className="relative w-full h-[300px] md:h-[600px] overflow-hidden rounded-2xl">
                  {/* IMAGE */}
                  <img
                    src={slides.image}
                    alt={slides.title}
                    className="w-full h-full object-cover"
                  />

                  {/* DARK OVERLAY */}
                  <div className="absolute inset-0 bg-black/40 rounded-2xl"></div>

                  {/* TEXT CONTENT */}
                  <div className="absolute bottom-10 left-10 text-white z-10">
                    <h2 className="text-2xl md:text-4xl font-bold">
                      {slides.title}
                    </h2>

                    <p className="mt-3 text-sm md:text-lg max-w-md">
                      {" "}
                      {slides.description}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}

export default Hero;
