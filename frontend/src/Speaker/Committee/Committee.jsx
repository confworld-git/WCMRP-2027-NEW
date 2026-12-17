import "./Committee.css";
import { Link } from "react-router-dom";
// import male from "../../assets/speakers/male.jpg";
// import female from "../../assets/speakers/female.jpg";
import Shubham from "../../assets/speakers/Shubham.jpeg";
import Zouihri from "../../assets/speakers/Zouihri.jpeg";
import Radhega from "../../assets/speakers/Radhega.jpeg";
import Jyothi from "../../assets/speakers/Jyothi.jpeg";
import Battula from "../../assets/speakers/Battula.jpeg";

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

const Committee = () => {
  return (
    <div className="speacker_section">
      <div className="speaker_head speaker_img">
        <div>
          <span>
            <Link to="/">Home</Link> » Organizing Committee
          </span>
          <h1>
            Organizing Committee <br />
            <span>Members</span>
          </h1>
          <p>
            Learn from renowned academicians, industry experts,
            <br /> and research professionals at WCMRP 2027.
          </p>
        </div>
      </div>
      <section
        className="speackers_list"
        data-aos="fade-up"
        data-aos-anchor-placement="top-bottom"
      >
        <div>
          <span className="mini_head">Committee Division</span>
          <h1 className="main_head bottom_bar_left">Scientific Committee</h1>
          <section className="keynote_speaker">
            <div>
              <img src={Shubham} alt="Mr. Shubham Sunil Patil" />
              <h1>Mr. Shubham Sunil Patil</h1>
              <p>Assistant professor,</p>
              <p>Department of Electrical engineering,</p>
              <p>Warana University, Maharashtra, India.</p>
            </div>
            <div>
              <img src={Zouihri} alt="Dr. Zouihri Hafid" />
              <h1>Dr. Zouihri Hafid</h1>
              <p>Professor,</p>
              <p>Department of Chemistry,</p>
              <p>Faculty of Sciences, Ibn Tofail University, Morocco.</p>
            </div>
            {/* <Skeleton /> */}
          </section>
        </div>
        <br />
        <div>
          <span className="mini_head">Committee Division</span>
          <h1 className="main_head bottom_bar_left">Review Committee</h1>
          <section className="keynote_speaker">
            <div>
              <img src={Radhega} alt="Dr. Radhega Ramasamy" />
              <h1>Dr. Radhega Ramasamy</h1>
              <p>Senior Lecturer,</p>
              <p>Faculty of Education & Liberal Studies(FOELS),</p>
              <p>City University, Malaysia.</p>
            </div>
            <div>
              <img src={Jyothi} alt="Dr. Jyothi A P" />
              <h1>Dr. Jyothi A P</h1>
              <p>Professor and HOD,</p>
              <p>Department of Information Science and Engineering,</p>
              <p>Global Academy of Technology, Bengaluru, Karnataka, India.</p>
            </div>
            <div>
              <img src={Battula} alt="Dr. Battula Tirumala Krishna " />
              <h1>Dr. Battula Tirumala Krishna </h1>
              <p>Professor,</p>
              <p>Department of Electronics and Communication Engineering,</p>
              <p>Jawaharlal Nehru Technological University,</p>
              <p>Kakinada, Andhra Pradesh, India.</p>
            </div>
          </section>
        </div>
      </section>
    </div>
  );
};

export default Committee;
