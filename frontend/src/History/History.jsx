import "./History.css";
import { Link } from "react-router-dom";
import { useState } from "react";
import wcmrp25 from "../assets/past-conference/wcmrp-2025/wcmrp.jpg";
import wcmrp26 from "../assets/past-conference/wcmrp-2026/wcmrp.jpg";
import proceeding from "../assets/file-svg/conference-brochure.svg";
import report from "../assets/file-svg/report.svg";
import SEO from "../SEO";

const EDITIONS = [
  {
    year: 2025,
    edition: "1st",
    dates: "19th & 20th May, 2025",
    venue: "Kuala Lumpur, Malaysia",
    poster: wcmrp25,
    proceedings:
      "https://drive.google.com/file/d/1pmPitjs-K3k2Lw3832K0jzjde-G7Ksj1/view?usp=sharing",
    report:
      "https://drive.google.com/file/d/18HmVB3H0No-GtMHWHdkPbUn0E1QfIk3v/view?usp=sharing",
  },
  {
    year: 2026,
    edition: "2nd",
    dates: "29th & 30th May, 2026",
    venue: "Kuala Lumpur, Malaysia",
    poster: wcmrp26,
    proceedings:
      "https://drive.google.com/file/d/1Pm3cijiSPxiQo0JP96OXaTyPKt2c1m5l/view?usp=sharing",
    report:
      "https://drive.google.com/file/d/1pghLlh43zXm0rIvH4ihnMHoExpWVV9SZ/view?usp=sharing",
  },
];

const RESOURCES = [
  {
    key: "proceedings",
    name: "Conference proceedings",
    action: "Download PDF",
    image: proceeding,
  },
  {
    key: "report",
    name: "Conference report",
    action: "Download PDF",
    image: report,
  },
  //   { key: "gallery", name: "Conference gallery", action: "View photos" },
];

function withSup(text) {
  return text
    .split(/(?<=\d)(st|nd|rd|th)\b/)
    .map((part, i) => (i % 2 ? <sup key={i}>{part}</sup> : part));
}

function YearTabs({ activeYear, onSelect }) {
  return (
    <div className="ch-tabs" role="group" aria-label="Year">
      {EDITIONS.map(({ year }) => (
        <button
          key={year}
          type="button"
          className="ch-tab"
          aria-pressed={year === activeYear}
          onClick={() => onSelect(year)}
        >
          {year}
        </button>
      ))}
    </div>
  );
}

function EditionCard({ data }) {
  const { year, edition, dates, venue, poster } = data;

  return (
    <article className="ch-card">
      <div className="ch-poster">
        {poster ? (
          <img src={poster} alt={`Poster for the ${edition} ICESSU, ${year}`} />
        ) : (
          <div className="ch-poster-empty">{year} poster</div>
        )}
      </div>

      <div className="ch-body">
        <div>
          <p className="ch-edition">
            {withSup(edition)} edition, {year}
          </p>
          <h2 className="ch-title">
            {withSup(edition)} World Conference on Multidisciplinary Research
            and Practices (WCMRP-{year})
          </h2>
        </div>

        <dl className="ch-meta">
          <div>
            <dt>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="lucide lucide-calendar-check preview-icon"
              >
                <path d="M8 2v3" />
                <path d="M16 2v3" />
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <path d="M3 9h18" />
                <path d="m9 15 2 2 4-4" />
              </svg>{" "}
              Dates
            </dt>
            <dd>{withSup(dates) ?? "To be added"}</dd>
          </div>
          <div>
            <dt>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="lucide lucide-map-pin-check preview-icon"
              >
                <path d="M19.43 12.935c.357-.967.57-1.955.57-2.935a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 1.202 0 32 32 0 0 0 .813-.728" />
                <circle cx="12" cy="10" r="3" />
                <path d="m16 18 2 2 4-4" />
              </svg>{" "}
              Venue
            </dt>
            <dd>{venue ?? "To be added"}</dd>
          </div>
        </dl>

        <nav className="ch-links" aria-label="Edition resources">
          {RESOURCES.map(({ key, name, image }) => (
            <a key={key} className="ch-link" href={data[key]} target="_blank">
              <img src={image} alt={`${name} cover, ${year}`} />
              <div>
                <span>{name}</span>
                <small>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="lucide lucide-arrow-big-down-dash preview-icon"
                  >
                    <path d="M14 8a1 1 0 0 1 1 1v2a1 1 0 0 0 1 1h3.293a.707.707 0 0 1 .5 1.207l-6.939 6.939a1.207 1.207 0 0 1-1.708 0l-6.94-6.94a.707.707 0 0 1 .5-1.206H8a1 1 0 0 0 1-1V9a1 1 0 0 1 1-1z" />
                    <path d="M9 4h6" />
                  </svg>
                </small>
              </div>
            </a>
          ))}
        </nav>
      </div>
    </article>
  );
}

const History = () => {
  const [activeYear, setActiveYear] = useState(EDITIONS[0].year);
  const current = EDITIONS.find((e) => e.year === activeYear);
  return (
    <>
      <SEO
        title="History | WCMRP"
        description="Explore the history of WCMRP conferences, including past editions, dates, venues, and available resources such as proceedings and reports."
        keywords="WCMRP history, past conferences, conference editions, WCMRP proceedings, WCMRP reports"
        path="/History"
      />
      <div className="history">
        <div className="speaker_head faq_img">
          <div>
            <span>
              <Link to="/">Home</Link> » History
            </span>
            <h1>
              Past Conference<span> History</span>
            </h1>
            <p>
              A look back at previous WCMRP conferences and their memorable
              highlights.
            </p>
          </div>
        </div>

        <section className="ch">
          <div className="ch-container">
            <header className="ch-header">
              <div>
                <h1>Conference History</h1>
                <p>Past editions of WCMRP. Select a year to see its details.</p>
              </div>
              <YearTabs activeYear={activeYear} onSelect={setActiveYear} />
            </header>
            <EditionCard data={current} />
          </div>
        </section>
      </div>
    </>
  );
};

export default History;
