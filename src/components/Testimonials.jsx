import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      company: "TechStart Solutions",
      review:
        "DigitalEdge transformed our online presence. Website traffic increased by 180% within three months."
    },
    {
      name: "Michael Brown",
      company: "Elite Fitness",
      review:
        "Professional design, fast delivery, and exceptional marketing support. Highly recommended."
    },
    {
      name: "Emily Davis",
      company: "Fashion Hub",
      review:
        "Their SEO strategy helped us rank on the first page of Google and generate quality leads."
    },
    {
      name: "David Wilson",
      company: "Wilson Consulting",
      review:
        "The team delivered a modern website that perfectly represents our brand."
    }
  ];

  return (
    <section id="testimonials" className="section testimonials-section">
      <div className="container">
        <h2>What Our Clients Say</h2>

        <Swiper
          modules={[Autoplay, Pagination]}
          slidesPerView={1}
          spaceBetween={30}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false
          }}
          pagination={{
            clickable: true
          }}
          loop={true}
        >
          {testimonials.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="testimonial-card">
                <p className="testimonial-text">
                  "{item.review}"
                </p>

                <h4>{item.name}</h4>

                <span>{item.company}</span>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

export default Testimonials;