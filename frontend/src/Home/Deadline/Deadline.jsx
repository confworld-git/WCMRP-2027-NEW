import "./Deadline.css";
import deadlines from "./Deadline.json";

const Deadline = () => {
  return (
    <div
      className="deadlines"
      data-aos="fade-up"
      data-aos-anchor-placement="top-bottom"
    >
      <span className="mini_head">Important Dates</span>
      <h1 className="main_head">Submission Deadlines</h1>

      <section
        className="deadlines_calender"
        data-aos="fade-up"
        data-aos-anchor-placement="top-bottom"
      >
        {deadlines.map((deadline, index) => (
          <div key={index}>
            <p>{deadline.title}</p>
            <div>
              <h1>
                {deadline.day} <sub>{deadline.suffix}</sub>
              </h1>
              <span>{deadline.month}</span>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default Deadline;
