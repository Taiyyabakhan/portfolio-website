import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

export default function Home() {
  return (
    <section className="flex flex-col items-center justify-center h-screen text-center">
      {/* === Hero Section === */}
      <h1 className="text-4xl font-bold">Hi, I'm Taiyyaba Khan 👋</h1>
      <p className="mt-2 text-lg text-gray-600">
        Backend Developer | Python | Node.js
      </p>

      {/* === Social Media Links === */}
      <div className="flex gap-6 mt-6">
        {/* GitHub Profile Link */}
        <a
          href="https://github.com/yourusername"
          target="_blank"
          rel="noreferrer"
        >
          <FaGithub className="text-3xl hover:text-gray-600 transition" />
        </a>

        {/* LinkedIn Profile Link */}
        <a
          href="https://linkedin.com/in/yourusername"
          target="_blank"
          rel="noreferrer"
        >
          <FaLinkedin className="text-3xl hover:text-blue-600 transition" />
        </a>

        {/* Twitter / X Profile Link */}
        <a
          href="https://twitter.com/yourusername"
          target="_blank"
          rel="noreferrer"
        >
          <FaTwitter className="text-3xl hover:text-sky-500 transition" />
        </a>
      </div>
    </section>
  );
}
