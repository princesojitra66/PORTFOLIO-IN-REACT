function Blog() {

  return (

    <main style={{background:"#111", minHeight:"100vh"}}>

      <div className="container py-5">

        <div className="text-center mb-5">

          <h2 className="text-light">
            MY <span style={{color:"rgb(247,43,28)"}}>BLOG</span>
          </h2>

        </div>


        <div className="row row-cols-1 row-cols-md-3 g-4">

          {/* BLOG CARD 1 */}
          <div className="col">
            <div className="card h-100 bg-dark text-white border-danger">

              <img
                src="/images/blog1.jpg"
                className="card-img-top"
                alt="blog"
              />

              <div className="card-body">
                <h5 className="card-title">React Portfolio</h5>

                <p className="card-text">
                  How to build a developer portfolio using React and Bootstrap.
                </p>

              </div>

            </div>
          </div>


          {/* BLOG CARD 2 */}
          <div className="col">
            <div className="card h-100 bg-dark text-white border-danger">

              <img
                src="/images/blog2.jpg"
                className="card-img-top"
                alt="blog"
              />

              <div className="card-body">

                <h5 className="card-title">JavaScript Tips</h5>

                <p className="card-text">
                  Useful JavaScript tricks every frontend developer should know.
                </p>

              </div>

            </div>
          </div>


          {/* BLOG CARD 3 */}
          <div className="col">
            <div className="card h-100 bg-dark text-white border-danger">

              <img
                src="/images/blog3.jpg"
                className="card-img-top"
                alt="blog"
              />

              <div className="card-body">

                <h5 className="card-title">CSS Animation</h5>

                <p className="card-text">
                  Learn how to create modern animations using CSS.
                </p>

              </div>

            </div>
          </div>

        </div>

      </div>

    </main>

  )

}

export default Blog