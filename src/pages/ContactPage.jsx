import { useState } from "react";

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <main>
      <div className="blog-card">
        <h1>Contact Me</h1>

        <p>Feel free to leave me a message!</p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            placeholder="Your Email"
            required
          />

          <textarea
            placeholder="Your Message"
            required
          />

          <button type="submit">
            Submit
          </button>
        </form>

        {submitted && (
          <p>Form submitted successfully! (Demo only)</p>
        )}
      </div>
    </main>
  );
}

export default ContactPage;
