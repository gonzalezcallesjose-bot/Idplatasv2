
import React from 'react';
import { LeafIcon } from './Icons';

interface LoaderProps {
    message: string;
}

const Loader: React.FC<LoaderProps> = ({ message }) => {
    return (
        <div className="flex flex-col items-center justify-center p-12 bg-white rounded-2xl shadow-lg border border-gray-200">
            <LeafIcon className="w-16 h-16 text-emerald-500 animate-bounce" />
            <p className="mt-6 text-xl font-semibold text-gray-700">{message}</p>
        </div>
    );
};

export default Loader;
