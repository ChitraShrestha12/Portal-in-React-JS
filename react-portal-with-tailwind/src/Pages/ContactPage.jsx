export default function ContactPage() {
  return (
    <div className="mt-16 bg-gray-50 flex flex-col items-center justify-center p-6 text-center">
      <h1 className="text-4xl font-bold mb-4 text-gray-800">Contact Me</h1>
      <p className="text-gray-600 max-w-lg mb-6">
        I’d love to hear from you! You can reach out via email, social media, or check my GitHub.
      </p>

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        <a
          href="mailto:example@example.com"
          className="bg-white p-6 rounded-lg shadow-[rgba(17,17,26,0.05)_0px_1px_0px,_rgba(17,17,26,0.1)_0px_0px_8px] hover:shadow-lg transition"
        >
          <h2 className="text-xl font-semibold mb-2">Email</h2>
          <p className="text-gray-600">example@example.com</p>
        </a>

        <a
          href="https://linkedin.com/in/yourprofile"
          target="_blank"
          rel="noreferrer"
          className="bg-white p-6 rounded-lg shadow-[rgba(17,17,26,0.05)_0px_1px_0px,_rgba(17,17,26,0.1)_0px_0px_8px] hover:shadow-lg transition"
        >
          <h2 className="text-xl font-semibold mb-2">LinkedIn</h2>
          <p className="text-gray-600">linkedin.com/in/yourprofile</p>
        </a>

        <a
          href="https://github.com/yourusername"
          target="_blank"
          rel="noreferrer"
          className="bg-white p-6 rounded-lg shadow-[rgba(17,17,26,0.05)_0px_1px_0px,_rgba(17,17,26,0.1)_0px_0px_8px] hover:shadow-lg transition"
        >
          <h2 className="text-xl font-semibold mb-2">GitHub</h2>
          <p className="text-gray-600">github.com/yourusername</p>
        </a>
      </div>
    </div>
  );
}
