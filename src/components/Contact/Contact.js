"use client";

import { useState, useRef } from "react";
import { useSelector } from "react-redux";
import emailjs from "@emailjs/browser";
import { motion } from "motion/react";
import getTransitions from "@/utils/transitions";
import { CONTACT_EMAIL, EMAILJS } from "@/utils/constants/siteConstants";
import Routing from "../Routing/Routing";
import Footer from "../Footer/Footer";
import Notification from "../Notification/Notification";
import "./Contact.css";

// Field length limits (keeps abusive payloads out of the mail template)
const MAX_LENGTH = {
  userName: 100,
  email: 254,
  message: 5000,
};

function Contact() {
  // Access App Theme
  const theme = useSelector((state) => state.themeSlice.theme);

  // Handles the in-flight request (prevents double submits)
  const [isSending, setIsSending] = useState(false);

  // Handles Contact Form
  const form = useRef(null);

  // Handles Notification
  const notification = useRef(null);

  // Form Submit Handler
  const onFormSubmit = async (e) => {
    e.preventDefault();

    if (isSending) return;

    setIsSending(true);

    try {
      // contact Service
      // (Email format is validated by the browser via the input's type="email".
      // Third-party validation APIs need a secret key, so they must not be
      // called from client-side code.)
      await emailjs.sendForm(EMAILJS.serviceId, EMAILJS.templateId, form.current, {
        publicKey: EMAILJS.publicKey,
      });

      // On Successfully contacting
      notification.current?.("Thanks for contacting me! I'll respond within 24 hours.");

      // Resets Contact Details
      form.current?.reset();
    } catch {
      // Faced Issue while contacting
      notification.current?.("Service currently unavailable. Please try again later. Thank you.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="contact-div">
      {/* Renders Contact Heading */}
      <motion.h1 className="contact-h1 mt-2 mb-4" {...getTransitions(1)}>
        Contact.
      </motion.h1>

      {/* Renders Contact mail */}
      <motion.p className={`contact-p ${theme ? "" : "dark"} mb-4`} {...getTransitions(1.3)}>
        Get in touch or shoot me an email directly on &nbsp;
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        &nbsp;.
      </motion.p>

      {/* Renders Contact Form */}
      <form ref={form} className="contact-form" onSubmit={onFormSubmit} aria-label="Contact form">
        {/* Renders UserName Input */}
        <label htmlFor="fullname" className="visually-hidden">
          Name
        </label>
        <motion.input
          type="text"
          id="fullname"
          name="userName"
          placeholder="Name"
          autoComplete="name"
          maxLength={MAX_LENGTH.userName}
          className={`contact-input ${theme ? "" : "dark"} mb-4`}
          required
          {...getTransitions(1.6)}
        />

        {/* Renders Email Input */}
        <label htmlFor="email" className="visually-hidden">
          Email
        </label>
        <motion.input
          type="email"
          id="email"
          name="email"
          placeholder="Email"
          autoComplete="email"
          maxLength={MAX_LENGTH.email}
          className={`contact-input ${theme ? "" : "dark"} mb-4`}
          required
          {...getTransitions(1.9)}
        />

        {/* Render Contact Message Input */}
        <label htmlFor="message" className="visually-hidden">
          Message
        </label>
        <motion.textarea
          id="message"
          name="message"
          placeholder="Message"
          maxLength={MAX_LENGTH.message}
          className={`contact-textarea ${theme ? "" : "dark"} mb-4`}
          required
          {...getTransitions(2.2)}
        ></motion.textarea>

        {/* Renders Contact */}
        <motion.button
          type="submit"
          className={`contact-button ${theme ? "" : "dark"} mb-4`}
          disabled={isSending}
          aria-busy={isSending}
          {...getTransitions(2.2)}
        >
          {isSending ? "Sending..." : "Send Message"}
        </motion.button>
      </form>

      {/* Renders Routing Component */}
      <Routing />

      {/* Renders Footer Component */}
      <Footer cond={true} />

      {/* Maintains Spacing at the end of the screen */}
      <div className="contact-space-div"></div>

      {/* Renders Notification Component */}
      <Notification
        onReady={(add) => {
          notification.current = add;
        }}
      />
    </div>
  );
}

export default Contact;
