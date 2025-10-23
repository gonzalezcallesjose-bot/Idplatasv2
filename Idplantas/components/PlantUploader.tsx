
import React, { useRef, ChangeEvent } from 'react';
import { UploadIcon, CameraIcon } from './Icons';

interface PlantUploaderProps {
    onImageSelected: (file: File) => void;
}

const PlantUploader: React.FC<PlantUploaderProps> = ({ onImageSelected }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const cameraInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
        if (event.target.files && event.target.files[0]) {
            onImageSelected(event.target.files[0]);
        }
    };

    const triggerFileUpload = () => {
        fileInputRef.current?.click();
    };

    const triggerCamera = () => {
        cameraInputRef.current?.click();
    };


    return (
        <div className="w-full p-8 bg-white rounded-2xl shadow-xl border border-gray-200 transition-all duration-300 hover:shadow-2xl">
            <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-emerald-700">Comienza a Identificar</h2>
                <p className="text-gray-500 mt-2">Elige una foto de tu galería o usa tu cámara.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Upload Option */}
                <button
                    onClick={triggerFileUpload}
                    className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-emerald-300 rounded-xl text-emerald-600 hover:bg-emerald-50 hover:border-emerald-500 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-emerald-200"
                >
                    <UploadIcon className="w-12 h-12 mb-4" />
                    <span className="font-semibold text-lg">Subir Imagen</span>
                    <p className="text-sm text-gray-500 mt-1">Haz clic para seleccionar</p>
                </button>
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept="image/*"
                    className="hidden"
                />

                {/* Camera Option */}
                <button
                    onClick={triggerCamera}
                    className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-teal-300 rounded-xl text-teal-600 hover:bg-teal-50 hover:border-teal-500 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-teal-200"
                >
                    <CameraIcon className="w-12 h-12 mb-4" />
                    <span className="font-semibold text-lg">Tomar Foto</span>
                    <p className="text-sm text-gray-500 mt-1">Usa la cámara de tu móvil</p>
                </button>
                 <input
                    type="file"
                    ref={cameraInputRef}
                    onChange={handleFileChange}
                    accept="image/*"
                    capture="environment"
                    className="hidden"
                />
            </div>
        </div>
    );
};

export default PlantUploader;
