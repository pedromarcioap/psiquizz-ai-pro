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

export const initializeFileParser = async () => {
    await Promise.all([
        loadScript("https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.11.338/pdf.min.js"),
        loadScript("https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.4.18/mammoth.browser.min.js")
    ]);
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.11.338/pdf.worker.min.js`;
};

export const parseFile = (file) => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = async (event) => {
            try {
                if (file.type === 'text/plain') {
                    resolve(event.target.result);
                } else if (file.type === 'application/pdf') {
                    if (typeof window.pdfjsLib === 'undefined') {
                        throw new Error('A biblioteca PDF.js não foi carregada.');
                    }
                    const pdf = await window.pdfjsLib.getDocument(event.target.result).promise;
                    let fullText = '';
                    for (let i = 1; i <= pdf.numPages; i++) {
                        const page = await pdf.getPage(i);
                        const textContent = await page.getTextContent();
                        fullText += textContent.items.map(item => item.str).join(' ');
                    }
                    resolve(fullText);
                } else if (file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
                    if (typeof window.mammoth === 'undefined') {
                        throw new Error('A biblioteca Mammoth.js não foi carregada.');
                    }
                    const result = await window.mammoth.extractRawText({ arrayBuffer: event.target.result });
                    resolve(result.value);
                } else {
                    reject(new Error('Formato de arquivo não suportado. Use .txt, .pdf ou .docx'));
                }
            } catch (err) {
                reject(err);
            }
        };

        reader.onerror = (err) => reject(err);

        if (file.type === 'text/plain') {
            reader.readAsText(file);
        } else {
            reader.readAsArrayBuffer(file);
        }
    });
};