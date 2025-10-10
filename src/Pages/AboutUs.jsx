import React from "react";
import { motion } from "framer-motion";
const AboutUs = () => {
  return (
    <div className="bg-gradient-to-b from-white to-gray-50 p-6 md:p-12 min-h-[calc(100vh-284px)]">
      <div className="container mx-auto">
        <motion.section
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-2xl shadow-md p-8 md:p-10"
          aria-labelledby="about-title"
        >
          <header className="flex items-center gap-4 mb-4">
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 text-white font-bold text-lg">
              H
            </div>
            <div>
              <h2 id="about-title" className="text-2xl font-semibold">
                About Hero.io
              </h2>
              <p className="text-sm text-gray-500">
                Powerful · Simple · Built for creators
              </p>
            </div>
          </header>

          <p className="text-gray-700 leading-relaxed mb-4">
            <strong>Hero.io</strong> is a powerful and easy-to-use platform
            designed to help developers and teams build modern web applications
            faster and smarter. We believe building digital experiences should
            be simple and enjoyable — so we combine cutting-edge tools with a
            friendly interface to let you move from idea to deployment with
            confidence.
          </p>

          <ul className="grid gap-2 sm:grid-cols-2 mt-6">
            <li className="flex gap-3 items-start">
              <div className="mt-1 w-3 h-3 rounded-full bg-indigo-500" />
              <div>
                <h4 className="text-sm font-medium">
                  Innovation & Performance
                </h4>
                <p className="text-xs text-gray-500">
                  Modern stack and fast runtime for real-world apps.
                </p>
              </div>
            </li>

            <li className="flex gap-3 items-start">
              <div className="mt-1 w-3 h-3 rounded-full bg-violet-500" />
              <div>
                <h4 className="text-sm font-medium">Simplicity</h4>
                <p className="text-xs text-gray-500">
                  Clear APIs and UI so teams ship features, not config.
                </p>
              </div>
            </li>

            <li className="flex gap-3 items-start">
              <div className="mt-1 w-3 h-3 rounded-full bg-emerald-500" />
              <div>
                <h4 className="text-sm font-medium">Security & Reliability</h4>
                <p className="text-xs text-gray-500">
                  Built-in best practices to keep your users safe.
                </p>
              </div>
            </li>

            <li className="flex gap-3 items-start">
              <div className="mt-1 w-3 h-3 rounded-full bg-yellow-500" />
              <div>
                <h4 className="text-sm font-medium">Community</h4>
                <p className="text-xs text-gray-500">
                  Collaboration, examples and friendly documentation.
                </p>
              </div>
            </li>
          </ul>

          <footer className="mt-6 border-t pt-4 text-sm text-gray-600">
            <strong>Our mission:</strong> Make web development accessible to
            everyone — so teams can focus on innovation while we handle the
            complexity behind the scenes.
          </footer>
        </motion.section>
      </div>
    </div>
  );
};

export default AboutUs;
