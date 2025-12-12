export function Footer() {
  return (
    <>
      <div className="bg-dark text-white py-5">
        <div className="container">
          <div className="row text-center">

            <div className="col-md-4 mb-4">
              <h4 className="text-uppercase mb-4">Location</h4>
              <p>2215 John Daniel Drive</p>
              <p>Clark, MO 65243</p>
            </div>

            <div className="col-md-4 mb-4">
              <h4 className="text-uppercase mb-4">Around the Web</h4>
              <div className="d-flex justify-content-center gap-3">
               <i className="fab fa-facebook-f"></i>
                <i className="fab fa-twitter"></i>
                <i className="fab fa-linkedin-in"></i>
                <i className="fas fa-globe"></i>
              </div>
            </div>

            <div className="col-md-4 mb-4">
              <h4 className="text-uppercase mb-4">About Freelancer</h4>
              <p>Freelance is a free-to-use, licensed Bootstrap theme created by Route.</p>
            </div>

          </div>
        </div>
      </div>

      <div className="bg-secondary text-center text-white py-3 w-100">
        <small>Copyright © Your Website 2021</small>
      </div>
    </>
  );
}
