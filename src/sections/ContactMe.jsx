import { useState } from "react";
import { useForm } from "react-hook-form";
import emailjs from "@emailjs/browser";
import { FiArrowUpRight, FiMail, FiGithub, FiLinkedin, FiInstagram } from "react-icons/fi";
import { useScrollNavigation } from "../animated/scrollNavigation";

export default function ContactMe() {
  const { register, handleSubmit, formState:{errors,isSubmitting}, reset } = useForm();
  const [status,setStatus] = useState("");
  const scroll = useScrollNavigation();
  async function onSubmit(data) {
    setStatus("");
    try {
      await emailjs.send("service_v8s2nff", "template_jajwb08", {from_name:data.Name,from_email:data.Email,message:data.Message}, "nprc5zF0wXjnHBw57");
      reset(); setStatus("success");
    } catch {
      setStatus("error");
    }
  }
  return (
    <div className="pv-light contact-section">
      <div className="pv-container contact-layout">
        <div className="contact-intro">
          <p className="pv-eyebrow"><span /> Get in touch</p>
          <h2 id="contact-title" className="pv-display">Let’s create<br /> something <span>good.</span></h2>
          <p className="pv-lead">Have a project, an opportunity or just a good idea? I’d love to hear from you.</p>
          <a href="mailto:ansh49022@gmail.com" className="pv-text-link"><FiMail aria-hidden="true" /> ansh49022@gmail.com <FiArrowUpRight aria-hidden="true"/></a>
          <a href="tel:+919897802608" className="contact-phone">+91 98978 02608</a>
          <p className="contact-location">Uttar Pradesh, India</p>
          <div className="contact-socials">
            <a aria-label="GitHub" href="https://github.com/ANSHverma10" target="_blank" rel="noopener noreferrer"><FiGithub /></a>
            <a aria-label="LinkedIn" href="https://www.linkedin.com/in/ansh-verma-7a0257258/" target="_blank" rel="noopener noreferrer"><FiLinkedin /></a>
            <a aria-label="Instagram" href="https://www.instagram.com/_ansh__verma_/" target="_blank" rel="noopener noreferrer"><FiInstagram /></a>
          </div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="contact-field"><label htmlFor="contact-name">Your name</label><input id="contact-name" autoComplete="name" placeholder="Name" aria-invalid={!!errors.Name} aria-describedby={errors.Name?"name-error":undefined} {...register("Name",{required:"Please enter your name",minLength:{value:2,message:"Enter at least 2 characters"}})} />{errors.Name&&<p id="name-error" className="contact-error">{errors.Name.message}</p>}</div>
          <div className="contact-field"><label htmlFor="contact-email">Email address</label><input id="contact-email" type="email" autoComplete="email" placeholder="you@example.com" aria-invalid={!!errors.Email} aria-describedby={errors.Email?"email-error":undefined} {...register("Email",{required:"Please enter your email",pattern:{value:/^[^\s@]+@[^\s@]+\.[^\s@]+$/,message:"Enter a valid email address"}})} />{errors.Email&&<p id="email-error" className="contact-error">{errors.Email.message}</p>}</div>
          <div className="contact-field"><label htmlFor="contact-message">What’s on your mind?</label><textarea id="contact-message" rows="5" placeholder="Tell me a little about your idea..." aria-invalid={!!errors.Message} aria-describedby={errors.Message?"message-error":undefined} {...register("Message",{required:"Please enter a message",minLength:{value:10,message:"Enter at least 10 characters"}})} />{errors.Message&&<p id="message-error" className="contact-error">{errors.Message.message}</p>}</div>
          <button className="contact-send" type="submit" disabled={isSubmitting}>{isSubmitting?"Sending…":"Send message"}<FiArrowUpRight aria-hidden="true" /></button>
          <p className={status==="error"?"contact-error":"contact-status"} role="status">{status==="success"?"Thanks! Your message has been sent.":status==="error"?"Couldn’t send your message. Please try again or email me directly.":""}</p>
        </form>
      </div>
      <footer className="pv-container contact-footer"><span>© {new Date().getFullYear()} Ansh Verma</span><span>Designed &amp; developed by me.</span><button className="pv-text-link" onClick={()=>scroll("home")}>Back to top <FiArrowUpRight /></button></footer>
    </div>
  );
}
