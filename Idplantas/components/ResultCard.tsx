
import React from 'react';
import { PlantInfo } from '../types';
import { SunIcon, WaterIcon, SoilIcon } from './Icons';

interface ResultCardProps {
    plantInfo: PlantInfo;
    imagePreview: string;
    onReset: () => void;
}

const getPropertyIcon = (name: string) => {
    const lowerCaseName = name.toLowerCase();
    if (lowerCaseName.includes('luz') || lowerCaseName.includes('sol')) {
        return <SunIcon className="w-6 h-6 text-yellow-500" />;
    }
    if (lowerCaseName.includes('riego') || lowerCaseName.includes('agua')) {
        return <WaterIcon className="w-6 h-6 text-blue-500" />;
    }
    if (lowerCaseName.includes('suelo') || lowerCaseName.includes('tierra')) {
        return <SoilIcon className="w-6 h-6 text-amber-700" />;
    }
    return null;
};

const ResultCard: React.FC<ResultCardProps> = ({ plantInfo, imagePreview, onReset }) => {
    return (
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="p-6 md:p-8 order-2 md:order-1">
                    <h2 className="text-3xl font-bold text-emerald-800 mb-2">{plantInfo.plantName}</h2>
                    <p className="text-gray-600 mb-6 italic">{plantInfo.description}</p>
                    
                    <h3 className="text-xl font-semibold text-emerald-700 mb-4">Guía de Cuidado</h3>
                    <div className="space-y-4">
                        {plantInfo.properties.map((prop, index) => (
                            <div key={index} className="flex items-start p-3 bg-emerald-50 rounded-lg">
                                <div className="flex-shrink-0 mr-4 mt-1">
                                    {getPropertyIcon(prop.name) || <div className="w-6 h-6 bg-gray-200 rounded-full" />}
                                </div>
                                <div>
                                    <p className="font-bold text-emerald-900">{prop.name}</p>
                                    <p className="text-gray-700">{prop.value}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 text-center">
                        <button
                            onClick={onReset}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-6 rounded-full transition-colors duration-300 shadow-md hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-emerald-300"
                        >
                            Identificar otra planta
                        </button>
                    </div>
                </div>
                <div className="order-1 md:order-2">
                     <img 
                        src={imagePreview} 
                        alt="Planta identificada" 
                        className="w-full h-64 md:h-full object-cover" 
                    />
                </div>
            </div>
        </div>
    );
};

export default ResultCard;
