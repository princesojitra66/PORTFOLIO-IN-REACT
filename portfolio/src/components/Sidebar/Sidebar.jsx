function Sidebar({ setPage }) {

  return (

    <div className="sidebar">

      <ul>

        <li>
          <a href="#" className="img"
            onClick={(e) => {
              e.preventDefault()
              setPage("home")
            }}>
            <span className="hover">HOME</span>
            <i className="fa-solid fa-house"></i>
          </a>
        </li>


        <li>
          <a href="#" className="img"
            onClick={(e) => {
              e.preventDefault()
              setPage("about")
            }}>
            <span className="hover">ABOUT</span>
            <i className="fa-solid fa-user"></i>
          </a>
        </li>


        <li>
          <a href="#" className="img"
            onClick={(e) => {
              e.preventDefault()
              setPage("work")
            }}>
            <span className="hover">PORTFOLIO</span>
            <i className="fa-solid fa-briefcase"></i>
          </a>
        </li>

        <li>
          <a
            href="#"
            className="img"
            onClick={(e) => {
              e.preventDefault()
              setPage("contact")
            }}
          >
            <span className="hover">CONTACT</span>
            <i className="fa-solid fa-envelope-open"></i>
          </a>
        </li>

        <li>
          <a
            href="#"
            className="img"
            onClick={(e) => {
              e.preventDefault()
              setPage("blog")
            }}
          >
            <span className="hover">BLOG</span>
            <i className="fa-solid fa-comments"></i>
          </a>
        </li>
      </ul>

    </div>

  )

}

export default Sidebar