
import React, { useState, useCallback } from 'react';
import { generatePrompt } from './constants';
import { generateImage } from './services/geminiService';
import Spinner from './components/Spinner';
import { WandIcon } from './components/Icon';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [imageUrl, setImageUrl] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setImageUrl(''); // Clear previous image

    try {
      const newPrompt = generatePrompt();
      setPrompt(newPrompt);
      const url = await generateImage(newPrompt);
      setImageUrl(url);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-black text-gray-200 font-sans flex flex-col">
      <header className="py-6 px-4 sm:px-8 border-b border-gray-800">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Men's Fashion AI
          </h1>
          <p className="text-sm text-gray-400 hidden sm:block">Photography Prompt & Image Generator</p>
        </div>
      </header>

      <main className="flex-grow flex flex-col items-center justify-center p-4 sm:p-8">
        <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          <div className="flex flex-col justify-center space-y-6">
            <div className="bg-gray-900 border border-gray-700 rounded-lg p-6 shadow-lg min-h-[220px]">
              <h2 className="text-xl font-semibold mb-3 text-gray-300">Generated Prompt</h2>
              <p className="text-gray-400 h-40 overflow-y-auto pr-2">
                {prompt || 'Click the button to generate a new photography prompt...'}
              </p>
            </div>
            
            <button
              onClick={handleGenerate}
              disabled={isLoading}
              className="w-full flex items-center justify-center px-8 py-4 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-500 disabled:bg-gray-600 disabled:cursor-not-allowed transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-opacity-75"
            >
              {isLoading ? (
                <>
                  <Spinner />
                  <span className="ml-3">Generating...</span>
                </>
              ) : (
                <>
                  <WandIcon className="h-6 w-6 mr-3" />
                  <span>Generate New Look</span>
                </>
              )}
            </button>

            {error && (
              <div className="bg-red-900 border border-red-700 text-red-200 px-4 py-3 rounded-lg mt-4" role="alert">
                <strong className="font-bold">Error: </strong>
                <span className="block sm:inline">{error}</span>
              </div>
            )}
          </div>
          
          <div className="flex items-center justify-center bg-gray-900 border border-gray-700 rounded-lg aspect-[3/4] p-2 shadow-lg">
            {isLoading && (
              <div className="flex flex-col items-center justify-center text-gray-500">
                <Spinner />
                <p className="mt-4">Drawing ultra 4k image...</p>
              </div>
            )}
            {!isLoading && imageUrl && (
              <img 
                src={imageUrl} 
                alt="AI generated men's fashion" 
                className="rounded-md w-full h-full object-cover"
              />
            )}
            {!isLoading && !imageUrl && (
              <div className="flex flex-col items-center justify-center text-center text-gray-600 p-4">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" className="w-24 h-24 mb-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.776 48.776 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z" />
                </svg>
                <p className="text-lg font-semibold">Image will appear here</p>
                <p className="text-sm">Ready to be inspired.</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
