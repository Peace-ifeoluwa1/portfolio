function About() {
return (
<section className="about" id="about">
<div className="about-image">
<img src="/profile.jpg" alt="Portrait of Peace" />
</div>

<div className="about-content">
<p className="about-label">ABOUT ME</p>

<h2>Hi, I'm Peace!</h2>

<p>
I'm a passionate frontend developer who enjoys creating
beautiful, responsive and user-friendly websites.
I love learning new technologies and turning ideas
into real digital experiences.
</p>

<p>
I'm currently improving my skills in React and modern
web development while building projects that help me
grow as a developer.
</p>

<a href="/Peace-CV.pdf" download className="cv-button">
Download My CV
</a>
</div>
</section>
);
}

export default About;


