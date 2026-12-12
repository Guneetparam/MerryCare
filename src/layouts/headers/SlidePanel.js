import React from "react";

const SlidePanel = ({ sidebarTrigger, setSidebarTrigger }) => {
  return (
    <div
      className={`slide-panel off-canvas-panel ${
        sidebarTrigger ? "show-panel" : ""
      }`}
    >
      <div className="panel-overlay" onClick={() => setSidebarTrigger()} />
      <div className="panel-inner">
        <div className="canvas-logo">
          <img src="/assets/img/logo.png" alt="Merry Care" width="125" height="125" />
        </div>
        <div className="about-us">
          <h5 className="canvas-widget-title">About Us</h5>
          <p>
          Merry Care Disability Services is a dedicated organisation 
          that focuses on empowering people with disabilities to live 
          independently through quality care and personalised support.
          </p>
        </div>
        <div className="contact-us">
          <h5 className="canvas-widget-title">Contact Us</h5>
          <ul>
            <li>
              <i className="far fa-map-marker-alt" />
              Glen Waverley
            </li>
            <li>
              <i className="far fa-envelope-open" />
              <a href="mailto:sukhan@merrycare.com.au">sukhan@merrycare.com.au</a>
            </li>
            <li>
              <i className="far fa-phone" />
              <a href="tel:+61430383697">0430 383 697</a>
              <br />
              <a href="tel:+61433393697">0433 393 697</a>

            </li>
          </ul>
        </div>
        <a href="#" className="panel-close" onClick={() => setSidebarTrigger()}>
          <i className="fal fa-times" />
        </a>
      </div>
    </div>
  );
};
export default SlidePanel;
