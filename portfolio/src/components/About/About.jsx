function About() {

return(

<main style={{background:"#111",minHeight:"100vh"}}>

<div className="container py-5">

{/* TITLE */}

<div className="text-center mb-5">

<h2 className="text-light">
ABOUT <span style={{color:"rgb(247,43,28)"}}>ME</span>
</h2>

</div>


<div className="row">

{/* LEFT PERSONAL INFO */}

<div className="col-md-6 text-white">

<h3 className="mb-4">Personal Info</h3>

<div className="row">

<div className="col-6 mb-3">
<span className="text-secondary">First Name:</span><br/>
Prince
</div>

<div className="col-6 mb-3">
<span className="text-secondary">Last Name:</span><br/>
Sojitra
</div>

<div className="col-6 mb-3">
<span className="text-secondary">Age:</span><br/>
19
</div>

<div className="col-6 mb-3">
<span className="text-secondary">Nationality:</span><br/>
Indian
</div>

<div className="col-6 mb-3">
<span className="text-secondary">Address:</span><br/>
Surat
</div>

<div className="col-6 mb-3">
<span className="text-secondary">Email:</span><br/>
princesojitra3914@gmail.com
</div>

<div className="col-6 mb-3">
<span className="text-secondary">Freelance:</span><br/>
Available
</div>

<div className="col-6 mb-3">
<span className="text-secondary">Languages:</span><br/>
English, Gujarati
</div>

</div>

<button className="btn btn-danger rounded-pill px-4 mt-3">
Download CV
</button>

</div>



{/* RIGHT STATS */}

<div className="col-md-6">

<div className="row text-center">

<div className="col-6 mb-4">
<div className="border border-danger p-4 text-white">
<h2 style={{color:"rgb(247,43,28)"}}>1+</h2>
Projects Completed
</div>
</div>

<div className="col-6 mb-4">
<div className="border border-danger p-4 text-white">
<h2 style={{color:"rgb(247,43,28)"}}>10+</h2>
Mini Projects
</div>
</div>

<div className="col-6 mb-4">
<div className="border border-danger p-4 text-white">
<h2 style={{color:"rgb(247,43,28)"}}>1</h2>
Years Learning
</div>
</div>

<div className="col-6 mb-4">
<div className="border border-danger p-4 text-white">
<h2 style={{color:"rgb(247,43,28)"}}>100%</h2>
Passion
</div>
</div>

</div>

</div>

</div>


{/* SKILLS */}

<div className="mt-5">

<h3 className="text-white mb-4 text-center">My Skills</h3>

<div className="row text-center">

<div className="col-md-3 mb-4">
<div className="border border-danger p-3 text-white">
HTML
</div>
</div>

<div className="col-md-3 mb-4">
<div className="border border-danger p-3 text-white">
CSS
</div>
</div>

<div className="col-md-3 mb-4">
<div className="border border-danger p-3 text-white">
JavaScript
</div>
</div>

<div className="col-md-3 mb-4">
<div className="border border-danger p-3 text-white">
React
</div>
</div>

<div className="col-md-3 mb-4">
<div className="border border-danger p-3 text-white">
Bootstrap
</div>
</div>

<div className="col-md-3 mb-4">
<div className="border border-danger p-3 text-white">
Node.js
</div>
</div>

<div className="col-md-3 mb-4">
<div className="border border-danger p-3 text-white">
MongoDB
</div>
</div>

<div className="col-md-3 mb-4">
<div className="border border-danger p-3 text-white">
Git / Github
</div>
</div>

</div>

</div>



{/* EXPERIENCE */}

<div className="mt-5">

<h3 className="text-white text-center mb-4">
Experience & Education
</h3>

<div className="row text-white">

<div className="col-md-6">

<h5>Frontend Developer</h5>
<p className="text-secondary">
Built responsive websites using HTML, CSS, JavaScript and React.
</p>

<h5 className="mt-4">React Developer</h5>
<p className="text-secondary">
Developed modern web applications using React.js and component based architecture.
</p>

</div>


<div className="col-md-6">

<h5>Computer Science Student</h5>
<p className="text-secondary">
Learning full-stack development including React, Node.js and MongoDB.
</p>

<h5 className="mt-4">Self Learning Developer</h5>
<p className="text-secondary">
Built multiple personal projects and portfolios.
</p>

</div>

</div>

</div>


</div>

</main>

)

}

export default About