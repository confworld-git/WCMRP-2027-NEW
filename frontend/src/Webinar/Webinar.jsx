import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import {
  ArrowRight,
  Award,
  BookCheck,
  BookOpen,
  CalendarDays,
  Clock3,
  FileText,
  Globe2,
  Lightbulb,
  MapPin,
  MessagesSquare,
  ShieldCheck,
  UsersRound,
  Video,
} from "lucide-react";
import "./Webinar.css";
import male from "../assets/Images/couple-dp.svg";
import PhoneInput, { isValidPhoneNumber } from "react-phone-number-input";
import "react-phone-number-input/style.css";
import SEO from "../SEO";

const Webinar = () => {
  const [phone, setPhone] = useState();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleReservationSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const phoneInput = event.currentTarget.querySelector("#webinar-phone");
    if (!phone || !isValidPhoneNumber(phone)) {
      phoneInput?.setCustomValidity(
        "Enter a valid phone number with its country code.",
      );
      phoneInput?.reportValidity();
      return;
    }

    const formData = new FormData(event.currentTarget);
    try {
      setIsSubmitting(true);
      const { data } = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/webinar/`,
        {
          name: formData.get("name"),
          email: formData.get("email"),
          country: formData.get("country"),
          phoneNumber: phone,
          designation: formData.get("designation"),
          department: formData.get("department"),
          university: formData.get("university"),
        },
      );
      console.log(data);
      toast.success(data.message);
      form.reset();
      setPhone("");
    } catch (error) {
      toast.error(error.message);
      console.log(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePhoneChange = (value) => {
    setPhone(value);
    document.getElementById("webinar-phone")?.setCustomValidity("");
  };

  return (
    <>
      <SEO
        title="WCMRP 2027 | Free Pre-Conference Webinar | ResNova 2027"
        description="Join our free pre-conference webinar for ResNova - WCMRP 2027. Explore interdisciplinary innovation for a sustainable future. Register now!"
        keywords="WCMRP 2027, ResNova 2027, Free Webinar, Interdisciplinary Innovation, Sustainable Future, Research Impact, Online Webinar, Academic Conference"
        path="/Webinar"
      />
      <div className="webinar">
        <section className="webinar_head">
          <div className="right_web">
            <span>Free Pre-Conference Webinar | ResNova 2027</span>
            <h1>
              From Research to Real-World Impact: Interdisciplinary Innovation
              for a Sustainable Future
            </h1>
            <div className="benifits_web">
              <div>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-calendar preview-icon"
                >
                  <path d="M8 2v3" />
                  <path d="M16 2v3" />
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <path d="M3 9h18" />
                </svg>
                <span>
                  10<sup>th</sup> February, 2027
                </span>
              </div>
              <div>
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
                  class="lucide lucide-clock-8 preview-icon"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l-4 2" />
                </svg>
                6:00 PM to 7:00 PM (Malaysia Time Zone)
              </div>
              <div>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-presentation preview-icon"
                >
                  <path d="M2 3h20" />
                  <path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3" />
                  <path d="m7 21 5-5 5 5" />
                </svg>
                Online
              </div>
              <div>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-badge-check preview-icon"
                >
                  <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
                  <path d="m16 9-5.5 5.5L8 12" />
                </svg>
                Free
              </div>
            </div>
            <div className="apply_web">
              <a href="#webinar-reserve">Register now</a>
              <p>🖐🏼</p>
            </div>
          </div>
          <div className="left_web">
            <img src={male} alt="" />
            <div>
              <p>Distinguished Speaker will be announced soon</p>
            </div>
          </div>
        </section>

        <section className="float_web">
          <div>
            <h2>Online Webinar · 100% Free</h2>
            <div>
              <span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-calendar preview-icon"
                >
                  <path d="M8 2v3" />
                  <path d="M16 2v3" />
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <path d="M3 9h18" />
                </svg>
              </span>
              <p>
                10<sup>th</sup> February, 2027
              </p>
            </div>
            <div>
              <span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-clock-8 preview-icon"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l-4 2" />
                </svg>
              </span>
              <p>6:00 PM to 7:00 PM (Malaysia Time Zone)</p>
            </div>
          </div>
        </section>

        <section className="about_web">
          <div className="about_web__card about_web__overview">
            <div className="about_web__section-heading">
              <span className="about_web__heading-icon" aria-hidden="true">
                <BookOpen size={20} />
              </span>
              <div>
                <h2>About the Webinar</h2>
              </div>
            </div>
            <p>
              Good research does not have to end on a journal page. It can
              improve how people learn, work, stay healthy and care for the
              planet. Getting there usually takes more than one discipline,
              because real problems do not arrive neatly sorted by subject.
              <br /> This free online webinar looks at how to move from a
              research question to a practical outcome: forming teams across
              fields, designing studies around real needs and sharing results
              with the people who can use them.
            </p>
            <div className="about_web__takeaway">
              <Lightbulb size={19} aria-hidden="true" />
              <span>
                Connect ideas across fields and turn them into global impact.
              </span>
            </div>
          </div>
          <div className="about_web__card about_web__topics">
            <div className="about_web__section-heading">
              <span className="about_web__heading-icon" aria-hidden="true">
                <MessagesSquare size={20} />
              </span>
              <div>
                <h2>Key Discussion Points</h2>
              </div>
            </div>
            <ul>
              <li>
                <Globe2 size={19} aria-hidden="true" />
                <span>
                  <strong>Start with a real problem:</strong> Frame a research
                  question around the needs of communities, industry or policy.
                </span>
              </li>
              <li>
                <UsersRound size={19} aria-hidden="true" />
                <span>
                  <strong>Build interdisciplinary teams:</strong> Find
                  collaborators, agree on roles and bridge different methods and
                  vocabularies.
                </span>
              </li>
              <li>
                <FileText size={19} aria-hidden="true" />
                <span>
                  <strong>Design for sustainability:</strong> Connect your work
                  to the UN Sustainable Development Goals in a specific,
                  measurable way.
                </span>
              </li>
              <li>
                <BookCheck size={19} aria-hidden="true" />
                <span>
                  <strong>Turn findings into impact:</strong> Communicate
                  results to practitioners, policymakers and the public.
                </span>
              </li>
              <li>
                <ShieldCheck size={19} aria-hidden="true" />
                <span>
                  <strong>Publish responsibly:</strong> Prepare a clear abstract
                  and paper, choose suitable journals and use AI tools
                  ethically.
                </span>
              </li>
            </ul>
          </div>
        </section>

        <section className="web_speaker_sec">
          <div className="sp_pro">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-user preview-icon"
            >
              <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </div>
          <div className="sp_info">
            <span>Distinguished Speaker</span>
            <h2>will be announced soon</h2>
            <p>The speaker's biography will be published shortly.</p>
          </div>
        </section>

        <section className="webinar-reserve" id="webinar-reserve">
          <div className="webinar-reserve__heading">
            <h2>Reserve Your Free Spot</h2>
            <p>
              Complete the form below to reserve your spot at this exclusive
              webinar.
            </p>
          </div>

          <div className="webinar-reserve__grid">
            <aside className="webinar_details">
              <div className="webinar_details__top">
                <span className="webinar_details__icon" aria-hidden="true">
                  <Video size={22} />
                </span>
                <span className="webinar_details__tag">
                  Free online webinar
                </span>
              </div>
              <h2>
                From Research to{" "}
                <span style={{ textWrap: "nowrap" }}>Real-World</span> Impact
              </h2>
              <p className="webinar_details__intro">
                Interdisciplinary Innovation for a Sustainable Future
              </p>

              <ul className="webinar_details__list">
                <li>
                  <CalendarDays size={19} aria-hidden="true" />
                  <span>
                    <strong>Date</strong>
                    <span>
                      10<sup>th</sup> Feb, 2027
                    </span>
                  </span>
                </li>
                <li>
                  <Clock3 size={19} aria-hidden="true" />
                  <span>
                    <strong>Time</strong>
                    6:00 PM to 7:00 PM (Malaysia Time Zone)
                  </span>
                </li>
                <li>
                  <MapPin size={19} aria-hidden="true" />
                  <span>
                    <strong>Location</strong>
                    Join online from anywhere
                  </span>
                </li>
                <li>
                  <MapPin size={19} aria-hidden="true" />
                  <span>
                    <strong>Fee</strong>
                    100% Free
                  </span>
                </li>
                <li>
                  <MapPin size={19} aria-hidden="true" />
                  <span>
                    <strong>Conference</strong>
                    <span>
                      ResNova 2027 - 3<sup>rd</sup> World Conference on
                      Multidisciplinary Research & Practices (WCMRP - 2027)
                    </span>
                  </span>
                </li>
              </ul>
            </aside>

            <div className="apply_form">
              <div className="apply_form__heading">
                <h3>Tell us about yourself</h3>
                <p>Enter your details below to get ready for the webinar.</p>
              </div>

              <form
                className="webinar-registration-form"
                onSubmit={handleReservationSubmit}
              >
                <div className="webinar-registration-form__fields">
                  <div className="webinar-registration-form__field">
                    <label htmlFor="webinar-name">
                      Full name <span>*</span>
                    </label>
                    <input
                      id="webinar-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                  <div className="webinar-registration-form__field">
                    <label htmlFor="webinar-email">
                      Email address <span>*</span>
                    </label>
                    <input
                      id="webinar-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      required
                    />
                  </div>
                  <div className="webinar-registration-form__field">
                    <label htmlFor="webinar-country">
                      Country <span>*</span>
                    </label>
                    <input
                      id="webinar-country"
                      name="country"
                      type="text"
                      autoComplete="country-name"
                      placeholder="Enter your country"
                      required
                    />
                  </div>
                  <div className="webinar-registration-form__field">
                    <label htmlFor="webinar-phone">
                      Whatsapp number with country code <span>*</span>
                    </label>
                    <PhoneInput
                      id="webinar-phone"
                      name="phone"
                      international
                      defaultCountry="US"
                      value={phone}
                      onChange={handlePhoneChange}
                      placeholder="Enter phone number"
                      required
                    />
                  </div>
                  <div className="webinar-registration-form__field">
                    <label htmlFor="webinar-designation">
                      Designation <span>*</span>
                    </label>
                    <input
                      id="webinar-designation"
                      name="designation"
                      type="text"
                      autoComplete="organization-title"
                      placeholder="e.g. Research Scholar"
                      required
                    />
                  </div>
                  <div className="webinar-registration-form__field">
                    <label htmlFor="webinar-department">
                      Department <span>*</span>
                    </label>
                    <input
                      id="webinar-department"
                      name="department"
                      type="text"
                      placeholder="Enter your department"
                      required
                    />
                  </div>
                  <div className="webinar-registration-form__field webinar-registration-form__field--full">
                    <label htmlFor="webinar-university">
                      University / Institution <span>*</span>
                    </label>
                    <input
                      id="webinar-university"
                      name="university"
                      type="text"
                      autoComplete="organization"
                      placeholder="Enter your university or institution"
                      required
                    />
                  </div>
                </div>

                <button
                  className="webinar-registration-form__submit"
                  type="submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Submitting..." : "Register for FREE Webinar"}{" "}
                  {!isSubmitting && <ArrowRight size={18} aria-hidden="true" />}
                </button>
                <p
                  className="webinar-registration-form__note"
                  role="status"
                  aria-live="polite"
                >
                  A confirmation email will be sent to your registered email
                  address from wcmrp.cerada@gmail.com
                </p>
              </form>
            </div>
          </div>
        </section>

        <section className="worth">
          <div className="worth__heading">
            <h2>What Makes It Worth Attending?</h2>
          </div>
          <div className="worth__grid">
            <article className="worth__card">
              <span className="worth__icon" aria-hidden="true">
                <Lightbulb size={22} />
              </span>
              <p>
                Learn practical steps you can apply to your current research.
              </p>
            </article>
            <article className="worth__card">
              <span className="worth__icon" aria-hidden="true">
                <MessagesSquare size={22} />
              </span>
              <p>Ask your research and publication questions live.</p>
            </article>
            <article className="worth__card">
              <span className="worth__icon" aria-hidden="true">
                <Globe2 size={22} />
              </span>
              <p>
                Connect with participants from different countries and
                disciplines.
              </p>
            </article>
            <article className="worth__card">
              <span className="worth__icon" aria-hidden="true">
                <Award size={22} />
              </span>
              <p>Turn your research idea into a WCMRP 2027 conference paper.</p>
            </article>
          </div>
        </section>
      </div>
    </>
  );
};

export default Webinar;
