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
                <h4>Full-Stack Development Intern</h4>
                <h5>Aispire Pvt. Ltd.</h5>
              </div>
              <h3>AUG 2026–PRESENT</h3>
            </div>
            <p>
              Built frontend interfaces for Vyrix Beta 2, an AI-guided workspace for student design projects, and a FastAPI LLM milestone generator. Contributed UI/UX prototypes, debugging, and documentation to a product used by 250+ students from UPES, NID, and NIFT across 420+ projects.
            </p>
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
              <h3>JUN–AUG 2026</h3>
            </div>
            <p>
              Built the driver app backend in Spring Boot with JWT auth, WebSocket GPS tracking, Redis caching, Razorpay payments, and FCM push notifications. Designed offline-first mapping with OpenStreetMap, Martin tile server, and FMTC caching, and extended the Flutter codebase.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Web Developer</h4>
                <h5>SpaceStark</h5>
              </div>
              <h3>FEB–APR 2026</h3>
            </div>
            <p>
              Built responsive production websites for SpaceStark customers.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Freelance Web Developer</h4>
                <h5>Independent</h5>
              </div>
              <h3>15+ CLIENTS</h3>
            </div>
            <p>
              Delivered websites for 15+ clients across student housing, food, and retail (including Crystal Hostels, Good Vibes Residency, and Waffleda), plus client lead automation with Make.com and Google Ads management.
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
              Third-year B.Tech Computer Science &amp; Engineering (AI/ML) student combining full-stack engineering with applied AI research such as TracheaAI (0.94 ± 0.03 Dice score, 92% stenosis-detection accuracy).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
