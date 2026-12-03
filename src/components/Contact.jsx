import { useState } from 'react';

function Contact() {
const [name, setName] = useState('');
const [email, setEmail] = useState('');
const [message, setMessage] = useState('');

function handleSubmit(event) {
event.preventDefault();

alert(`Thank you, ${name}! Your form has been submitted.`);

setName('');
setEmail('');
setMessage('');
}

return (
<section className="contact" id="contact">
<p className="contact-subtitle">GET IN TOUCH</p>

<h2>Contact Me</h2>

<p className="contact-description">
Have a project in mind or want to work together?
Feel free to reach out to me.
</p>

<form className="contact-form" onSubmit={handleSubmit}>
<div className="form-group">
<label htmlFor="name">Your Name</label>
<input
type="text"
id="name"
placeholder="Enter your name"
value={name}
onChange={(event) => setName(event.target.value)}
required
/>
</div>

<div className="form-group">
<label htmlFor="email">Your Email</label>
<input
type="email"
id="email"
placeholder="Enter your email"
value={email}
onChange={(event) => setEmail(event.target.value)}
required
/>
</div>

<div className="form-group">
<label htmlFor="message">Your Message</label>
<textarea
id="message"
rows="5"
placeholder="Write your message..."
value={message}
onChange={(event) => setMessage(event.target.value)}
required
></textarea>
</div>

<button type="submit">Send Message</button>
</form>
</section>
);
}

export default Contact;
