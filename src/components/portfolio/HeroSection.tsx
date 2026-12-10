import { ArrowDownRight } from "lucide-react";

import portraitSrc from "@/assets/aditi-photo.jpeg";

export function HeroSection() {
  return (
    <section className="intro portfolio-container" id="top" aria-labelledby="intro-title">
      <p className="intro-kicker">
        <span className="intro-kicker__dot" aria-hidden="true" />
        Visual communication designer <span className="intro-location">— Pune, India</span>
      </p>

      <figure className="intro-portrait">
        <span className="intro-portrait__accent" aria-hidden="true" />
        <div className="intro-portrait__frame">
          <img
            src={portraitSrc}
            alt="Portrait of Aditi Katore"
            width={900}
            height={1600}
            loading="eager"
          />
        </div>
      </figure>

      <div className="intro-namerow">
        <h1 className="intro-title" id="intro-title">
          Aditi <span>Katore</span>
        </h1>
      </div>

      <div className="intro-details">
        <p className="intro-role">Visual Communication Designer</p>
        <p className="intro-statement">
          “I create thoughtful digital experiences and expressive visual designs that connect ideas
          with people.”
        </p>
      </div>
      <div className="intro-focus" aria-label="Areas of focus">
        <span>UI/UX Design</span>
        <span>Graphic Design</span>
        <span>Visual Storytelling</span>
        <a href="#projects" aria-label="Scroll to selected work">
          <ArrowDownRight aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
