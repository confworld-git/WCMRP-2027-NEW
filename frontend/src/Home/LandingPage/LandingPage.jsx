import "./Landingpage.css";
import { HiOutlineCalendarDateRange } from "react-icons/hi2";
import { GrLocation } from "react-icons/gr";
import Countdown from "../Countdown/Countdown";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { EffectCards } from "swiper/modules";
import cerada from "../../assets/Logo/clogo.jpeg";

const LandingPage = () => {
  const images = Object.values(
    import.meta.glob("/src/assets/commonheroimages/*", {
      eager: true,
      query: "?url",
      import: "default",
    }),
  );

  return (
    <div className="landing_page">
      <section className="cover-layer"></section>
      <div
        className="left_content"
        data-aos="fade-up"
        data-aos-anchor-placement="top-bottom"
      >
        <span>ResNova 2027</span>
        <h1>
          <span>
            3<sup>rd </sup>
          </span>{" "}
          World Conference on Multidisciplinary Research & Practices (WCMRP -
          2027)
        </h1>
        <h3>
          <i>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-brain preview-icon"
            >
              <path d="M12 18V5" />
              <path d="M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4" />
              <path d="M17.707 6.294A3 3 0 1 0 12 5a3 3 0 1 0-5.707 1.294" />
              <path d="M17.996 5.125a4 4 0 0 1 2.526 5.77" />
              <path d="M18 18a4 4 0 0 0 2-7.465" />
              <path d="M19.967 17.482a4 4 0 1 1-7.967.517 4 4 0 1 1-7.967-.517" />
              <path d="M6 18a4 4 0 0 1-2-7.465" />
              <path d="M6.004 5.125a4 4 0 0 0-2.526 5.77" />
            </svg>
          </i>
          Theme: "Beyond 2030: Connecting Global Research, Innovation &
          Sustainable Development"
        </h3>
        <div className="organizer_dtl">
          <div>
            <img src={cerada} alt="" />
          </div>
          <div>
            <span>Organized by:</span>
            <p>
              Confworld Educational Research and Development Association
              (CERADA)
            </p>
          </div>
        </div>
        <div className="venue">
          <button>
            <HiOutlineCalendarDateRange /> 24-25 May, 2027
          </button>
          <button>
            <GrLocation />
            Kuala Lumpur, Malaysia
          </button>
        </div>
        <p className="isbn">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="lucide lucide-scan-barcode preview-icon"
          >
            <path d="M3 7V5a2 2 0 0 1 2-2h2" />
            <path d="M17 3h2a2 2 0 0 1 2 2v2" />
            <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
            <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
            <path d="M8 7v10" />
            <path d="M12 7v10" />
            <path d="M17 7v10" />
          </svg>
          <strong>ISBN:</strong> 978-63-277645-3-5{" "}
        </p>
      </div>
      <div className="right_content">
        <div
          className="common-hero-slider"
          data-aos="fade-up"
          data-aos-anchor-placement="top-bottom"
        >
          <Swiper
            modules={[Autoplay, Navigation, EffectCards]}
            slidesPerView={1}
            spaceBetween={0}
            loop={true}
            navigation={true}
            pagination={{ clickable: true }}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
          >
            {images.map((image, index) => (
              <SwiperSlide key={index}>
                <img
                  src={image}
                  loading="eager"
                  alt={`Conference ${index + 1}`}
                  className="common-hero-image"
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
        <div>
          <Countdown />
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
