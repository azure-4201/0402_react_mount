import React, { useEffect, useRef } from "react";
import { portText } from "../data/datas";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const Port = () => {
  const horizontalRef = useRef(null);
  const sectionRef = useRef([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const horizontal = horizontalRef.current;
    const horSection = sectionRef.current;

    let scrollTween = gsap.to(horSection, {
      xPercent: -120 * (horSection.length - 1),
      ease: "none",

      scrollTrigger: {
        trigger: horizontal,
        start: "top 56px",
        end: () => "+=" + horizontal.offsetWidth - window.innerWidth,

        pin: true,
        scrub: 1,
        markers: false,

        invalidateOnRefresh: true,
        anticipatePin: 1,
      },
    });

    return () => {
      scrollTween.kill();
    };
  }, []);

  return (
    <section id="port" ref={horizontalRef}>
      <div className="port_inner">
        <div className="port_title">Mountain Ranges</div>
        <div className="port_wrap">
          {portText.map((port, idx) => (
            <article className={`port_item p${idx + 1}`} key={idx} ref={(el) => (sectionRef.current[idx] = el)}>
              <span className="num">{port.num}.</span>
              <a className="img" href={port.code} target="_blank">
                <img src={port.img} alt={port.name} />
              </a>
              <h3 className="title">{port.title}</h3>
              <p className="desc">{port.desc}</p>
              <a href={port.view} target="_blank" className="more">
                {port.mdesc}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Port;
