function Home() {

  return (

    <section className="home-section">

      {/* red diagonal background */}
      <div className="red-bg"></div>

      <div className="container-fluid">

        <div className="row">

          <div className="col-lg-5 d-flex justify-content-end">

            <div className="p-lg-5 text-center">

              <img
                src="/images/profile1.jpg"
                alt=""
                width="70%"
                className="rounded-5 d-none d-lg-block"
              />

            </div>

          </div>

          <div className="col-lg-5 d-flex justify-content-center align-items-center">

            <div className="content">

              <h1 className="name">
                - I'm Prince Sojitra.
              </h1>

              <h2 className="title">
                web developer
              </h2>

              <p className="text-light">

                I'm a web developer focused on building
                clean & user friendly websites.

              </p>

              <button className="btn-about">

                More About Me
                <i className="fa-solid fa-arrow-right"></i>

              </button>

            </div>

          </div>

        </div>

      </div>

    </section>

  );

}

export default Home;