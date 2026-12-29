import "./Session.css";
import { IoArrowForward } from "react-icons/io5";
import { useNavigate } from "react-router-dom";

import session1 from "../../assets/sessions/session1.png";
import session2 from "../../assets/sessions/session2.png";
import session3 from "../../assets/sessions/session3.png";
import session4 from "../../assets/sessions/session4.png";
import session5 from "../../assets/sessions/session5.png";
import session6 from "../../assets/sessions/session6.png";
import session7 from "../../assets/sessions/session7.png";
import session8 from "../../assets/sessions/session8.png";
import session9 from "../../assets/sessions/session9.png";
import session10 from "../../assets/sessions/session10.png";
import session11 from "../../assets/sessions/session11.png";
import session12 from "../../assets/sessions/session12.png";

const sdgFiles = import.meta.glob(
  "/src/assets/SDG_Icons/E-WEB-Goal-*.{png,jpg,jpeg,svg,webp}",
  {
    eager: true,
    query: "?url",
    import: "default",
  },
);

const SDG_ICONS = Object.fromEntries(
  Object.entries(sdgFiles).map(([path, url]) => [
    Number(path.match(/Goal-(\d+)/)[1]),
    url,
  ]),
);

const SESSIONS = [
  {
    session: 1,
    img: session1,
    sdg: [4, 13, 17],
    title: "Interdisciplinary Approaches to Sustainable Development",
  },
  {
    session: 2,
    img: session2,
    sdg: [4, 7, 9, 11, 12],
    title:
      "Engineering Innovation, Emerging Technologies and Global Development",
  },
  {
    session: 3,
    img: session3,
    sdg: [4, 8, 9, 16],
    title: "Artificial Intelligence, Robotics, Automation and Cybersecurity",
  },
  {
    session: 4,
    img: session4,
    sdg: [4, 8, 9, 10, 17],
    title:
      "Future Skills Development, Research Excellence and Capacity Building",
  },
  {
    session: 5,
    img: session5,
    sdg: [9, 11],
    title: "Emerging Technologies, Digital Transformation and Innovation",
  },
  {
    session: 6,
    img: session6,
    sdg: [4, 10],
    title: "Future-Ready Education, Digital Learning and Pedagogical Practices",
  },
  {
    session: 7,
    img: session7,
    sdg: [7, 12, 13],
    title:
      "Climate Change, Environmental Sustainability and Green Technologies",
  },
  {
    session: 8,
    img: session8,
    sdg: [3, 9],
    title: "Healthcare Innovation, Biomedical Research and Life Sciences",
  },
  {
    session: 9,
    img: session9,
    sdg: [5, 16],
    title: "Social Sciences, Humanities, Governance and Policy Innovation",
  },
  {
    session: 10,
    img: session10,
    sdg: [5, 10],
    title: "Women Empowerment, Gender Equality and Inclusive Leadership",
  },
  {
    session: 11,
    img: session11,
    sdg: [8, 17],
    title: "Global Research Collaboration and Academic Partnerships",
  },
  {
    session: 12,
    img: session12,
    sdg: [8, 17],
    title: "Global Business, Management, Innovation and Strategic Partnerships",
  },
];

const Session = () => {
  const navigate = useNavigate();

  return (
    <div
      className="session_list"
      data-aos="fade-up"
      data-aos-anchor-placement="top-bottom"
    >
      <span>Research Tracks</span>
      <div>
        <h1 className="main_head">Call for Papers & SDG Alignment</h1>
        <p
          className="Hybrid"
          onClick={() => navigate("/Session-Tracks-&-Call-For-Papers")}
        >
          View All Topics <IoArrowForward />
        </p>
      </div>
      <p>
        Explore 12 peer-reviewed sessions covering diverse areas of
        multidisciplinary research and education, each aligned with the UN
        Sustainable Development Goals (SDGs). Choose the session that best
        matches your research, with interdisciplinary and cross-session
        submissions encouraged.
      </p>

      <section
        className="session_grid"
        data-aos="fade-up"
        data-aos-anchor-placement="top-bottom"
      >
        {SESSIONS.map((item) => (
          <article className="session_card" key={item.session}>
            <img
              className="session_img"
              src={item.img}
              alt={item.title}
              loading="lazy"
            />
            <div className="session_body">
              <small>Session {item.session}</small>
              <h3>{item.title}</h3>
              <div className="session_sdgs">
                {item.sdg.map((n) => (
                  <img
                    key={n}
                    src={SDG_ICONS[n]}
                    alt={`SDG ${n}`}
                    title={`SDG ${n}`}
                  />
                ))}
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
};

export default Session;
