import "./Testimonial.css";

const testimonials = [
  {
    src: "https://www.youtube.com/embed/mpQ4hABVk3M",
    title: "Testimonial Video of 2nd WCMRP-2026",
    location: "Kuala Lumpur, Malaysia",
    vertical: false,
  },
  {
    src: "https://www.youtube.com/embed/1jKqIr_HkG4",
    title: "Testimonial Video of 1st ICETMRS-2025",
    location: "Istanbul, Turkey",
    vertical: false,
  },
  {
    src: "https://www.youtube.com/embed/2KZ2bd0P4TY",
    title: "Testimonial video of Filipino Researcher Share Their Scopus Publication Success Story",
    location: "Manila, Philippines",
    vertical: false,
  },
  {
    src: "https://www.youtube.com/embed/4zk0OVdLonM",
    title: "Testimonial Video of 1st WCMRP-2025",
    location: "Kuala Lumpur, Malaysia",
    vertical: false,
  },
];

const TestimonialCard = ({ item }) => (
  <div className="testimonial-card">
    <div className={`testimonial-video ${item.vertical ? "portrait" : ""}`}>
      <iframe
        src={item.src}
        title={item.title}
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      ></iframe>
    </div>
    <div className="testimonial-details">
      <h4>{item.title}</h4>
      {item.location && <p>{item.location}</p>}
    </div>
  </div>
);

const Testimonial = ({ isVertical = false, title = "Voices from Our Past Delegates" }) => (
  <section className={`testimonials ${isVertical ? "is-vertical" : ""}`}>
    <div className="testimonials-inner">
      <h2>{title}</h2>
      <div className="marquee-wrapper">
        <div className="marquee-track">
          {[...testimonials, ...testimonials].map((item, idx) => (
            <TestimonialCard key={idx} item={item} />
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Testimonial;