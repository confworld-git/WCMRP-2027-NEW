import "./CallForPapers.css";
import { Link } from "react-router-dom";
import sessoion1 from "../assets/sessions/session1.png";
import sessoion2 from "../assets/sessions/session2.png";
import sessoion3 from "../assets/sessions/session3.png";
import sessoion4 from "../assets/sessions/session4.png";
import sessoion5 from "../assets/sessions/session5.png";
import sessoion6 from "../assets/sessions/session6.png";
import sessoion7 from "../assets/sessions/session7.png";
import sessoion8 from "../assets/sessions/session8.png";
import sessoion9 from "../assets/sessions/session9.png";
import sessoion10 from "../assets/sessions/session10.png";
import sessoion11 from "../assets/sessions/session11.png";
import sessoion12 from "../assets/sessions/session12.png";
import SEO from "../SEO";
import { conferenceEventSchema, SITE_URL } from "../seoSchemas";
import Deadline from "../Home/Deadline/Deadline.jsx";

const TRACKS = [
  {
    id: "t1",
    name: "Interdisciplinary Approaches to Sustainable Development",
    sdg: "4, 13, 17",
    img: sessoion1,
    topics: [
      "Education for Sustainable Development, Global Citizenship and Green Skills",
      "Climate Change Mitigation, Adaptation and Environmental Resilience",
      "Global Partnerships, International Collaboration and Knowledge Exchange",
      "Interdisciplinary Research and Innovation for SDG Achievement",
      "Digital Technologies, Artificial Intelligence and Sustainable Transformation",
      "Climate Education, Environmental Awareness and Science Communication",
      "Renewable Energy, Green Technologies and Low-Carbon Development",
      "Sustainable Communities, Social Equity and Inclusive Growth",
      "Green Economy, Circular Economy and Sustainable Business Practices",
      "Climate Policy, Environmental Governance and Global Cooperation",
      "Youth Leadership, Community Engagement and Climate Action",
      "Sustainable Development Assessment, Impact Measurement and SDG Implementation",
    ],
  },
  {
    id: "t2",
    name: "Engineering Innovation, Emerging Technologies and Global Development",
    sdg: "4, 7, 9, 11, 12",
    img: sessoion2,
    topics: [
      "Advanced Engineering Design, Computational Modelling and Simulation",
      "Artificial Intelligence, Machine Learning and Intelligent Systems",
      "Robotics, Mechatronics, Automation and Autonomous Technologies",
      "Quantum Computing, High-Performance Computing and Emerging Digital Technologies",
      "Sustainable Engineering, Renewable Energy and Green Technologies",
      "Industry 4.0, Industry 5.0 and Smart Manufacturing",
      "Semiconductor Technology, Electronics and Next-Generation Communication",
      "Advanced Materials, Nanotechnology and Functional Materials",
      "Biomedical Engineering, Biotechnology and Healthcare Technologies",
      "Smart Infrastructure, Sustainable Construction and Urban Technologies",
      "Aerospace Engineering, Space Technologies and Future Mobility",
      "Engineering for Global Development, Social Innovation and Technology Transfer",
    ],
  },
  {
    id: "t3",
    name: "Artificial Intelligence, Robotics, Automation and Cybersecurity",
    sdg: "4, 8, 9, 16",
    img: sessoion3,
    topics: [
      "Artificial Intelligence, Machine Learning and Deep Learning",
      "Generative AI, Large Language Models and Intelligent Computing",
      "Robotics, Autonomous Systems and Human-Robot Interaction",
      "Industrial Automation, Mechatronics and Smart Manufacturing",
      "Cybersecurity, Network Security and Digital Forensics",
      "Data Science, Big Data Analytics and Computational Intelligence",
      "Internet of Things, Edge Computing and Smart Connected Systems",
      "Autonomous Vehicles, Intelligent Transportation and Mobility",
      "Cloud Computing, Blockchain and Distributed Technologies",
      "Computer Vision, Natural Language Processing and Pattern Recognition",
      "Responsible AI, AI Ethics, Privacy and Digital Governance",
      "AI, Robotics and Cybersecurity Applications for Sustainable Development",
    ],
  },
  {
    id: "t4",
    name: "Future Skills Development, Research Excellence and Capacity Building",
    sdg: "4, 8, 9, 10, 17",
    img: sessoion4,
    topics: [
      "Future Skills, Employability and Workforce Transformation",
      "Higher Education Innovation, Academic Excellence and Quality Assurance",
      "Research Excellence, Scientific Innovation and Scholarly Impact",
      "Research Capacity Building, Mentorship and Institutional Development",
      "Digital Transformation, AI and Technology-Enabled Learning",
      "Entrepreneurship, Innovation and Startup Ecosystems",
      "Faculty Development, Academic Leadership and Professional Advancement",
      "Industry–Academia Collaboration and Skill-Based Education",
      "Inclusive Education, Digital Equity and Community Empowerment",
      "Global Research Networks, International Partnerships and Knowledge Exchange",
      "Research Ethics, Open Science and Intellectual Property Management",
      "Sustainable Education, Institutional Resilience and SDG-Oriented Research",
    ],
  },
  {
    id: "t5",
    name: "Emerging Technologies, Digital Transformation and Innovation",
    sdg: "9, 11",
    img: sessoion5,
    topics: [
      "Artificial Intelligence, Machine Learning and Generative AI",
      "Data Science, Big Data Analytics and Intelligent Computing",
      "Internet of Things, Edge Computing and Smart Technologies",
      "Cloud Computing, Quantum Computing and Distributed Systems",
      "Cybersecurity, Data Privacy and Digital Trust",
      "Robotics, Automation and Autonomous Systems",
      "Digital Transformation, Industry 4.0 and Industry 5.0",
      "Blockchain, FinTech and Digital Economy",
      "Virtual Reality, Augmented Reality and Immersive Technologies",
      "Emerging Technologies in Education, Healthcare and Society",
      "Sustainable Technologies, Green Innovation and Digital Sustainability",
      "Advanced Materials, Nanotechnology and Future Technologies",
    ],
  },
  {
    id: "t6",
    name: "Future-Ready Education, Digital Learning and Pedagogical Practices",
    sdg: "4, 10",
    img: sessoion6,
    topics: [
      "Innovative Teaching and Learning Methodologies",
      "AI-Enabled Education",
      "Digital and Blended Learning",
      "Curriculum Design and Educational Assessment",
      "Higher Education Transformation",
      "Teacher Training and Professional Development",
      "Educational Psychology",
      "Lifelong Learning and Professional Education",
      "Education for Sustainable Development",
      "Managed Learning Environments (MLEs)",
      "Learning Management Systems (LMS)",
      "Massive Open Online Courses (MOOCs)",
      "Education 5.0 and Human-Centric Innovation",
      "Experiential and Activity-Based Learning",
      "Project-Based and Problem-Based Learning",
      "Inquiry-Based and Research-Oriented Teaching",
    ],
  },
  {
    id: "t7",
    name: "Climate Change, Environmental Sustainability and Green Technologies",
    sdg: "7, 12, 13",
    img: sessoion7,
    topics: [
      "Renewable Energy Technologies",
      "Climate Change and Environmental Protection",
      "Green Technologies and Sustainable Engineering",
      "Energy Efficiency and Storage",
      "Waste Management and Circular Economy",
      "Sustainable Infrastructure",
      "Environmental Policies and Governance",
      "SDG-Based Research and Development",
      "Climate Change: Measurements, Modeling and Predictions",
      "The Science of Natural Disasters: Earthquakes, Hurricanes, Floods and Wildfires",
      "Climate Change and Health",
      "Migration, Poverty and Gender Issues in the Face of Climate Change",
      "Carbon Sequestration and Emission Reduction",
    ],
  },
  {
    id: "t8",
    name: "Healthcare Innovation, Biomedical Research and Life Sciences",
    sdg: "3, 9",
    img: sessoion8,
    topics: [
      "Biomedical Sciences, Molecular Biology and Translational Research",
      "Biotechnology, Genetic Engineering and Molecular Diagnostics",
      "Clinical Medicine, Precision Healthcare and Therapeutic Innovations",
      "Pharmaceutical Sciences, Drug Discovery and Advanced Drug Delivery",
      "Public Health, Epidemiology and Global Healthcare",
      "Microbiology, Immunology and Infectious Disease Research",
      "Neuroscience, Mental Health and Behavioural Sciences",
      "Nutrition, Food Science and Human Health",
      "Digital Healthcare, Medical Informatics and AI Applications",
      "Regenerative Medicine, Stem Cell Research and Tissue Engineering",
      "Allied Health Sciences, Nursing and Rehabilitation Technologies",
      "Environmental Health and Sustainable Life Sciences",
    ],
  },
  {
    id: "t9",
    name: "Social Sciences, Humanities, Governance and Policy Innovation",
    sdg: "5, 16",
    img: sessoion9,
    topics: [
      "Social Transformation, Inclusion and Human Development",
      "Culture, Heritage, Humanities and Indigenous Knowledge",
      "Democratic Governance, Institutional Reforms and Public Administration",
      "Digital Governance, AI and Technology-Driven Public Services",
      "Public Policy Innovation, Evaluation and Evidence-Based Decision-Making",
      "Gender, Human Rights, Equity and Social Justice",
      "Sustainable Development, Climate Policy and Environmental Governance",
      "Global Challenges, International Relations and Interdisciplinary Futures",
    ],
  },
  {
    id: "t10",
    name: "Women Empowerment, Gender Equality and Inclusive Leadership",
    sdg: "5, 10",
    img: sessoion10,
    topics: [
      "Women Empowerment: Opportunities, Challenges and Emerging Perspectives",
      "Gender Equality, Social Justice and Inclusive Development",
      "Women Entrepreneurship, Innovation and Economic Independence",
      "Women in STEM, Digital Transformation and Emerging Technologies",
      "Women in Political, Corporate and Institutional Leadership",
      "Gender Diversity, Equity and Inclusion in the Workplace",
      "Gender-Based Violence, Human Rights and Legal Empowerment",
      "Education, Skill Development and Women's Leadership",
      "Intersectionality, Marginalized Women and Social Inclusion",
      "Gender-Responsive Governance, Policy and Institutional Reforms",
      "Women, Climate Change and Sustainable Development",
      "Mentorship, Networking and Next-Generation Women Leaders",
    ],
  },
  {
    id: "t11",
    name: "Global Research Collaboration and Academic Partnerships",
    sdg: "8, 17",
    img: sessoion11,
    topics: [
      "International Research Collaboration and Global Knowledge Exchange",
      "Strategic Academic Partnerships and Institutional Alliances",
      "Cross-Border Research Networks and Multidisciplinary Innovation",
      "Internationalization of Higher Education and Academic Mobility",
      "Joint Research Projects, Publications and Grant Opportunities",
      "University–Industry–Government Partnerships",
      "Digital Transformation and AI-Enabled Research Collaboration",
      "Research Innovation, Commercialization and Technology Transfer",
      "Research Capacity Building and Early-Career Researcher Development",
      "Open Science, Research Ethics and Global Research Governance",
      "Collaborative Research for Sustainable Development Goals (SDGs)",
      "Global Academic Excellence, Science Diplomacy and Knowledge Transfer",
    ],
  },
  {
    id: "t12",
    name: "Global Business, Management, Innovation and Strategic Partnerships",
    sdg: "8, 17",
    img: sessoion12,
    topics: [
      "Global Business Strategies, International Trade and Investment",
      "Strategic Management, Leadership and Organizational Excellence",
      "Entrepreneurship, Startups and Innovation Ecosystems",
      "Digital Transformation, Artificial Intelligence and Business Analytics",
      "Global Strategic Alliances, Joint Ventures and Partnerships",
      "University–Industry Collaboration and Knowledge Transfer",
      "Marketing Innovation, Consumer Behaviour and Brand Management",
      "Financial Management, FinTech and Global Investment Strategies",
      "Supply Chain Management, Logistics and Global Operations",
      "Human Resource Management and Future Workforce Transformation",
      "Corporate Governance, Business Ethics and Risk Management",
      "Sustainable Business Models, ESG and Corporate Social Responsibility",
      "Social Entrepreneurship, Inclusive Business and Economic Development",
      "Technology Innovation, Industry 4.0, Industry 5.0 and Business Transformation",
      "Global Competitiveness, Business Resilience and Emerging Markets",
    ],
  },
];

const SESSIONS = [
  {
    session: 1,
    img: sessoion1,
    sdg: [4, 13, 17],
    title: "Interdisciplinary Approaches to Sustainable Development",
  },
  {
    session: 2,
    img: sessoion2,
    sdg: [4, 7, 9, 11, 12],
    title:
      "Engineering Innovation, Emerging Technologies and Global Development",
  },
  {
    session: 3,
    img: sessoion3,
    sdg: [4, 8, 9, 16],
    title: "Artificial Intelligence, Robotics, Automation and Cybersecurity",
  },
  {
    session: 4,
    img: sessoion4,
    sdg: [4, 8, 9, 10, 17],
    title:
      "Future Skills Development, Research Excellence and Capacity Building",
  },
  {
    session: 5,
    img: sessoion5,
    sdg: [9, 11],
    title: "Emerging Technologies, Digital Transformation and Innovation",
  },
  {
    session: 6,
    img: sessoion6,
    sdg: [4, 10],
    title: "Future-Ready Education, Digital Learning and Pedagogical Practices",
  },
  {
    session: 7,
    img: sessoion7,
    sdg: [7, 12, 13],
    title:
      "Climate Change, Environmental Sustainability and Green Technologies",
  },
  {
    session: 8,
    img: sessoion8,
    sdg: [3, 9],
    title: "Healthcare Innovation, Biomedical Research and Life Sciences",
  },
  {
    session: 9,
    img: sessoion9,
    sdg: [5, 16],
    title: "Social Sciences, Humanities, Governance and Policy Innovation",
  },
  {
    session: 10,
    img: sessoion10,
    sdg: [5, 10],
    title: "Women Empowerment, Gender Equality and Inclusive Leadership",
  },
  {
    session: 11,
    img: sessoion11,
    sdg: [8, 17],
    title: "Global Research Collaboration and Academic Partnerships",
  },
  {
    session: 12,
    img: sessoion12,
    sdg: [8, 17],
    title: "Global Business, Management, Innovation and Strategic Partnerships",
  },
];

const sdgFiles = import.meta.glob(
  "/src/assets/SDG_Icons/E-WEB-Goal-*.{png,jpg,jpeg,svg,webp}",
  {
    eager: true,
    query: "?url",
    import: "default",
  },
);

const SDG_ICON = Object.fromEntries(
  Object.entries(sdgFiles).map(([path, url]) => [
    Number(path.match(/Goal-(\d+)/)[1]),
    url,
  ]),
);

const pad = (n) => String(n).padStart(2, "0");
const SDG_ICONS = import.meta.glob("/src/assets/SDG_Icons/E-WEB-Goal-*.png", {
  eager: true,
  query: "?url",
  import: "default",
});

export default function CallForPapers({ accent = "#0B6E6E" }) {
  return (
    <>
      <SEO
        title="Call for Papers | Multidisciplinary Research Conference"
        description="Submit your research paper to WCMRP 2027. Explore five multidisciplinary research tracks covering engineering, life sciences, business, education, technology, social sciences and humanities."
        keywords="WCMRP 2027 call for papers, call for papers 2027, international conference paper submission, multidisciplinary research topics, engineering research conference, physical and life sciences conference, business management research, educational technology conference, social sciences conference, humanities research conference, academic paper submission"
        path="/Session-Tracks-&-Call-For-Papers"
        jsonLd={{
          ...conferenceEventSchema,
          url: `${SITE_URL}/Session-Tracks-&-Call-For-Papers`,
        }}
      />
      <div className="cfp" style={{ "--accent": accent }}>
        <div className="speaker_head session_img">
          <div>
            <span>
              <Link to="/">Home</Link> » Session Tracks
            </span>
            <h1>
              Call for <span>Papers</span>
            </h1>
            <p>
              We invite scholars, academicians and practitioners to share
              groundbreaking <br /> perspectives across various fields to
              advance interdisciplinary innovations.
            </p>
          </div>
        </div>

        <div className="session_head">
          <span>12 Sessions</span>
          <h1>Call for Papers & SDG Alignment</h1>
          <p>
            Explore 12 peer-reviewed sessions covering diverse areas of
            multidisciplinary research and education, each aligned with the UN
            Sustainable Development Goals (SDGs). Choose the session that best
            matches your research, with interdisciplinary and cross-session
            submissions encouraged.
          </p>
        </div>

        <section
          className="cfp__picker"
          data-aos="fade-up"
          data-aos-anchor-placement="top-bottom"
        >
          <div
            className="cfp__picker-inner"
            data-aos="fade-up"
            data-aos-anchor-placement="top-bottom"
          >
            <p className="cfp__eyebrow">Choose your track</p>
            <div className="cfp__cards">
              {TRACKS.map((t, i) => (
                <a key={t.id} className="cfp__card" href={`#${t.id}`}>
                  <span className="cfp__card-num">Session {pad(i + 1)}</span>
                  <span className="cfp__h cfp__card-name">{t.name}</span>
                  <span className="cfp__card-sdg-label">SDG Alignment</span>
                  <span className="cfp__card-sdgs">
                    {t.sdg.split(",").map((goal) => {
                      const number = goal.trim();
                      const icon =
                        SDG_ICONS[
                          `/src/assets/SDG_Icons/E-WEB-Goal-${number.padStart(2, "0")}.png`
                        ];
                      return (
                        <img
                          key={number}
                          src={icon}
                          alt={`SDG ${number}`}
                          title={`SDG ${number}`}
                        />
                      );
                    })}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {TRACKS.map((t, i) => (
          <section
            key={t.id}
            id={t.id}
            className={`cfp__track${i % 2 === 1 ? " cfp__track--alt" : ""}`}
            data-aos="fade-up"
            data-aos-anchor-placement="top-bottom"
          >
            <div
              className="cfp__row"
              data-aos="fade-up"
              data-aos-anchor-placement="top-bottom"
            >
              <div className="cfp__left">
                <div className="float_cnt">
                  {/* <img className="cfp__track-img" src={t.img} alt={t.name} /> */}
                  {SESSIONS.filter((item) => `t${item.session}` === t.id).map(
                    (item) => (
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
                                src={SDG_ICON[n]}
                                alt={`SDG ${n}`}
                                title={`SDG ${n}`}
                              />
                            ))}
                          </div>
                        </div>
                      </article>
                    ),
                  )}
                  {/* <div className="small_sdg_float">
                    <span className="cfp__card-sdg-label">SDG Alignment</span>
                    <span className="cfp__card-sdgs">
                      {t.sdg.split(",").map((goal) => {
                        const number = goal.trim();
                        const icon =
                          SDG_ICONS[
                            `/src/assets/SDG_Icons/E-WEB-Goal-${number.padStart(2, "0")}.png`
                          ];
                        return (
                          <img
                            key={number}
                            src={icon}
                            alt={`SDG ${number}`}
                            title={`SDG ${number}`}
                          />
                        );
                      })}
                    </span>
                  </div> */}
                </div>
              </div>
              <ul className="cfp__right cfp__chips">
                <div>
                  <p className="cfp__eyebrow">Track {pad(i + 1)}</p>
                  <h2 className="cfp__h cfp__track-title">{t.name}</h2>
                  <p className="cfp__track-note">
                    Select a topic domain below to submit your manuscript for
                    presentation.
                  </p>
                </div>
                {t.topics.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>
      <p className="note">
        Note: ResNova-2027 Proceedings will be submitted to the Web of science
        Book citation index (BkCI) and Scopus for evaluation and indexing
        purposes (T&C)* apply.
      </p>
      <Deadline />
    </>
  );
}
