import { useState } from "react";

export function Portofolio() {
  const [selectedImg, setSelectedImg] = useState(null);

  // Close function
  const closePopup = () => setSelectedImg(null);

  return (
    <div className="container text-center my-5">
      <h2>PORTFOLIO COMPONENT</h2>
           <div className="d-flex justify-content-center align-items-center my-3">
          <div className="line"></div>
          -------------------<i className="fa-solid fa-star mx-3"></i>-------------------
          <div className="line"></div>
        </div>


      <div className="row mt-4">

        {/* IMAGES */}
        {[
          "/img/poert1.png",
          "/img/port2.png",
          "/img/port3.png",
          "/img/poert1.png",
          "/img/port2.png",
          "/img/port3.png",
        ].map((src, i) => (
          <div className="col-md-4 mb-4" key={i}>
            <div className="card position-relative image-box" onClick={() => setSelectedImg(src)} style={{cursor:"pointer"}}>
              <img src={src} className="card-img-top" />
              <div className="overlay"><span className="plus">+</span></div>
            </div>
          </div>
        ))}

      </div>

      {/* POPUP OVERLAY */}
      {selectedImg && (
        <div className="popup-overlay" onClick={closePopup}>
          <div className="popup-content">
            <img src={selectedImg} className="popup-img" />
          </div>
        </div>
      )}
    </div>
  );
}
