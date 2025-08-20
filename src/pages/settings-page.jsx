import React, { useState } from 'react';

const SettingsPage = ({ user, prompts, onSavePrompts }) => {
    const [quizPrompt, setQuizPrompt] = useState(prompts.quiz);
    const [tutorPrompt, setTutorPrompt] = useState(prompts.tutor);
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);

    const handleSave = async () => {
        setSaving(true);
        await onSavePrompts({ quiz: quizPrompt, tutor: tutorPrompt });
        setSaving(false);
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    return (
        <div className="animate-fade-in max-w-3xl mx-auto">
            <div className="text-center mb-8">
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-800">Configurações da IA</h1>
                <p className="mt-2 text-lg text-gray-600">Personalize o comportamento do seu tutor de IA.</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 space-y-6">
                <div>
                    <label htmlFor="quizPrompt" className="block text-lg font-semibold text-gray-700">Prompt do Gerador de Quizz</label>
                    <p className="text-sm text-gray-500 mb-2">Este é o prompt que a IA usa para criar as perguntas. Você pode ajustar o tom, estilo e complexidade.</p>
                    <textarea id="quizPrompt" value={quizPrompt} onChange={e => setQuizPrompt(e.target.value)} rows="10" className="w-full p-3 bg-gray-50 border rounded-lg focus:ring-2 focus:ring-blue-400"></textarea>
                </div>
                <div>
                    <label htmlFor="tutorPrompt" className="block text-lg font-semibold text-gray-700">Prompt do Tutor de Análise</label>
                    <p className="text-sm text-gray-500 mb-2">Este prompt guia a IA ao fornecer feedback sobre seus resultados. Altere para focar em pontos específicos.</p>
                    <textarea id="tutorPrompt" value={tutorPrompt} onChange={e => setTutorPrompt(e.target.value)} rows="10" className="w-full p-3 bg-gray-50 border rounded-lg focus:ring-2 focus:ring-blue-400"></textarea>
                </div>
                <button onClick={handleSave} disabled={saving} className="w-full bg-green-500 text-white font-bold py-3 rounded-lg hover:bg-green-600 disabled:bg-gray-400">
                    {saving ? 'Salvando...' : (saved ? 'Salvo com Sucesso!' : 'Salvar Prompts')}
                </button>
            </div>
        </div>
    );
};

export default SettingsPage;