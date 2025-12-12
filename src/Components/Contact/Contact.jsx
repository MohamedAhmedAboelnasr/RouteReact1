export function Contact() {

  return (
    <section className="py-5">
      <div className="container">

        <h2 className="text-center fw-bold fs-1 text-dark">
          CONATCT SECTION
        </h2>

        <div className="d-flex justify-content-center align-items-center my-3">
          <div className="line"></div>
          -------------------<i className="fa-solid fa-star mx-3"></i>-------------------
          <div className="line"></div>
        </div>

        <div className="mx-auto">

          <input type="text" placeholder="userName" className="form-control py-3 mb-4 border-0 border-bottom rounded-0" />

          <input type="number" placeholder="userAge" className="form-control py-3 mb-4 border-0 border-bottom rounded-0" />

          <input type="email" placeholder="userEmail" className="form-control py-3 mb-4 border-0 border-bottom rounded-0" />

          <input type="password" placeholder="userPassword" className="form-control py-3 mb-4 border-0 border-bottom rounded-0" />

          <button className="btn btn-success mt-2">send Message</button>
        </div>

      </div>
    </section>
  );
}
