import "./Speaker.css";
import { Link } from "react-router-dom";
import Szarah from "../assets/speakers/Szarah.jpeg";
import Gyanendra from "../assets/speakers/Gyanendra.jpeg";
import Radhega from "../assets/speakers/Radhega.jpeg";
import Bekmyrza from "../assets/speakers/Bekmyrza.jpeg";
import Jon from "../assets/speakers/Jon.webp";

export const Skeleton = () => {
  return (
    <div
      className="speaker_card_skeleton"
      data-aos="fade-up"
      data-aos-anchor-placement="top-bottom"
    >
      <div className="skeleton_image"></div>
      <div className="skeleton_line skeleton_name"></div>
      <div className="skeleton_line skeleton_text"></div>
      <div className="skeleton_line skeleton_text"></div>
    </div>
  );
};

const Speaker = () => {
  return (
    <div className="speacker_section">
      <div className="speaker_head speaker_img">
        <div>
          <span>
            <Link to="/">Home</Link> » Speakers
          </span>
          <h1>
            Meet Our Distinguished <br />
            <span>Speakers</span>
          </h1>
          <p>
            Learn from renowned academicians, industry experts,
            <br /> and research professionals at WCMRP 2027.
          </p>
        </div>
      </div>
      <section className="speackers_list">
        <div data-aos="fade-up" data-aos-anchor-placement="top-bottom">
          <span className="mini_head">Distinguished Roles</span>
          <h1 className="main_head bottom_bar_left">Keynote Speakers</h1>
          <section className="keynote_speaker">
            <div data-aos="fade-up" data-aos-anchor-placement="top-bottom">
              <img src={Jon} alt="Dr. Jon Dron" />
              <h1>Dr. Jon Dron</h1>
              <p>Associate Dean,</p>
              <p>
                Learning & Assessment for the Faculty of Science and Technology,
              </p>
              <p>Athabasca University, Canada.</p>
            </div>
          </section>
        </div>
        <div data-aos="fade-up" data-aos-anchor-placement="top-bottom">
          <span className="mini_head">Distinguished Roles</span>
          <h1 className="main_head bottom_bar_left">Session Speakers</h1>
          <section className="keynote_speaker">
            <div>
              <img src={Szarah} alt="Dr. Szarah V. Sampan" />
              <h1>Dr. Szarah V. Sampan</h1>
              <p>Assistant Professor III,</p>
              <p>Department of General Education,</p>
              <p>Cebu Technological University San Francisco Campus,</p>
              <p>Philippines.</p>
            </div>
          </section>
        </div>
        <br />
        <div data-aos="fade-up" data-aos-anchor-placement="top-bottom">
          <span className="mini_head">Distinguished Roles</span>
          <h1 className="main_head bottom_bar_left">Session Chairs</h1>
          <section className="keynote_speaker">
            <div>
              <img src={Gyanendra} alt="Dr. Gyanendra Rawat" />
              <h1>Dr. Gyanendra Rawat</h1>
              <p>Assistant Professor,</p>
              <p>ICFAI Education School,</p>
              <p>ICFAI University, Dehradun, India.</p>
            </div>
            <div>
              <img src={Radhega} alt="Dr. Radhega Ramasamy" />
              <h1>Dr. Radhega Ramasamy</h1>
              <p>Senior Lecturer,</p>
              <p>Faculty of Education & Liberal Studies(FOELS),</p>
              <p>City University, Malaysia.</p>
            </div>
            <div>
              <img src={Bekmyrza} alt="Mr. Bekmyrza Alyshbaev Samarbekovich" />
              <h1>Mr. Bekmyrza Alyshbaev Samarbekovich</h1>
              <p>
                Curator Coordination specialist at Ala-Too International
                University and Junior Lecturer at IT&BUSINESS College,{" "}
              </p>
              <p>
                Student Development Center at AIU, Ala-Too International
                University, Kyrgyzstan.
              </p>
            </div>
          </section>
        </div>
      </section>
    </div>
  );
};

export default Speaker;
