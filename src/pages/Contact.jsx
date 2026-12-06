import { useState } from "react";
import { profile } from "../data.js";
import { GithubIcon, LinkedinIcon, MailIcon, InstagramIcon, PinIcon } from "../components/Icons.jsx";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    // Connect this to EmailJS or Formspree when you're ready
    setSent(true);
    setForm({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section className="contact">
      <h2 className="page-title">Contact <span className="accent-text">Me</span></h2>
      <p className="muted center">Have a project in mind or want to collaborate? Send me a message.</p>

      <div className="contact-split">
        <aside className="glass info-card">
          <h3>Contact Information</h3>

          <div className="info-item">
            <span className="info-icon"><MailIcon /></span>
            <div>
              <span className="label">Email</span>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </div>
          </div>

          <div className="info-item">
            <span className="info-icon"><PinIcon /></span>
            <div>
              <span className="label">Location</span>
              <span>{profile.location}</span>
            </div>
          </div>

          <h4 className="connect">Connect</h4>
          <div className="socials left">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GithubIcon /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedinIcon /></a>
            <a href={`mailto:${profile.email}`} aria-label="Email"><MailIcon /></a>
            <a href={profile.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><InstagramIcon /></a>
          </div>
        </aside>

        <form className="glass form-card" onSubmit={onSubmit}>
          <h3>Send a Message</h3>

          <div className="form-row">
            <label>
              <span>Your Name <em>*</em></span>
              <input name="name" placeholder="Enter your name" value={form.name} onChange={onChange} required />
            </label>
            <label>
              <span>Email Address <em>*</em></span>
              <input name="email" type="email" placeholder="you@example.com" value={form.email} onChange={onChange} required />
            </label>
          </div>

          <label>
            <span>Subject <em>*</em></span>
            <input name="subject" placeholder="How can I help you?" value={form.subject} onChange={onChange} required />
          </label>

          <label>
            <span>Message <em>*</em></span>
            <textarea name="message" rows="6" placeholder="Write your message..." value={form.message} onChange={onChange} required />
          </label>

          <button className="btn primary send-btn" type="submit">{sent ? "Message noted, thanks!" : "Send Message"}</button>
        </form>
      </div>
    </section>
  );
}
