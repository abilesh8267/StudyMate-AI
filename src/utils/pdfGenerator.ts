import jsPDF from 'jspdf';
import { Question2Mark, Answer16Mark, ImportantPointsData, SmartRevisionData } from '../types';

export const export2MarkAnswersToPDF = (topic: string, subject: string, questions: Question2Mark[]) => {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 40;
  const contentWidth = pageWidth - margin * 2;
  let cursorY = margin;

  // Header Banner
  doc.setFillColor(118, 81, 168); // Deep Purple #7651A8
  doc.rect(margin, cursorY, contentWidth, 50, 'F');
  
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(255, 255, 255);
  doc.text('StudyMate AI - 2-Mark High Yield Exam Answers', margin + 14, cursorY + 28);
  
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.text(`Subject: ${subject || 'General'} | Topic: ${topic} | Exam Revision Kit`, margin + 14, cursorY + 42);
  cursorY += 65;

  questions.forEach((q, idx) => {
    // Check page overflow
    if (cursorY > pageHeight - 80) {
      doc.addPage();
      cursorY = margin;
    }

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(37, 35, 42);
    const qLines = doc.splitTextToSize(`Q${idx + 1}. ${q.question}`, contentWidth);
    doc.text(qLines, margin, cursorY);
    cursorY += qLines.length * 14 + 4;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(60, 58, 65);
    const aLines = doc.splitTextToSize(`Ans: ${q.answer}`, contentWidth - 10);
    doc.text(aLines, margin + 10, cursorY);
    cursorY += aLines.length * 13 + 6;

    if (q.example) {
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(9);
      doc.setTextColor(118, 81, 168);
      const exLines = doc.splitTextToSize(`Example: ${q.example}`, contentWidth - 10);
      doc.text(exLines, margin + 10, cursorY);
      cursorY += exLines.length * 12 + 4;
    }

    if (q.keywords && q.keywords.length > 0) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(92, 158, 117); // Soft Green
      doc.text(`Key Terms: ${q.keywords.join(', ')}`, margin + 10, cursorY);
      cursorY += 14;
    }

    cursorY += 8;
  });

  // Footer
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    doc.text(`StudyMate AI | Page ${i} of ${totalPages}`, pageWidth / 2, pageHeight - 20, { align: 'center' });
  }

  doc.save(`${topic.replace(/[^a-z0-9]/gi, '_')}_2_mark_answers.pdf`);
};

export const export16MarkAnswerToPDF = (topic: string, subject: string, answer: Answer16Mark) => {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 40;
  const contentWidth = pageWidth - margin * 2;
  let cursorY = margin;

  const checkPage = (requiredSpace: number) => {
    if (cursorY + requiredSpace > pageHeight - 50) {
      doc.addPage();
      cursorY = margin;
    }
  };

  // Header Banner
  doc.setFillColor(118, 81, 168);
  doc.rect(margin, cursorY, contentWidth, 54, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(15);
  doc.setTextColor(255, 255, 255);
  doc.text('StudyMate AI - University 16-Mark Model Answer', margin + 14, cursorY + 26);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.text(`Subject: ${subject || 'Engineering/Academic'} | Question: ${answer.question || topic}`, margin + 14, cursorY + 42);
  cursorY += 70;

  const renderSection = (title: string, content: string | string[], isBullets = false) => {
    checkPage(45);
    doc.setFillColor(238, 231, 247); // Soft Lavender
    doc.rect(margin, cursorY, contentWidth, 20, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(118, 81, 168);
    doc.text(title, margin + 8, cursorY + 14);
    cursorY += 28;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(37, 35, 42);

    if (Array.isArray(content)) {
      content.forEach(item => {
        checkPage(24);
        const prefix = isBullets ? '• ' : '';
        const lines = doc.splitTextToSize(`${prefix}${item}`, contentWidth - 14);
        doc.text(lines, margin + 10, cursorY);
        cursorY += lines.length * 13 + 3;
      });
    } else if (content) {
      const lines = doc.splitTextToSize(content, contentWidth - 10);
      lines.forEach((line: string) => {
        checkPage(16);
        doc.text(line, margin + 8, cursorY);
        cursorY += 13;
      });
    }
    cursorY += 10;
  };

  renderSection('1. INTRODUCTION', answer.introduction);
  renderSection('2. FORMAL DEFINITION', answer.definition);

  if (answer.mainHeadings && answer.mainHeadings.length > 0) {
    checkPage(40);
    doc.setFillColor(238, 231, 247);
    doc.rect(margin, cursorY, contentWidth, 20, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(118, 81, 168);
    doc.text('3. MAIN HEADINGS & STRUCTURAL BREAKDOWN', margin + 8, cursorY + 14);
    cursorY += 28;

    answer.mainHeadings.forEach((h, i) => {
      checkPage(35);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(118, 81, 168);
      doc.text(`3.${i + 1} ${h.heading}`, margin + 8, cursorY);
      cursorY += 14;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(40, 40, 40);
      const explLines = doc.splitTextToSize(h.explanation, contentWidth - 14);
      doc.text(explLines, margin + 12, cursorY);
      cursorY += explLines.length * 12 + 4;

      if (h.keyPoints && h.keyPoints.length > 0) {
        h.keyPoints.forEach(kp => {
          checkPage(16);
          const kpLines = doc.splitTextToSize(`- ${kp}`, contentWidth - 20);
          doc.text(kpLines, margin + 18, cursorY);
          cursorY += kpLines.length * 12 + 2;
        });
      }
      cursorY += 6;
    });
  }

  if (answer.detailedExplanation) {
    renderSection('4. DETAILED EXPLANATION', answer.detailedExplanation);
  }

  if (answer.diagramDescription || answer.diagramFlowchart) {
    renderSection('5. RELEVANT DIAGRAM / FLOWCHART', [
      `Exam Blueprint Guide: ${answer.diagramDescription || 'Draw the block schematic as structured below:'}`,
      answer.diagramFlowchart || ''
    ]);
  }

  if (answer.examples && answer.examples.length > 0) {
    renderSection('6. PRACTICAL & INDUSTRY EXAMPLES', answer.examples, true);
  }

  if (answer.advantages && answer.advantages.length > 0) {
    renderSection('7.1 ADVANTAGES', answer.advantages, true);
  }

  if (answer.disadvantages && answer.disadvantages.length > 0) {
    renderSection('7.2 DISADVANTAGES', answer.disadvantages, true);
  }

  renderSection('8. CONCLUSION', answer.conclusion);

  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    doc.text(`StudyMate AI 16-Mark Answer Sheet | Page ${i} of ${totalPages}`, pageWidth / 2, pageHeight - 20, { align: 'center' });
  }

  doc.save(`${topic.replace(/[^a-z0-9]/gi, '_')}_16_mark_answer.pdf`);
};

export const exportImportantPointsToPDF = (topic: string, data: ImportantPointsData) => {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 40;
  const contentWidth = pageWidth - margin * 2;
  let cursorY = margin;

  doc.setFillColor(118, 81, 168);
  doc.rect(margin, cursorY, contentWidth, 48, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(15);
  doc.setTextColor(255, 255, 255);
  doc.text('StudyMate AI - High-Yield Important Points', margin + 14, cursorY + 24);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.text(`Topic: ${topic} | Rapid Revision Sheet`, margin + 14, cursorY + 38);
  cursorY += 60;

  const writeSection = (title: string, items: string[]) => {
    if (!items || items.length === 0) return;
    if (cursorY > pageHeight - 70) {
      doc.addPage();
      cursorY = margin;
    }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(118, 81, 168);
    doc.text(title, margin, cursorY);
    cursorY += 16;

    items.forEach(item => {
      if (cursorY > pageHeight - 40) {
        doc.addPage();
        cursorY = margin;
      }
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.setTextColor(40, 40, 40);
      const lines = doc.splitTextToSize(`• ${item}`, contentWidth - 10);
      doc.text(lines, margin + 8, cursorY);
      cursorY += lines.length * 13 + 3;
    });
    cursorY += 10;
  };

  if (data.shortSummary) {
    writeSection('EXECUTIVE SUMMARY', [data.shortSummary]);
  }
  if (data.keyConcepts) {
    writeSection('CORE KEY CONCEPTS', data.keyConcepts);
  }
  if (data.definitions) {
    writeSection('EXAM DEFINITIONS', data.definitions.map(d => `${d.term}: ${d.definition}`));
  }
  if (data.formulas && data.formulas.length > 0) {
    writeSection('KEY FORMULAS', data.formulas.map(f => `${f.name}: [ ${f.formula} ] - ${f.explanation}`));
  }

  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    doc.text(`StudyMate AI | Important Points | Page ${i} of ${totalPages}`, pageWidth / 2, pageHeight - 20, { align: 'center' });
  }

  doc.save(`${topic.replace(/[^a-z0-9]/gi, '_')}_important_points.pdf`);
};
