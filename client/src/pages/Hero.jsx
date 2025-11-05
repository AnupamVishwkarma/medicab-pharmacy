import React from "react";
import Slide2 from "../assets/slider2.avif";
import Slide4 from "../assets/slider4.avif";
import Slide5 from "../assets/slider5.png";

export default function HeroSection() {
  return (
    <div className="container-fluid mb-4 px-5">
      <div id="heroCarousel" className="carousel slide " data-bs-ride="carousel">
        <div className="carousel-indicator">
          <button
            type="button"
            data-bs-target="#heroCarousel"
            data-bs-slide-to="0"
          ></button>
          <button
            type="button"
            data-bs-target="#heroCarousel"
            data-bs-slide-to="1"
            className="active"
          ></button>
          <button
            type="button"
            data-bs-target="#heroCarousel"
            data-bs-slide-to="2"
          ></button>
          <button
            type="button"
            data-bs-target="#heroCarousel"
            data-bs-slide-to="3"
          ></button>
          <button
            type="button"
            data-bs-target="#heroCarousel"
            data-bs-slide-to="4"
          ></button>
        </div>

        <div className="carousel-inner">
          {/* <div className="carousel-item ">
            <img src={Slide1} className="d-block w-100" alt="Slide 1" />
          </div> */}

          <div className="carousel-item active">
            <img src={Slide2} className="d-block w-100" alt="Slide 2" />
          </div>

          {/* <div className="carousel-item">
            <img src={Slide3} className="d-block w-100" alt="Slide 3" />
          </div> */}

          <div className="carousel-item">
            <img src={Slide4} className="d-block w-100" alt="Slide 4" />
          </div>

          <div className="carousel-item">
            <img src={Slide5} className="d-block w-100" alt="Slide 5" />
          </div>
        </div>

        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#heroCarousel"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon"></span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#heroCarousel"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon"></span>
        </button>
      </div>
    </div>
  );
}
