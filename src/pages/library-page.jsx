import React, { useState, useEffect } from 'react';
import { BookOpenIcon, PlusCircleIcon, UploadIcon } from '../components/common/icons';
import Loader from '../components/common/loader';

const LibraryPage = ({ libraryItems, onAddItem, onRemoveItem }) => {
    const [newItemName, setNewItemName] = useState('');
    const [newItemContent, setNewItemContent] = useState('');
    const [file, setFile] = useState(null);
    const [isParsing, setIsParsing] = useState(false);
    const [error, setError] = useState('');
    const [scriptsReady, setScriptsReady] = useState(false);

    useEffect(() => {
        const loadScript = (src) => {
            return new Promise((resolve, reject) => {
                if (document.querySelector(`script[src="${src}"]`)) {
                    resolve();
                    return;
                }
                const script = document.createElement('script');
                script.src = src;
                script.onload = () => resolve();
                script.onerror = () => reject(new Error(`Falha ao carregar o script: ${src}`));
                document.body.appendChild(script);
            });
        };

        Promise.all([
            loadScript("https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.11.338/pdf.min.js"),
            loadScript("https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.4.18/mammoth.browser.min.js")
        ]).then(() => {
            window.pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.11.338/pdf.worker.min.js`;
            setScriptsReady(true);
        }).catch(error => {
            console.error(error);
            setError("Não foi possível carregar as ferramentas para leitura de arquivos. Por favor, recarregue a página.");
        });

    }, []);

    const handleFileChange = async (e) => {
        const file = e.target.files;
        if (!file) return;

        setIsParsing(true);
        setError('');
        setFile(file);
        setNewItemName(file.name.replace(/\.[^/.]+$/, ""));

        const reader = new FileReader();

        try {
            if (file.type === 'text/plain') {
                reader.onload = (event) => {
                    setNewItemContent(event.target.result);
                    setIsParsing(false);
                };
                reader.readAsText(file);
            } else if (file.type === 'application/pdf') {
                if (typeof window.pdfjsLib === 'undefined') {
                    throw new Error('A biblioteca PDF.js não foi carregada.');
                }
                reader.onload = async (event) => {
                    const pdf = await window.pdfjsLib.getDocument(event.target.result).promise;
                    let fullText = '';
                    for (let i = 1; i <= pdf.numPages; i++) {
                        const page = await pdf.getPage(i);
                        const textContent = await page.getTextContent();
                        fullText += textContent.items.map(item => item.str).join(' ');
                    }
                    setNewItemContent(fullText);
                    setIsParsing(false);
                };
                reader.readAsArrayBuffer(file);
            } else if (file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
                 if (typeof window.mammoth === 'undefined') {
                    throw new Error('A biblioteca Mammoth.js não foi carregada.');
                }
                reader.onload = async (event) => {
                    const result = await window.mammoth.extractRawText({ arrayBuffer: event.target.result });
                    setNewItemContent(result.value);
                    setIsParsing(false);
                };
                reader.readAsArrayBuffer(file);
            } else {
                throw new Error('Formato de arquivo não suportado. Use .txt, .pdf ou .docx');
            }
        } catch (err) {
            console.error("File parsing error:", err);
            setError(err.message);
            setFile(null);
            setNewItemName('');
            setNewItemContent('');
            setIsParsing(false);
        }
    };

    const handleAddItem = () => {
        if (!newItemName || !newItemContent) {
            setError('Nome e conteúdo do material são obrigatórios.');
            return;
        }
        onAddItem({
            name: newItemName,
            content: newItemContent,
        });
        setNewItemName('');
        setNewItemContent('');
        setFile(null);
        setError('');
    };

    return (
        <div className="animate-fade-in max-w-4xl mx-auto">
            <div className="text-center mb-8">
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-800">Sua Biblioteca de Estudos</h1>
                <p className="mt-2 text-lg text-gray-600">Adicione seus materiais para criar quizzes baseados neles.</p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 mb-8 space-y-4">
                <h2 className="text-2xl font-bold text-gray-800">Adicionar Novo Material</h2>
                {error && <p className="text-red-500 bg-red-100 p-3 rounded-lg">{error}</p>}
                
                <div className="flex items-center justify-center w-full">
                    <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-40 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                             {scriptsReady ? (
                                <><UploadIcon className="w-10 h-10 mb-3 text-gray-400" /><p className="mb-2 text-sm text-gray-500"><span className="font-semibold">Clique para enviar</span> ou arraste e solte</p><p className="text-xs text-gray-500">Arquivos .PDF, .DOCX, .TXT</p></>
                            ) : (
                                <Loader text="Carregando leitor..." />
                            )}
                        </div>
                        <input id="dropzone-file" type="file" className="hidden" onChange={handleFileChange} accept=".txt,.pdf,.docx" disabled={!scriptsReady || isParsing} />
                    </label>
                </div> 
                
                {isParsing && <Loader text="Processando arquivo..." />}
                
                {file && !isParsing && (
                    <div className="p-4 bg-blue-50 rounded-lg">
                        <p className="font-semibold text-blue-800">Arquivo selecionado: {file.name}</p>
                        <p className="text-sm text-blue-700">Conteúdo extraído com sucesso!</p>
                    </div>
                )}

                <div>
                    <label htmlFor="itemName" className="block text-lg font-semibold text-gray-700">Nome do Material</label>
                    <input
                        type="text"
                        id="itemName"
                        value={newItemName}
                        onChange={(e) => setNewItemName(e.target.value)}
                        placeholder="Ex: Resumo de Biologia Celular"
                        className="mt-2 block w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                </div>
                <button
                    onClick={handleAddItem}
                    disabled={isParsing || !newItemContent || !scriptsReady}
                    className="w-full bg-blue-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-600 transition-transform transform hover:scale-105 flex items-center justify-center space-x-2 text-lg disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                    <PlusCircleIcon />
                    <span>Adicionar à Biblioteca</span>
                </button>
            </div>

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
        </div>
    );
};

export default LibraryPage;