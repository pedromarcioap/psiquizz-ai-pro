import React from 'react';
import { BookOpenIcon } from '../common/icons';

const LibraryList = ({ libraryItems, onRemoveItem }) => {
    return (
        <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Seus Materiais</h2>
            {libraryItems.length > 0 ? (
                <ul className="space-y-3">
                    {libraryItems.map(item => (
                        <li key={item.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                            <div className="flex items-center space-x-3">
                                <BookOpenIcon className="w-6 h-6 text-blue-500" />
                                <span className="font-medium text-gray-700">{item.name}</span>
                            </div>
                            <button onClick={() => onRemoveItem(item.id)} className="text-red-500 hover:text-red-700 font-semibold">
                                Remover
                            </button>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="text-center text-gray-500 py-6">Sua biblioteca está vazia.</p>
            )}
        </div>
    );
};

export default LibraryList;