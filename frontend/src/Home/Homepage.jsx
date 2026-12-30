import LandingPage from "./LandingPage/LandingPage";
import SDG from "./SDG/SDG";
import Welcome from "./Welcome/Welcome";
import Theme from "./Theme/Theme";
import PublicationList from "./PublicationList/PublicationList";
import Highlights from "./Highlights/Highlights";
import Session from "./Session/Session";
import Deadline from "./Deadline/Deadline";
import Guidelines from "./Guidelines/Guidelines";
// import RegistrationSteps from "./RegistrationSteps/RegistrationSteps";
import Why from "./Why/Why";
import Proceeding from "./Proceeding/Proceeding";
import SEO from "../SEO.jsx";
import Testimonial from "./Testimonial/Testimonial.jsx";
import Essential from "../Essential/Essential.jsx";
import Glimps from "./Glimps/Glimps.jsx";

const Homepage = () => {
  return (
    <div className="homepage">
      <SEO
        title="WCMRP 2027 | 3rd World Conference on Multidisciplinary Research & Practices"
        description="Join WCMRP 2027 on 24–25 May in Kuala Lumpur, Malaysia. Present your research, explore multidisciplinary innovations, connect with global scholars and discover publication opportunities."
        keywords="WCMRP 2027, World Conference on Multidisciplinary Research, international research conference 2027, multidisciplinary conference Malaysia, academic conference Kuala Lumpur, research paper submission, Scopus publication opportunities, global academic conference, call for papers 2027"
        path="/"
        image="/wcmrp_logo.jpg"
      />
      <LandingPage />
      <SDG />
      <Welcome />
      <Theme />
      <Essential />
      <Deadline />
      <Session />
      <Guidelines />
      <Testimonial />
      <Glimps />
      <Highlights />
      {/* <RegistrationSteps /> */}
      <Why />
      <Proceeding />
      <PublicationList />
    </div>
  );
};

export default Homepage;
