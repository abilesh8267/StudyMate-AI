import * as pdfjsLib from 'pdfjs-dist';

// Configure pdfjs worker dynamically
if (typeof window !== 'undefined') {
  try {
    pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`;
  } catch (err) {
    console.warn('PDF Worker assignment fallback:', err);
  }
}

export const extractTextFromPdf = async (file: File): Promise<string> => {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
    const pdf = await loadingTask.promise;
    
    let fullText = '';
    const numPages = Math.min(pdf.numPages, 40); // Read up to 40 pages of notes

    for (let i = 1; i <= numPages; i++) {
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();
      const pageText = textContent.items
        .map((item: any) => ('str' in item ? item.str : ''))
        .join(' ');
      fullText += `\n--- Page ${i} ---\n` + pageText;
    }

    if (!fullText.trim()) {
      throw new Error('No readable text found in the PDF. It may be scanned images.');
    }

    return fullText.trim();
  } catch (error: any) {
    console.error('Error extracting text from PDF:', error);
    // If pdfjs fails due to worker sandboxing, try reading file as text fallback for txt/doc/pdf
    const textFallback = await file.text().catch(() => '');
    if (textFallback && textFallback.length > 50) {
      return textFallback;
    }
    throw new Error(error.message || 'Could not parse text from this PDF. Please check the file or paste content directly.');
  }
};
