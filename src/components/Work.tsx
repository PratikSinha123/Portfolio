import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const Work = () => {
  useGSAP(() => {
  let translateX: number = 0;

  function setTranslateX() {
    const box = document.getElementsByClassName("work-box");
    const rectLeft = document
      .querySelector(".work-container")!
      .getBoundingClientRect().left;
    const rect = box[0].getBoundingClientRect();
    const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
    let padding: number =
      parseInt(window.getComputedStyle(box[0]).padding) / 2;
    translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
  }

  setTranslateX();

  let timeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".work-section",
      start: "top top",
      end: `+=${translateX}`, // Use actual scroll width
      scrub: true,
      pin: true,
      id: "work",
    },
  });

  timeline.to(".work-flex", {
    x: -translateX,
    ease: "none",
  });

  // Clean up (optional, good practice)
  return () => {
    timeline.kill();
    ScrollTrigger.getById("work")?.kill();
  };
}, []);
  const projects = [
    {
      title: "ChargeGuard AI",
      category: "PayPal AI Hackathon 2026",
      tools: "TypeScript, PayPal Sandbox API, AI Case Triage & Human Approval",
      image: "/images/chargeguard.png",
      link: "https://chargeguard-03bm.onrender.com",
    },
    {
      title: "TracheaAI",
      category: "Tracheal CT Segmentation",
      tools: "3D nnU-Net, TotalSegmentator, FastAPI, Three.js (0.94 Dice, 92% Stenosis Acc.)",
      image: "/images/trachea.jpg",
      link: "https://trachea-ai.vercel.app",
    },
    {
      title: "Vallo Mobility",
      category: "Driver Backend & Offline Maps",
      tools: "Spring Boot, JWT, WebSockets, Redis, Razorpay, FCM, OpenStreetMap/FMTC",
      image: "/images/vallo.png",
      link: "https://vallo.in",
    },
    {
      title: "Crystal Hostels",
      category: "Client Web Project",
      tools: "React, React Router, Tailwind CSS, Listings, Galleries & Enquiry Flow",
      image: "/images/crystal-hostels.jpg",
      link: "https://crystalhostles.in",
    },
    {
      title: "Good Vibes Residency",
      category: "Client Web Project",
      tools: "React, Tailwind CSS, Framer Motion, Local Search Visibility",
      image: "/images/goodvibes.jpg",
    },
    {
      title: "Waffleda",
      category: "Client Café Website",
      tools: "HTML5, CSS3, JavaScript",
      image: "/images/waffleda.jpg",
      link: "https://waffleda.in",
    },
    {
      title: "On-Device LLM Benchmarking",
      category: "Offline AI Evaluation",
      tools: "LM Studio, Apple M2 (8 GB RAM), Quality & Latency Evaluation",
      image: "/images/llm-benchmark.jpg",
    },
  ];

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={index}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.tools}</p>
              </div>
              <WorkImage image={project.image} alt={project.title} link={project.link} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
