import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const testimonials = [
  {
    name: "Adebayo K.",
    role: "Business Executive",
    message:
      "The executive ride service is top-notch. Clean vehicles and very professional drivers. Highly recommended!",
  },
  {
    name: "Sarah M.",
    role: "Import/Export Agent",
    message:
      "Their logistics delivery is fast and reliable. My goods always arrive safely and on time.",
  },
  {
    name: "John D.",
    role: "Frequent Traveler",
    message:
      "Airport pickup was smooth and stress-free. The driver was punctual and very professional.",
  },
  {
    name: "Mary A.",
    role: "Daily Commuter",
    message:
      "The city bus service is affordable and comfortable. It has made my daily movement easier.",
  },
];

function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold">
            What Our Clients Say
          </h2>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Real feedback from customers who trust our transportation services.
          </p>
        </div>

        {/* Slider */}
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={30}
          slidesPerView={1}
          loop={true}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
          }}
          pagination={{ clickable: true }}
        >
          {testimonials.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="bg-gray-100 rounded-2xl p-10 text-center shadow-sm max-w-3xl mx-auto">

                {/* Quote */}
                <p className="text-gray-700 text-lg italic mb-6">
                  "{item.message}"
                </p>

                {/* Name */}
                <h3 className="text-xl font-semibold">
                  {item.name}
                </h3>

                {/* Role */}
                <p className="text-gray-500 text-sm mt-1">
                  {item.role}
                </p>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </section>
  );
}

export default Testimonials;