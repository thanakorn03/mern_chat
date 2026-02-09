import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <>
      <Toaster position="top-center" />
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-green-900 to-emerald-900">
        <div className="flex items-center justify-center h-screen">
          <div className="text-center">
            <h1 className="text-6xl font-bold text-white mb-4">
              MERN Chat
            </h1>
            <p className="text-xl text-gray-300">
              Real-time messaging application
            </p>
            <div className="mt-8 text-gray-400">
              <p>Backend: http://localhost:3000</p>
              <p>Frontend: http://localhost:5173</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
