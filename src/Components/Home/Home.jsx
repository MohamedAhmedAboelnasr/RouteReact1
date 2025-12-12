export  function Home() {
  return (
    <div className="home d-flex justify-content-center align-items-center vh-100 text-white">
      <div className="home-container text-center p-5 rounded">

        <img 
          src="/img/Face.jpeg" className="rounded-circle mb-4" width="150" height="150"
        />

        <h1 className="display-4 mb-4">Start Framework</h1>
             <div className="d-flex justify-content-center align-items-center my-3">
          <div className="line"></div>
          -------------------<i className="fa-solid fa-star mx-3"></i>-------------------
          <div className="line"></div>
        </div>

        <p className="lead mb-4">
          Graphic Artist - Web Designer - Illustrator
        </p>

      </div>
    </div>
  );
}
