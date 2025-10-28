import reactLogo from '../assets/react.svg';
import viteLogo from '../../public/vite.svg';
import SignInModal from '../Components/SignInModal';

export default function HomePage() {
  return (
    <>
    <div className="mt-16 flex flex-col items-center justify-center bg-gray-50 text-center p-6">
      <div className="flex gap-6 mb-6">
        <a href="https://vitejs.dev" target="_blank" rel="noreferrer">
          <img src={viteLogo} className="w-20 h-20" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank" rel="noreferrer">
          <img src={reactLogo} className="w-20 h-20 animate-spin-slow" alt="React logo" />
        </a>
      </div>

      <h1 className="text-4xl font-bold mb-4">Vite + React</h1>
      <p className="text-gray-700 mb-6">
        Edit <code className="bg-gray-200 px-1 rounded">src/HomePage.jsx</code> and save to test HMR.
      </p>

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        <a
          className="p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition"
          href="https://vitejs.dev/guide/"
          target="_blank"
          rel="noreferrer"
        >
          Vite Docs
        </a>
        <a
          className="p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition"
          href="https://react.dev/"
          target="_blank"
          rel="noreferrer"
        >
          React Docs
        </a>
        <a
          className="p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition"
          href="https://tailwindcss.com/docs"
          target="_blank"
          rel="noreferrer"
        >
          Tailwind Docs
        </a>
      </div>
    </div>
    </>
  );
}