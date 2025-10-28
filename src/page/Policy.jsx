import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function PrivacyPolicy() {
  return (
    <>
    <Navbar/>
    <div
      className="min-h-screen py-10 px-6"
      style={{
        backgroundColor: "#A1EAFB",
        color: "#000",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        className="max-w-4xl mx-auto p-8 rounded-2xl shadow-lg"
        style={{ backgroundColor: "#FFF" }}
      >
        <h1 className="text-3xl font-bold mb-4 text-center">
          Privacy Policy 
        </h1>

        <p className="mb-6">
          Welcome to AI Don – your friendly diet optimization bot! We care about
          your safety, privacy, and trust. This Privacy Policy explains how we
          collect, use, and protect your information.
        </p>

        <h2 className="text-xl font-semibold mb-2">1. Who We Are</h2>
        <p className="mb-6">
          AI Don is a chatbot designed to provide diet and nutrition guidance in
          a simple, friendly way. We are part of Nurch Samaahar Pvt. Ltd., and
          we follow strict rules to keep your information safe.
        </p>

        <h2 className="text-xl font-semibold mb-2">2. Who Can Use AI Don</h2>
        <ul className="list-disc pl-6 mb-6">
          <li>AI Don is made for all ages, including children.</li>
          <li>
            If you are under 13, please use AI Don only with a parent or
            guardian’s permission.
          </li>
        </ul>

        <h2 className="text-xl font-semibold mb-2">3. What Information We Collect</h2>
        <p>We only collect the minimum information needed to make the bot helpful.</p>
        <p className="mb-2">This may include:</p>
        <ul className="list-disc pl-6 mb-6">
          <li>Your name or nickname (if you share it).</li>
          <li>Age group (for better diet suggestions).</li>
          <li>Food preferences (what you like or don’t like).</li>
          <li>
            General health information (like vegetarian, vegan, allergies, etc.).
          </li>
        </ul>
        <p className="mb-6">
          We do not ask for or store sensitive details like your full address,
          bank details, or anything unrelated to food and nutrition.
        </p>

        <h2 className="text-xl font-semibold mb-2">4. How We Use Your Information</h2>
        <ul className="list-disc pl-6 mb-6">
          <li>Give you personalized diet tips.</li>
          <li>Make the bot smarter and more helpful over time.</li>
          <li>
            Keep track of how people use AI Don (in a safe, anonymous way).
          </li>
        </ul>

        <h2 className="text-xl font-semibold mb-2">5. How We Protect Your Information</h2>
        <ul className="list-disc pl-6 mb-6">
          <li>Your information is stored securely.</li>
          <li>We never sell your data to advertisers.</li>
          <li>
            We only share information when required by law or with your
            parent/guardian’s consent.
          </li>
        </ul>

        <h2 className="text-xl font-semibold mb-2">6. Cookies and Tracking</h2>
        <p className="mb-6">
          AI Don may use cookies (small files) to remember your preferences,
          like your language or favorite foods. You can disable cookies in your
          browser, but the bot may not work as smoothly.
        </p>

        <h2 className="text-xl font-semibold mb-2">7. Children’s Privacy</h2>
        <ul className="list-disc pl-6 mb-6">
          <li>
            If you are under 13, we ask that a parent or guardian helps you use
            AI Don.
          </li>
          <li>We do not knowingly collect personal data from children without consent.</li>
          <li>Parents can always ask us to review or delete their child’s data.</li>
        </ul>

        <h2 className="text-xl font-semibold mb-2">8. Your Rights</h2>
        <ul className="list-disc pl-6 mb-6">
          <li>Ask to see the information we have about you.</li>
          <li>Ask us to delete your information at any time.</li>
          <li>Say no to receiving updates or messages.</li>
        </ul>

        <h2 className="text-xl font-semibold mb-2">9. Contact Us</h2>
        <p className="mb-6">
          If you have any questions about this Privacy Policy, please reach out:
          <br />
          <strong>Phone:</strong> +91 81717 34108
        </p>

        <h2 className="text-xl font-semibold mb-2">Simple Version for Kids:</h2>
        <p>
          AI Don only remembers things about your food likes, dislikes, and age
          group to give you better diet tips. We never share your secrets or
          sell them. If you’re a kid, always use AI Don with your parent’s
          permission!
        </p>
      </div>
    </div>
    <Footer/>
    </>
  );
}
