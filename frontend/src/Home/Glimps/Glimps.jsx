
import "./Glimps.css";

const images = import.meta.glob(
  "/src/assets/glimps/*.{png,jpg,jpeg,svg,webp}",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

const Glimps = () => {
  return (
    <section className="glimps">
      <h2>Glimpses of Our Conferences</h2>

      <div className="glimps-gallery">
        {Object.values(images).map((image, index) => (
          <div className="glimps-item" key={index}>
            <img
              src={image}
              alt={`Conference glimpse ${index + 1}`}
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Glimps;
