import React, { useState, useCallback } from 'react';
import { PlantInfo } from './types';
import { identifyPlant } from './services/geminiService';
import { fileToBase64 } from './utils/imageUtils';
import PlantUploader from './components/PlantUploader';
import ResultCard from './components/ResultCard';
import Loader from './components/Loader';
import { LeafIcon } from './components/Icons';

type AppState = 'ready' | 'loading' | 'result' | 'error';

const App: React.FC = () => {
    const [appState, setAppState] = useState<AppState>('ready');
    const [plantInfo, setPlantInfo] = useState<PlantInfo | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);

    const handleImageSelected = useCallback(async (file: File) => {
        setAppState('loading');
        setImagePreview(URL.createObjectURL(file));
        setError(null);
        setPlantInfo(null);

        try {
            const base64Image = await fileToBase64(file);
            const mimeType = file.type;
            const result = await identifyPlant(base64Image, mimeType);
            
            if (result.isPlant) {
                setPlantInfo(result);
                setAppState('result');
            } else {
                setError(result.error || "La imagen no parece ser una planta. Por favor, inténtalo de nuevo.");
                setAppState('error');
            }
        } catch (err) {
            console.error(err);
            const errorMessage = err instanceof Error ? err.message : 'Ocurrió un error desconocido.';
            setError(`Error al identificar la planta: ${errorMessage}`);
            setAppState('error');
        }
    }, []);

    const handleReset = () => {
        setAppState('ready');
        setPlantInfo(null);
        setError(null);
        setImagePreview(null);
    };
    
    const renderContent = () => {
        switch (appState) {
            case 'ready':
                return <PlantUploader onImageSelected={handleImageSelected} />;
            case 'loading':
                return <Loader message="Identificando tu planta..." />;
            case 'result':
                return plantInfo && imagePreview && <ResultCard plantInfo={plantInfo} imagePreview={imagePreview} onReset={handleReset} />;
            case 'error':
                 return (
                    <div className="text-center p-8 bg-red-100 border border-red-400 text-red-700 rounded-lg shadow-lg">
                        <h2 className="text-2xl font-bold mb-4">¡Oh no!</h2>
                        <p className="mb-6">{error}</p>
                        <button
                            onClick={handleReset}
                            className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-full transition-colors duration-300"
                        >
                            Intentar de Nuevo
                        </button>
                    </div>
                );
            default:
                return <PlantUploader onImageSelected={handleImageSelected} />;
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-100 flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8">
             <header className="w-full max-w-4xl mx-auto mb-8 text-center">
                <div className="flex items-center justify-center gap-4">
                    <LeafIcon className="w-12 h-12 text-emerald-600"/>
                    <h1 className="text-4xl sm:text-5xl font-bold text-emerald-800 tracking-tight">
                        Identificador de Plantas <span className="text-teal-500">AI</span>
                    </h1>
                </div>
                <p className="mt-4 text-lg text-gray-600">
                    Sube una foto y deja que la magia de Gemini te diga qué planta es.
                </p>
            </header>
            <main className="w-full max-w-4xl flex-grow flex items-center justify-center">
                <div className="w-full">
                   {renderContent()}
                </div>
            </main>
             <footer className="w-full max-w-4xl mx-auto mt-8 text-center text-gray-500 text-sm">
                <p>Desarrollado con React, Tailwind CSS y la API de Google Gemini.</p>
            </footer>
        </div>
    );
};

export default App;
