import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const contactDetails = [
  {
    label: "Email",
    value: "himanshukumar14092003@gmail.com",
    href: "mailto:himanshukumar14092003@gmail.com",
  },
  {
    label: "Phone",
    value: "7563049735",
    href: "tel:7563049735",
  },
  {
    label: "Location",
    value: "Chandigarh, India",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/himanshu-kumar-490825245",
    href: "https://www.linkedin.com/in/himanshu-kumar-490825245/",
  },
  {
    label: "GitHub",
    value: "github.com/hr-k001",
    href: "https://github.com/hr-k001",
  },
];

export default function Contact() {
  const [visitorCount, setVisitorCount] = useState(0);
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const storedCount = Number(localStorage.getItem("portfolio-visits") || "0") + 1;
    localStorage.setItem("portfolio-visits", String(storedCount));
    setVisitorCount(storedCount);
  }, []);

  const handleSendMessage = () => {
    const subject = encodeURIComponent(
      `Portfolio message from ${senderName.trim() || "Website Visitor"}`
    );
    const body = encodeURIComponent(
      [
        `Name: ${senderName.trim() || "Not provided"}`,
        `Email: ${senderEmail.trim() || "Not provided"}`,
        "",
        "Message:",
        message.trim() || "No message written.",
      ].join("\n")
    );

    window.location.href = `mailto:himanshukumar14092003@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section className="section" id="contact">
      <div className="container contact contact--stacked">
        <motion.div
          className="contact__intro"
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
        >
          <p className="section__label">Contact</p>
          <h2>Let&apos;s build something ambitious together.</h2>
          <p>
            This section is intentionally simple for now. Visitors can write a
            message in the box below, and your key contact details stay visible
            in a clean, easy-to-scan layout.
          </p>
        </motion.div>

        <motion.div
          className="contact__form"
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
        >
          <div className="contact__form-grid">
            <label>
              Your name
              <input
                type="text"
                value={senderName}
                onChange={(event) => setSenderName(event.target.value)}
                placeholder="Enter your name"
              />
            </label>

            <label>
              Your email
              <input
                type="email"
                value={senderEmail}
                onChange={(event) => setSenderEmail(event.target.value)}
                placeholder="Enter your email"
              />
            </label>
          </div>

          <label>
            Send a message
            <textarea
              rows="7"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Write your message here. This can be connected to EmailJS or a backend API later."
            />
          </label>

          <button className="button button--primary" type="button" onClick={handleSendMessage}>
            Send Message
          </button>
        </motion.div>

        <motion.div
          className="contact__details"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="contact__details-header">
            <h3>Contact Details</h3>
            <span>Visitors: {visitorCount}</span>
          </div>

          <div className="contact__meta contact__meta--grid">
            {contactDetails.map((item) => (
              <div key={item.label}>
                <span>{item.label}</span>
                {item.href ? (
                  <a href={item.href} target="_blank" rel="noreferrer">
                    {item.value}
                  </a>
                ) : (
                  <p>{item.value}</p>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
