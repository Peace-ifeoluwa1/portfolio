function Projects() {
return (
<section className="projects" id="projects">
<p className="projects-subtitle">MY WORK</p>

<h2>My Projects</h2>

<div className="projects-container">

<div className="project-card">
<img src="/project1.jpg" alt="Portfolio website" />

<div className="project-content">
<h3>Portfolio Website</h3>

<p>
A responsive portfolio website built to showcase
my skills, experience and projects.
</p>

<div className="project-tags">
<span>React</span>
<span>CSS</span>
<span>JavaScript</span>
</div>

<div className="project-links">
<a href="#">Live Demo</a>
<a href="#">GitHub</a>
</div>
</div>
</div>

<div className="project-card">
<img src="/project2.jpg" alt="Weather application" />

<div className="project-content">
<h3>Weather App</h3>

<p>
A weather application that displays weather
information for different locations.
</p>

<div className="project-tags">
<span>React</span>
<span>API</span>
<span>CSS</span>
</div>

<div className="project-links">
<a href="#">Live Demo</a>
<a href="#">GitHub</a>
</div>
</div>
</div>

</div>
</section>
);
}

export default Projects;

