import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";



import airportPickup1 from "../assets/images/airport pickup.jpg";
import airportPickup2 from "../assets/images/airportpickup.jpg";

import bmw from "../assets/images/bmw.jpg";
import camry1 from "../assets/images/camry.jpg";
import camry2 from "../assets/images/camry2.jpg";
import camry3 from "../assets/images/camry3.jpg";
import camry4 from "../assets/images/camry4.jpg";

import corolla1 from "../assets/images/corolla1.jpg";
import corolla2 from "../assets/images/corolla2.jpg";
import corolla3 from "../assets/images/corolla3.jpg";

import honda1 from "../assets/images/honda1.jpg";
import honda2 from "../assets/images/honda2.jpg";

import logistics1 from "../assets/images/logistics.jpg";
import truck1 from "../assets/images/truck.jpg";
import truck2 from "../assets/images/truck2.jpg";
import truck3 from "../assets/images/truck3.jpg";
import truck4 from "../assets/images/truck4.jpg";

import bus1 from "../assets/images/bus1.jpg";
import bus2 from "../assets/images/bus2.jpg";
import bus3 from "../assets/images/bus3.jpg";
import bus4 from "../assets/images/bus4.jpg";
import bus5 from "../assets/images/bus5.jpg";


const fleet = [
  {
    title: "Executive Ride",
    description:
      "Premium vehicles for business travel, VIP transportation, and comfortable city rides.",
    images: [
      bmw,
      camry1,
      camry2,
      camry3,
      camry4,
      corolla1,
      corolla2,
      corolla3,
      honda1,
      honda2,
    ],
  },

  {
    title: "Airport Transfer",
    description:
      "Reliable airport pickup and drop-off services with professional drivers.",
    images: [airportPickup1, airportPickup2],
  },

  {
    title: "Logistics & Cargo Transport",
    description:
      "Efficient cargo transportation and delivery services for businesses and individuals.",
    images: [
      logistics1,
      truck1,
      truck2,
      truck3,
      truck4,
    ],
  },

  {
    title: "City Bus Transportation",
    description:
      "Safe and affordable transportation for daily commuting and intercity travel.",
    images: [
      bus1,
      bus2,
      bus3,
      bus4,
      bus5,
    ],
  },
];



function Fleet() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold">
            Our Fleet
          </h2>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Explore our diverse fleet designed to provide comfort,
            reliability, and efficiency for every transportation need.
          </p>
        </div>

        {/* Fleet Grid */}
        <div className="grid sm:grid-cols-2 gap-8">

          {fleet.map((vehicle, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300"
            >

              {/* Image Slider */}
              <Swiper
                modules={[Autoplay, Pagination]}
                slidesPerView={1}
                loop={true}
                autoplay={{
                  delay: 3000,
                  disableOnInteraction: false,
                }}
                pagination={{ clickable: true }}
                className="h-64"
              >
                {vehicle.images.map((image, imgIndex) => (
                  <SwiperSlide key={imgIndex}>
                    <img
                      src={image}
                      alt={vehicle.title}
                      className="w-full h-64 object-cover"
                    />
                  </SwiperSlide>
                ))}
              </Swiper>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-3">
                  {vehicle.title}
                </h3>

                <p className="text-gray-600">
                  {vehicle.description}
                </p>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Fleet;