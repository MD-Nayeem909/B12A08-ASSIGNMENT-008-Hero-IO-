import React from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Clock, Globe, X, Bird } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
const ContactUs = () => {
  return (
    <div className=" p-6 md:p-12 min-h-[calc(100vh-288px)]">
      <div className="container mx-auto">
        <motion.aside
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl shadow-md p-8 md:p-10"
          aria-labelledby="contact-title"
        >
          <header className="flex items-center gap-4 mb-4">
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-gray-800 text-white font-semibold text-lg">
              C
            </div>
            <div>
              <h2 id="contact-title" className="text-2xl font-semibold">
                Contact Us
              </h2>
              <p className="text-sm text-gray-500">
                We'd love to hear from you — questions, feedback or
                partnerships.
              </p>
            </div>
          </header>

          <div className="space-y-4 text-gray-700">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-gray-500" />
              <div>
                <div className="text-sm font-medium">Headquarters</div>
                <div className="text-xs text-gray-500">
                  Bandarban, Chittagong, Bangladesh.
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-gray-500" />
              <div>
                <div className="text-sm font-medium">Email</div>
                <a
                  href="mailto:support@hero.io"
                  className="text-xs text-indigo-600 hover:underline"
                >
                  support@hero.io
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-gray-500" />
              <div>
                <div className="text-sm font-medium">Office Hours</div>
                <div className="text-xs text-gray-500">
                  Mon — Fri • 9:00 AM — 6:00 PM (BD)
                </div>
              </div>
            </div>

            <div className="pt-2">
              <div className="text-sm font-medium mb-2">Follow us</div>
              <div className="flex gap-3 items-center">
                <a
                  href="https://x.com/HeroioOfficial"
                  aria-label="Hero.io on Twitter"
                  className="hover:opacity-80"
                >
                  
                  <Bird className="w-5 h-5" />
                </a>
                <a
                  href="https://linkedin.com/company/heroio"
                  aria-label="Hero.io on LinkedIn"
                  className="hover:opacity-80"
                >
                  <FontAwesomeIcon icon={faLinkedinIn} className="w-5 h-5" />
                </a>
                <a
                  href="https://hero.io"
                  aria-label="Hero.io website"
                  className="hover:opacity-80"
                >
                  <Globe className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
          <form
            className="mt-6 grid gap-3"
            onSubmit={(e) => {
              e.preventDefault();

              const form = e.currentTarget;
              const name = form.elements.name.value || "";
              const email = form.elements.email.value || "";
              const message = form.elements.message.value || "";

              const subject = encodeURIComponent(
                `Website inquiry from ${name} <${email}>`
              );
              const body = encodeURIComponent(message);

              window.location.href = `mailto:support@hero.io?subject=${subject}&body=${body}`;
            }}
          >
            <input
              name="name"
              type="text"
              placeholder="Your name"
              className="w-full rounded-lg border border-gray-200 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-200"
              required
            />

            <input
              name="email"
              type="email"
              placeholder="Your email"
              className="w-full rounded-lg border border-gray-200 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-200"
              required
            />

            <textarea
              name="message"
              rows={4}
              placeholder="How can we help?"
              className="w-full rounded-lg border border-gray-200 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-200"
              required
            />

            <div className="flex items-center justify-between mt-2">
              <div className="text-xs text-gray-500">
                We'll reply within 1–2 business days.
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 text-white px-4 py-2 text-sm font-medium shadow hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-300"
              >
                Send Message
              </button>
            </div>
          </form>
        </motion.aside>
      </div>
    </div>
  );
};

export default ContactUs;
