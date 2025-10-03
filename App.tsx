
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImagePlaceholder } from './components/ImagePlaceholder';
import { Spinner } from './components/Spinner';
import { UploadIcon, SparklesIcon } from './components/Icons';
import { generateGhibliImage } from './services/geminiService';
import { fileToGenerativePart } from './utils/fileUtils';

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<File | null>(null);
  const [originalImagePreview, setOriginalImagePreview] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.type.startsWith('image/')) {
        setOriginalImage(file);
        setGeneratedImage(null);
        setError(null);
        const reader = new FileReader();
        reader.onloadend = () => {
          setOriginalImagePreview(reader.result as string);
        };
        reader.readAsDataURL(file);
      } else {
        setError('Please upload a valid image file (e.g., JPEG, PNG).');
        setOriginalImage(null);
        setOriginalImagePreview(null);
      }
    }
  };

  const handleGenerateClick = useCallback(async () => {
    if (!originalImage) {
      setError('Please upload an image first.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const imagePart = await fileToGenerativePart(originalImage);
      const generatedImageData = await generateGhibliImage(imagePart);
      if (generatedImageData) {
        setGeneratedImage(`data:image/jpeg;base64,${generatedImageData}`);
      } else {
        setError('The AI could not generate an image. Please try again.');
      }
    } catch (err) {
      console.error(err);
      setError('An error occurred while generating the image. Please check the console for details.');
    } finally {
      setIsLoading(false);
    }
  }, [originalImage]);

  return (
    <div className="min-h-screen bg-stone-100 text-stone-800">
      <div 
        className="absolute top-0 left-0 w-full h-full bg-cover bg-center opacity-10" 
        style={{backgroundImage: "url('https://picsum.photos/seed/ghibli/1920/1080')"}}
      ></div>
      <main className="container mx-auto px-4 py-8 relative z-10">
        <Header />

        <div className="mt-8 p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            {/* Input Column */}
            <div className="flex flex-col items-center">
              <h2 className="text-xl font-bold text-stone-700 mb-4">Your Photo</h2>
              <div className="w-full aspect-square bg-stone-200 rounded-xl flex items-center justify-center overflow-hidden border-2 border-dashed border-stone-300">
                {originalImagePreview ? (
                  <img src={originalImagePreview} alt="Original upload" className="w-full h-full object-cover" />
                ) : (
                  <ImagePlaceholder />
                )}
              </div>
              <label htmlFor="file-upload" className="mt-4 inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 cursor-pointer transition-transform duration-200 hover:scale-105">
                <UploadIcon className="w-5 h-5 mr-2" />
                {originalImage ? 'Change Photo' : 'Upload Photo'}
              </label>
              <input id="file-upload" name="file-upload" type="file" className="sr-only" accept="image/*" onChange={handleImageChange} />
            </div>

            {/* Output Column */}
            <div className="flex flex-col items-center">
              <h2 className="text-xl font-bold text-stone-700 mb-4">Ghibli Style</h2>
              <div className="w-full aspect-square bg-stone-200 rounded-xl flex items-center justify-center overflow-hidden border-2 border-stone-300 relative">
                {isLoading && <Spinner />}
                {!isLoading && generatedImage && (
                  <img src={generatedImage} alt="Ghibli style" className="w-full h-full object-cover" />
                )}
                {!isLoading && !generatedImage && (
                  <div className="text-center text-stone-500">
                    <SparklesIcon className="w-16 h-16 mx-auto text-stone-400" />
                    <p className="mt-2">Your generated image will appear here</p>
                  </div>
                )}
              </div>
               <button
                  onClick={handleGenerateClick}
                  disabled={!originalImage || isLoading}
                  className="mt-4 w-full flex items-center justify-center px-6 py-3 border border-transparent text-base font-bold rounded-md shadow-sm text-white bg-rose-500 hover:bg-rose-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rose-500 disabled:bg-stone-400 disabled:cursor-not-allowed transition-all duration-200 hover:scale-105 disabled:scale-100"
                >
                  <SparklesIcon className="w-5 h-5 mr-2" />
                  {isLoading ? 'Generating...' : 'Generate Ghibli Style'}
                </button>
            </div>
          </div>
           {error && (
              <div className="mt-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg text-center" role="alert">
                <p>{error}</p>
              </div>
            )}
        </div>

        <footer className="text-center mt-12 text-stone-500">
          <p>Powered by Google Gemini API. Inspired by the magic of Studio Ghibli.</p>
        </footer>
      </main>
    </div>
  );
};

export default App;
