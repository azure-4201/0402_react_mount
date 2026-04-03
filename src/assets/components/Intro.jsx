import React from "react";
import { introText } from "../data/datas";

const Intro = () => {
  return (
    <section id="intro">
      <div className="intro_inner">
        <div className="intro_title">{introText.title}</div>
        <div className="intro_lines">
          <span className="line"></span>
          <span className="line"></span>
          <span className="line"></span>
          <span className="line"></span>
          <span className="line"></span>
          <span className="line"></span>
          <span className="line"></span>
        </div>
        <div className="intro_txt">
          <div className="txt">
            {introText.desc.map((item, key) => (
              <div key={key}>{item}</div>
            ))}
          </div>
          <div className="txtimg">
            <img src={introText.img} alt="intro_img" />
          </div>
        </div>
        <div className="intro_lines bottom">
          <span className="line"></span>
          <span className="line"></span>
          <span className="line"></span>
          <span className="line"></span>
          <span className="line"></span>
          <span className="line"></span>
          <span className="line"></span>
        </div>
      </div>
    </section>
  );
};

export default Intro;
