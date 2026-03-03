import React, { useState, useRef } from 'react'
import { RiMap2Line, RiUser3Line, RiMailLine, RiBook2Line, RiSendPlaneLine  } from "react-icons/ri";
import emailjs from '@emailjs/browser';
import './contact.css'

const Contact = () => {

const form = useRef();

const [formData, setFormData] = useState(
  {
    name: '',
    email: '',
    subject: '',
    message: '',
  }
);

const [feedbackMessage, setFeedbackMessage] = useState('');
const [messageColor, setMessageColor] = useState('');

const handleChange = (e) => {
  setFormData({
    ...formData, [e.target.name]: e.target.value 
  })
};

const sendEmail = (e) => {
  e.preventDefault();

  if(!formData.name || !formData.email || !formData.subject || !formData.message){
    setMessageColor('color-red');
    setFeedbackMessage('Write all the input fields');

    setTimeout(() => setFeedbackMessage(''), 3000)
    return;
  }

  emailjs
    .sendForm('service_dra2a9c', 'template_8rkyd9k', form.current, {
      publicKey: 'JAJ5GUJadBTMwWx13',
    })
    .then(
      (result) => {
        console.log('Email successfully sent!', result);
        alert('Message sent successfully!');
        setFormData({ name: '', email: '', subject: '', message: '' });
      },
      (error) => {
        console.log('Failed to send email:', error);
        alert('Failed to send message. Please try again.');
      }
    );
};

  return (
    <section className="contact">
      <h2 className="section-title">
        Contact  <span>Me</span>
      </h2>
      <div className="contact-container grid">
        <div className="contact-content grid">
          <div className="contact-card">
            <span className="contact-icon">
              <RiMap2Line />
            </span>
            <div>
              <h3 className="contact-title">Address</h3>
              <p className="contact-data">Mumbai, Maharashtra</p>
            </div>
          </div>

          <div className="contact-card">
            <span className="contact-icon">
              <RiUser3Line />
            </span>
            <div>
              <h3 className="contact-title">Internships/Full Time</h3>
              <p className="contact-data">Open to Internship & Full Time Opportunities</p>
            </div>
          </div>

           <div className="contact-card">
            <span className="contact-icon">
              <RiMailLine />
            </span>
            <div>
              <h3 className="contact-title">Email</h3>
              <p className="contact-data">taiyyabakhan817@gmail.com</p>
            </div>
          </div>

           <div className="contact-card">
            <span className="contact-icon">
              <RiBook2Line />
            </span>
            <div>
              <h3 className="contact-title">Phone</h3>
              <p className="contact-data">7558319276</p>
            </div>
          </div>
        </div>

        <form action="" className="contact-form grid" onSubmit={sendEmail} ref={form}> 
          <div className="contact-form-div">
            <label htmlFor="" className="contact-form-label">
              Your Full Name <b>*</b>
            </label>

            <input type="text" name='name' onChange={handleChange} value={formData.name} className="contact-form-input" />
          </div>

          <div className="contact-form-div">
            <label htmlFor="" className="contact-form-label">
              Your Email Address <b>*</b>
            </label>

            <input type="email" name='email'  onChange={handleChange} value={formData.email} className="contact-form-input" />

          <div className="contact-form-div">
            <label htmlFor="" className="contact-form-label">
              Your Subject <b>*</b>
            </label>

            <input type="text" name='subject'  onChange={handleChange} value={formData.subject} className="contact-form-input" />
          </div>

          <div className="contact-form-div">
            <label htmlFor="" className="contact-form-label">
              Your Message <b>*</b>
            </label>

            <textarea name="message" onChange={handleChange} value={formData.message} className='contact-form-input contact-form-area'></textarea>
          </div>

          <div className="contact-button">
            <button className='button'>
              Send message

              <span className="button-icon">
                <RiSendPlaneLine />
              </span>
            </button>
          </div>
          </div>

          {feedbackMessage && (
            <p className={`contact-message ${messageColor}`}> {feedbackMessage} </p>
          )}
        </form>
      </div>
    </section>
  )
}

export default Contact
