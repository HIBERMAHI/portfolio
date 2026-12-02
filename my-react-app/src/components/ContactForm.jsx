import { useState } from "react";

import "./ContactForm.css";

function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    const contactData = {
      name,
      email,
      subject,
      message,
    };

    try {
      const response = await fetch(
        "https://portfolio-backend-6hfo.onrender.com/api/contact",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(contactData),
        },
      );
      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      const data = await response.json();

      console.log(data);

      alert("Message sent successfully!");

      // clear the form after sending
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch (error) {
      console.log("Error sending message:", error);
      alert("Failed to send message");
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <h2 className="heading">Send Message</h2>
      <input
        type="text"
        placeholder="Your Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="email"
        placeholder="Your Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="text"
        placeholder="Subject"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
      />

      <textarea
        placeholder="Your Message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      ></textarea>

      <button type="submit">Send Message</button>
    </form>
  );
}

export default ContactForm;
