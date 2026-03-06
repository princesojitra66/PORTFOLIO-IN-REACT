import { useState } from "react"

import Sidebar from "./components/Sidebar/Sidebar"
import Home from "./components/Home/Home"
import About from "./components/About/About"
import Work from "./components/Work/Work"
import Contact from "./components/Contact/Contact"
import Blog from "./components/Blog/Blog"

function App(){

const [page,setPage] = useState("home")

return(

<>
<Sidebar setPage={setPage}/>

{page === "home" && <Home/>}
{page === "about" && <About/>}
{page === "work" && <Work/>}
{page === "contact" && <Contact/>}
{page === "blog" && <Blog/>}

</>

)

}

export default App