import React from "react";

export default function Contact() {
  return (
    <section className="p-10">
      <h3 className="text-3xl font-bold mb-4">Contact Us</h3>
      <form className="max-w-md mx-auto flex flex-col gap-4">
        <input className="p-2 border rounded" type="text" placeholder="Your Name" />
        <input className="p-2 border rounded" type="email" placeholder="Your Email" />
        <textarea className="p-2 border rounded" placeholder="Your Message"></textarea>
        <button className="bg-green-900 text-white p-2 rounded">Send Message</button>
      </form>
    </section>
  );
}
