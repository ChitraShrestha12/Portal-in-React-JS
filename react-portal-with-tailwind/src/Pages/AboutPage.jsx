export default function AboutPage() {
  return (
    <div className="mt-16 bg-gray-50 flex flex-col items-center justify-center p-6 text-center">
      <h1 className="text-4xl font-bold mb-4 text-gray-800">About This Project</h1>
      <p className="text-gray-600 max-w-xl mb-6">
        This is a simple React app built with Vite and styled using Tailwind CSS.
        It demonstrates how to create responsive layouts, use utility classes, and
        organize components in a React project.
      </p>

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        <div className="bg-white p-6 rounded-lg shadow-[rgba(17,17,26,0.05)_0px_1px_0px,_rgba(17,17,26,0.1)_0px_0px_8px]">
          <h2 className="text-xl font-semibold mb-2">Vite</h2>
          <p className="text-gray-600">
            Provides a fast development server with Hot Module Replacement (HMR) for React.
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-[rgba(17,17,26,0.05)_0px_1px_0px,_rgba(17,17,26,0.1)_0px_0px_8px]">
          <h2 className="text-xl font-semibold mb-2">React</h2>
          <p className="text-gray-600">
            A JavaScript library for building user interfaces with components and state management.
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-[rgba(17,17,26,0.05)_0px_1px_0px,_rgba(17,17,26,0.1)_0px_0px_8px]">
          <h2 className="text-xl font-semibold mb-2">Tailwind CSS</h2>
          <p className="text-gray-600">
            Utility-first CSS framework to create modern, responsive designs quickly.
          </p>
        </div>
      </div>
    </div>
  );
}
