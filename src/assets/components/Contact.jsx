import React from "react";
import { contactText } from "../data/datas";

const Contact = () => {
  return (
    <section id="contact">
      <div className="contact_inner">
        <div className="contact_title">contact</div>
        <div className="contact_lines top">
          <span className="line"></span>
          <span className="line"></span>
          <span className="line"></span>
          <span className="line"></span>
          <span className="line"></span>
          <span className="line"></span>
          <span className="line"></span>
        </div>
        <div className="contact_txt">
          <div className="txt">
            {contactText.map((contact, idx) => (
              <a href={contact.link} key={idx}>
                {contact.title}
              </a>
            ))}
          </div>
        </div>
        <div className="contact_lines bottom">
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

export default Contact;
