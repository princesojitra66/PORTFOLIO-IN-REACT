function Contact() {

  return (

    <main style={{background:"#111", minHeight:"100vh"}}>

      <div className="container py-5">

        <div className="row">

 <h2 class="text-light d-inline-block col-md-12">
      my  
      <span class="color-r">contact</span>
    </h2>

          {/* LEFT SIDE */}

          <div className="col-md-4 text-start text-white">

            <h2 className="mb-3">Don't be shy !</h2>

            <p>
              Feel free to get in touch with me. I am always open to
              discussing new projects, creative ideas or opportunities.
            </p>

            <div className="d-flex py-3">
              <i className="fa-solid fa-envelope-open text-danger fs-3 me-3"></i>

              <div>
                <div className="text-secondary">Mail me</div>
                <div>your@email.com</div>
              </div>
            </div>


            <div className="d-flex py-3">
              <i className="fa-solid fa-square-phone text-danger fs-3 me-3"></i>

              <div>
                <div className="text-secondary">Call me</div>
                <div>+91 0000000000</div>
              </div>
            </div>


            <div className="mt-3">

              <a className="me-3 text-white fs-4" href="#">
                <i className="fa-brands fa-facebook"></i>
              </a>

              <a className="me-3 text-white fs-4" href="#">
                <i className="fa-brands fa-twitter"></i>
              </a>

              <a className="me-3 text-white fs-4" href="#">
                <i className="fa-brands fa-linkedin"></i>
              </a>

              <a className="me-3 text-white fs-4" href="#">
                <i className="fa-brands fa-github"></i>
              </a>

            </div>

          </div>


          {/* RIGHT SIDE FORM */}

          <div className="col-md-8">

            <div className="row">

              <div className="col-md-4 mb-3">
                <input
                  className="form-control bg-secondary text-white rounded-pill"
                  placeholder="Your Name" 
                />
              </div>

              <div className="col-md-4 mb-3">
                <input
                  className="form-control bg-secondary text-white rounded-pill"
                  placeholder="Your Email"
                />
              </div>

              <div className="col-md-4 mb-3">
                <input
                  className="form-control bg-secondary text-white rounded-pill"
                  placeholder="Subject"
                />
              </div>

            </div>


            <textarea
              className="form-control bg-secondary text-white rounded-4 mb-3"
              rows="6"
              placeholder="Message"
            ></textarea>


            <button className="btn text-white border px-4 rounded-pill">

              Send Message

              <span
                className="ms-2 px-2 py-1 rounded-circle"
                style={{background:"rgb(247,43,28)"}}
              >
                <i className="fa-solid fa-paper-plane"></i>
              </span>

            </button>

          </div>

        </div>

      </div>

    </main>

  )

}

export default Contact