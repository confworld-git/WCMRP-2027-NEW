import "./Theme.css";
import { LuBookOpen } from "react-icons/lu";
import { HiOutlineChip } from "react-icons/hi";
import { RiHeart3Line } from "react-icons/ri";
import { LuGlobe } from "react-icons/lu";

const Theme = () => {
  return (
    <div
      className="conference_theme"
      data-aos="fade-up"
      data-aos-anchor-placement="top-bottom"
    >
      <div>
        <span>Conference Theme</span>
        <h1>
          “Beyond 2030: Connecting Global Research, Innovation & Sustainable
          Development”
        </h1>
        <p>
          The theme of ResNova 2027 – 3<sup>rd</sup> World Conference on Multidisciplinary
          Research (WCMRP-2027), “Beyond 2030: Connecting Global Research,
          Innovation & Sustainable Development,” highlights the importance of
          international research collaboration, interdisciplinary innovation and
          collective efforts in shaping a sustainable and progressive future.
          The theme emphasizes the need to connect diverse fields of knowledge,
          integrate emerging technologies and encourage collaborative approaches
          that address complex global challenges. It envisions a research-driven
          ecosystem where academia, industry, government and society work
          together to generate transformative ideas and meaningful solutions
          that extend beyond traditional disciplinary boundaries. The conference
          focuses on advancing research and innovation in response to evolving
          global priorities, including technological transformation, climate
          change, healthcare advancement, educational development, economic
          growth, environmental sustainability and social inclusion. By
          fostering partnerships among researchers, academic institutions,
          industry professionals and policymakers, ResNova 2027 aims to bridge
          the gap between research discoveries and practical applications. The
          conference encourages innovative thinking, knowledge exchange and
          sustainable practices that support the United Nations Sustainable
          Development Goals (SDGs) while exploring emerging opportunities and
          challenges beyond 2030. Through multidisciplinary collaboration and
          global knowledge sharing, the conference aspires to contribute to a
          more resilient, inclusive, innovative and sustainable world.
        </p>
      </div>
      <section
        className="theme_category"
        data-aos="fade-up"
        data-aos-anchor-placement="top-bottom"
      >
        <div>
          <div>
            <LuBookOpen />
          </div>
          <h1>Education</h1>
          <p>Pedagogy & Learning</p>
        </div>
        <div>
          <div>
            <HiOutlineChip />
          </div>
          <h1>Technology</h1>
          <p>Engineering & Science</p>
        </div>
        <div>
          <div>
            <RiHeart3Line />
          </div>
          <h1>Social</h1>
          <p>Humanities & Arts</p>
        </div>
        <div>
          <div>
            <LuGlobe />
          </div>
          <h1>Global</h1>
          <p>Sustainability & Growth</p>
        </div>
      </section>
    </div>
  );
};

export default Theme;
