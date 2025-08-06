import React, { useState } from 'react';
function Contact() {
  const [showForm, setShowForm] = useState(false);

  return (
    <section>
      <h3>Contact</h3>
      <button onClick={() => setShowForm(!showForm)}>
        {showForm ? 'Hide' : 'Show'} Contact Form
      </button>
      {showForm && (
        <form>
          <input type="text" placeholder="Your Name" required /><br />
          <input type="email" placeholder="Your Email" required /><br />
          <textarea placeholder="Your Message" required></textarea><br />
          <button type="submit">Send</button>
        </form>
      )}
    </section>
  );
}
export default Contact;