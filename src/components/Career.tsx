import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My education <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Development Intern</h4>
                <h5>
                  <a href="https://vallo.in" target="_blank" rel="noopener noreferrer">
                    Vallo
                  </a>
                </h5>
              </div>
              <h3>2026–PRESENT</h3>
            </div>
            <p>
              Built a Spring Boot backend for a driver app featuring authentication, live GPS updates over WebSockets, Redis caching, and payments.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full-Stack Development Intern</h4>
                <h5>Aispire Pvt. Ltd.</h5>
              </div>
              <h3>AUG–NOV 2026</h3>
            </div>
            <p>
              Designed and built frontend interfaces for Vyrix Beta 2 and integrated backend APIs for application workflows. Built a FastAPI milestone generator turning student design briefs into actionable tasks, used by 250+ students across 420+ projects.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Freelance Web Developer</h4>
                <h5>15+ Client Projects</h5>
              </div>
              <h3>FREELANCE</h3>
            </div>
            <p>
              Delivered production websites for 15+ clients across student housing, food, and retail—including Crystal Hostels, Good Vibes Residency, and Waffleda.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech, CSE (AI/ML)</h4>
                <h5>UPES, Dehradun</h5>
              </div>
              <h3>EXP. 2028</h3>
            </div>
            <p>
              Pursuing B.Tech in Computer Science &amp; Engineering (AI/ML) while building full-stack products and applied AI research, including a tracheal CT segmentation pipeline achieving a 0.94 Dice score on LIDC-IDRI (n=308).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
