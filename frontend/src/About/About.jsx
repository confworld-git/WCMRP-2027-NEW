import "./About.css";
import {
  UsersRound,
  Leaf,
  Lightbulb,
  Landmark,
  GraduationCap,
} from "lucide-react";
import { Link } from "react-router-dom";
import SEO from "../SEO.jsx";
import purpose from "../assets/Images/purpose.jpg";

const About = () => {
  return (
    <>
      <SEO
        title="About WCMRP 2027 | Multidisciplinary Research Conference"
        description="Discover WCMRP 2027, the 3rd World Conference on Multidisciplinary Research and Practices, bringing global researchers together to address challenges through innovation."
        keywords="About WCMRP 2027, multidisciplinary research conference, international research conference, interdisciplinary collaboration, sustainable development, research and innovation, academic conference Malaysia"
        path="/About-WCMRP"
      />
      <div>
        <div className="speaker_head about_wcmrp_img">
          <div>
            <span>
              <Link to="/">Home</Link> » About WCMRP
            </span>
            <h1>
              About <span>WCMRP</span>
            </h1>
            <p>
              ResNova 2027 - 3<sup>rd</sup> World Conference on
              Multidisciplinary Research and Practices
            </p>
          </div>
        </div>

        <div className="about_wcmrp">
          <section
            className="about_section"
            data-aos="fade-up"
            data-aos-anchor-placement="top-bottom"
          >
            <div className="about_section_left">
              <span className="mini_head">About the Conference</span>
              <h1 className="main_head">
                ResNova 2027 - 3<sup>rd</sup> Edition of World Conference on
                Multidisciplinary Research (WCMRP-2027)
              </h1>
              <h3>
                ResNova 2027 (WCMRP-2027) is an international platform dedicated
                to advancing multidisciplinary research, scientific discovery
                and innovative thinking. Bringing together researchers,
                academicians, scientists, industry professionals, entrepreneurs
                and policymakers from around the world, the conference aims to
                create meaningful connections across diverse fields of
                knowledge. Under the vision of connecting disciplines, exploring
                new perspectives and transforming ideas into impactful
                solutions, ResNova 2027 encourages collaborative research that
                addresses contemporary challenges and emerging global
                opportunities.
              </h3>
              <h3>
                ResNova 2027 (WCMRP-2027) is an international platform dedicated
                to advancing multidisciplinary research, scientific discovery
                and innovative thinking. Bringing together researchers,
                academicians, scientists, industry professionals, entrepreneurs
                and policymakers from around the world, the conference aims to
                create meaningful connections across diverse fields of
                knowledge. Under the vision of connecting disciplines, exploring
                new perspectives and transforming ideas into impactful
                solutions, ResNova 2027 encourages collaborative research that
                addresses contemporary challenges and emerging global
                opportunities. The conference provides an inclusive academic
                environment for exchanging knowledge, presenting original
                research, exploring emerging developments and fostering
                interdisciplinary partnerships. Through keynote presentations,
                technical sessions, expert panels, interactive workshops and
                research showcases, participants gain opportunities to share
                their findings, engage with international experts and establish
                collaborations that extend beyond traditional disciplinary
                boundaries. ResNova 2027 welcomes research contributions
                spanning science, engineering, technology, healthcare, life
                sciences, education, business, management, social sciences,
                humanities and other emerging research domains. Particular
                emphasis is placed on innovative approaches in artificial
                intelligence, digital transformation, sustainable technologies,
                healthcare advancement, educational innovation, environmental
                sustainability, entrepreneurship and inclusive development.
                Beyond academic presentations, ResNova 2027 seeks to strengthen
                international research networks, encourage industry–academia
                collaboration and support the next generation of researchers and
                innovators. By bringing diverse perspectives together, the
                conference aspires to create an environment where knowledge
                meets innovation, collaboration drives progress, and research
                contributes to meaningful societal and global advancement.
              </h3>
              <div>
                <div>
                  <h1>Hybrid</h1>
                  <p>In-Person + Virtual</p>
                </div>
                <div>
                  <h1>KL</h1>
                  <p>Kuala Lumpur, Malaysia</p>
                </div>
                <div>
                  <h1>2027</h1>
                  <p>
                    3<sup>rd</sup> Edition
                  </p>
                </div>
              </div>
            </div>
            <div className="about_section_right">
              <span className="mini_head">THEME OF THE CONFERENCE</span>
              <h1>
                “Beyond 2030: Connecting Global Research, Innovation &
                Sustainable Development”
              </h1>
              <p>
                The theme of ResNova 2027 – 3<sup>rd</sup> World Conference on
                Multidisciplinary Research (WCMRP-2027), “Beyond 2030:
                Connecting Global Research, Innovation & Sustainable
                Development,” highlights the importance of international
                research collaboration, interdisciplinary innovation and
                collective efforts in shaping a sustainable and progressive
                future. The theme emphasizes the need to connect diverse fields
                of knowledge, integrate emerging technologies and encourage
                collaborative approaches that address complex global challenges.
                It envisions a research-driven ecosystem where academia,
                industry, government and society work together to generate
                transformative ideas and meaningful solutions that extend beyond
                traditional disciplinary boundaries. The conference focuses on
                advancing research and innovation in response to evolving global
                priorities, including technological transformation, climate
                change, healthcare advancement, educational development,
                economic growth, environmental sustainability and social
                inclusion. By fostering partnerships among researchers, academic
                institutions, industry professionals and policymakers, ResNova
                2027 aims to bridge the gap between research discoveries and
                practical applications. The conference encourages innovative
                thinking, knowledge exchange and sustainable practices that
                support the United Nations Sustainable Development Goals (SDGs)
                while exploring emerging opportunities and challenges beyond
                2030. Through multidisciplinary collaboration and global
                knowledge sharing, the conference aspires to contribute to a
                more resilient, inclusive, innovative and sustainable world.
              </p>
            </div>
          </section>
          {/* <section
            className="key_focus"
            data-aos="fade-up"
            data-aos-anchor-placement="top-bottom"
          >
            <span className="mini_head">Research Domains</span>
            <h1 className="main_head">Key Focus Areas</h1>
            <div data-aos="fade-up" data-aos-anchor-placement="top-bottom">
              <div>
                <div>
                  <UsersRound />
                  <h1>Interdisciplinary Collaboration</h1>
                </div>
                <p>
                  Encouraging partnerships across various fields to enhance
                  research impact.
                </p>
              </div>

              <div>
                <div>
                  <Leaf />
                  <h1>Sustainable Development</h1>
                </div>
                <p>
                  Exploring innovative solutions for environmental, social and
                  economic sustainability.
                </p>
              </div>

              <div>
                <div>
                  <Lightbulb />
                  <h1>Technology and Innovation</h1>
                </div>
                <p>
                  Leveraging new technologies and methods to tackle global
                  challenges.
                </p>
              </div>

              <div>
                <div>
                  <Landmark />
                  <h1>Policy and Governance</h1>
                </div>
                <p>
                  Discussing effective strategies for implementing research
                  findings in policy frameworks.
                </p>
              </div>

              <div>
                <div>
                  <GraduationCap />
                  <h1>Education and Capacity Building</h1>
                </div>
                <p>
                  Enhancing skills and knowledge-sharing among researchers and
                  practitioners.
                </p>
              </div>
            </div>
          </section> */}
          <section
            className="key_focus"
            data-aos="fade-up"
            data-aos-anchor-placement="top-bottom"
          >
            <span className="mini_head">Objective & Purpose</span>
            <h1 className="main_head">OBJECTIVE OF THE CONFERENCE</h1>
            <div data-aos="fade-up" data-aos-anchor-placement="top-bottom">
              <div>
                <div>
                  <UsersRound />
                  <h1>Foster Multidisciplinary Knowledge Exchange</h1>
                </div>
                <p>
                  Create opportunities for experts, academicians, researchers
                  and professionals from diverse disciplines to exchange ideas,
                  share expertise and develop innovative approaches to
                  contemporary challenges.
                </p>
              </div>

              <div>
                <div>
                  <Leaf />
                  <h1>Promote Sustainable and Inclusive Progress</h1>
                </div>
                <p>
                  Encourage research and practical initiatives that contribute
                  to sustainable development, social responsibility,
                  environmental protection and long-term global well-being.
                </p>
              </div>

              <div>
                <div>
                  <Lightbulb />
                  <h1>Inspire Emerging Scholars and Future Leaders</h1>
                </div>
                <p>
                  Motivate students, early-career researchers, and young
                  professionals through academic engagement, mentorship,
                  research presentations and opportunities for international
                  collaboration.
                </p>
              </div>

              <div>
                <div>
                  <Landmark />
                  <h1>Explore Solutions to Emerging Global Issues</h1>
                </div>
                <p>
                  Facilitate discussions on pressing global concerns, including
                  technological advancement, climate resilience, public health,
                  education, economic transformation and societal development.
                </p>
              </div>

              <div>
                <div>
                  <GraduationCap />
                  <h1>Highlight Scientific Excellence and New Discoveries</h1>
                </div>
                <p>
                  Provide an international platform to present original
                  research, innovative methodologies, technological
                  breakthroughs and promising developments across multiple
                  fields of study.
                </p>
              </div>

              <div>
                <div>
                  <GraduationCap />
                  <h1>Encourage Research-to-Practice Collaboration</h1>
                </div>
                <p>
                  Build meaningful partnerships between universities, research
                  institutions, industries, government organizations and
                  policymakers to transform academic knowledge into real-world
                  solutions.
                </p>
              </div>

              <div>
                <div>
                  <GraduationCap />
                  <h1>Expand International Academic Partnerships</h1>
                </div>
                <p>
                  Strengthen global connections through institutional
                  partnerships, collaborative projects, cross-cultural learning
                  and knowledge-sharing networks that create lasting research
                  opportunities.
                </p>
              </div>
            </div>
          </section>
          <section
            className="purpose"
            data-aos="fade-up"
            data-aos-anchor-placement="top-bottom"
          >
            <img src={purpose} alt="" />
            <h1 className="main_head">PURPOSE OF THE CONFERENCE</h1>
            <p>
              ResNova 2027 (WCMRP-2027) is envisioned as an international forum
              dedicated to advancing multidisciplinary research, academic
              excellence and professional collaboration. It aims to bring
              together distinguished scholars, researchers, educators,
              scientists, entrepreneurs and industry experts from around the
              world to share their perspectives, exchange innovative ideas and
              explore emerging developments in their respective fields. The
              conference provides a valuable opportunity to encourage
              intellectual engagement, promote cross-disciplinary understanding
              and identify innovative pathways for addressing contemporary
              challenges at both national and international levels. The
              conference is committed to strengthening the relationship between
              research, innovation and real-world applications by encouraging
              meaningful interaction among academic institutions, industries,
              research communities and public organizations. By facilitating
              scientific discussions, technical presentations, interactive
              sessions and international networking, WCMRP-2027 aims to inspire
              new research directions, support emerging innovations and
              encourage collaborative solutions for a better future. It also
              seeks to promote responsible technological advancement,
              sustainable practices, inclusive growth and knowledge-driven
              development in alignment with global priorities and the United
              Nations Sustainable Development Goals.
            </p>
          </section>
        </div>

        <div className="redirection_link">
          <h1>Ready to contribute? Submit your paper and join ResNova 3<sup>rd</sup> WCMRP 2027.</h1>
          <a href="/abstract-full-paper-submission">Submit Paper</a>
        </div>
      </div>
    </>
  );
};

export default About;
