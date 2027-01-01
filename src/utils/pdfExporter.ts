import { jsPDF } from 'jspdf';
import type { Act } from '../data/scriptData';
import { getAllScenes } from './scriptHelpers';

export interface PdfExportProgress {
  current: number;
  total: number;
  status: string;
}

interface LoadedImage {
  dataUrl: string;
  width: number;
  height: number;
}

async function loadImageAsDataUrl(url: string): Promise<LoadedImage | null> {
  try {
    const response = await fetch(url);
    if (!response.ok) return null;
    const blob = await response.blob();
    const dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error('Failed to read image blob'));
      reader.readAsDataURL(blob);
    });

    const dims = await new Promise<{ width: number; height: number }>((resolve) => {
      const img = new Image();
      img.onload = () => resolve({ width: img.naturalWidth || 4, height: img.naturalHeight || 3 });
      img.onerror = () => resolve({ width: 4, height: 3 });
      img.src = dataUrl;
    });

    return { dataUrl, ...dims };
  } catch {
    return null;
  }
}

function drawFittedImage(
  doc: jsPDF,
  img: LoadedImage,
  boxX: number,
  boxY: number,
  boxW: number,
  boxH: number
): { x: number; y: number; w: number; h: number } {
  const imgRatio = img.width / img.height;
  const boxRatio = boxW / boxH;
  let w = boxW;
  let h = boxH;
  if (imgRatio > boxRatio) {
    h = boxW / imgRatio;
  } else {
    w = boxH * imgRatio;
  }
  const x = boxX + (boxW - w) / 2;
  const y = boxY + (boxH - h) / 2;
  doc.addImage(img.dataUrl, 'JPEG', x, y, w, h, undefined, 'FAST');
  return { x, y, w, h };
}

function sanitizePdfText(text: string): string {
  // jsPDF core Helvetica handles standard Latin-1 cleanly; replace typographic punctuation safely
  return text
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/…/g, '...')
    .replace(/—/g, ' - ')
    .replace(/–/g, '-');
}

export async function exportBookToPdf(
  acts: Act[],
  coverImageUrl: string,
  onProgress?: (progress: PdfExportProgress) => void
): Promise<void> {
  const allScenes = getAllScenes(acts);
  const totalSteps = allScenes.length + 3; // cover + toc + scenes + back cover

  onProgress?.({ current: 1, total: totalSteps, status: 'Menyiapkan sampul buku…' });

  // A4 Landscape (297mm × 210mm) mimics an open two-page book spread
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const pageW = 297;
  const pageH = 210;
  const ink = [20, 19, 17] as const;
  const muted = [87, 83, 78] as const;
  const accent = [30, 58, 95] as const;
  const brass = [139, 105, 20] as const;
  const paper = [250, 249, 246] as const;
  const surface = [241, 239, 233] as const;

  const paintPageBg = () => {
    doc.setFillColor(...paper);
    doc.rect(0, 0, pageW, pageH, 'F');
  };

  // --- PAGE 1: FRONT COVER ---
  doc.setFillColor(23, 36, 54);
  doc.rect(0, 0, pageW, pageH, 'F');

  // Subtle brass frame border
  doc.setDrawColor(...brass);
  doc.setLineWidth(0.5);
  doc.rect(10, 10, pageW - 20, pageH - 20);
  doc.setLineWidth(0.2);
  doc.rect(12.5, 12.5, pageW - 25, pageH - 25);

  const coverImg = await loadImageAsDataUrl(coverImageUrl);
  if (coverImg) {
    // Draw pristine cover art on right side, zero text overlaid
    doc.setFillColor(18, 28, 42);
    doc.rect(152, 18, 128, 174, 'F');
    drawFittedImage(doc, coverImg, 155, 21, 122, 168);
  }

  doc.setTextColor(214, 192, 134);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.text('EDISI BUKU KOMIK 3D LENGKAP', 24, 52);

  doc.setTextColor(250, 249, 246);
  doc.setFont('times', 'bold');
  doc.setFontSize(34);
  const titleLines = doc.splitTextToSize('Ratu yang Tidak Bertahta', 118);
  doc.text(titleLines, 24, 68);

  doc.setTextColor(214, 192, 134);
  doc.setFont('times', 'italic');
  doc.setFontSize(15);
  const subLines = doc.splitTextToSize('Kisah Punokawan yang Adil dan Bersahaja', 116);
  doc.text(subLines, 24, 104);

  doc.setDrawColor(...brass);
  doc.setLineWidth(0.4);
  doc.line(24, 118, 72, 118);

  doc.setTextColor(224, 221, 214);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  const synopsisLines = doc.splitTextToSize(
    sanitizePdfText(
      'Lima babak naskah asli dan empat babak lanjutan kisah Semar, Gareng, Petruk, dan Bagong dalam ilustrasi 3D. Lengkap tanpa teks menutupi gambar.'
    ),
    114
  );
  doc.text(synopsisLines, 24, 128);

  doc.setTextColor(214, 192, 134);
  doc.setFont('times', 'italic');
  doc.setFontSize(10);
  const epigraph = doc.splitTextToSize(
    sanitizePdfText(
      '"Ratu itu tidak memakai mahkota. Ia memakai kesadaran bahwa setiap orang bisa menjaga orang lain."'
    ),
    114
  );
  doc.text(epigraph, 24, 164);

  doc.setTextColor(186, 182, 174);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text(`${acts.length} Babak  |  ${allScenes.length} Adegan  |  Ilustrasi 3D & Naskah Utuh`, 24, 185);

  // --- PAGE 2: DAFTAR ISI ---
  onProgress?.({ current: 2, total: totalSteps, status: 'Menyusun daftar isi…' });
  doc.addPage();
  paintPageBg();

  doc.setDrawColor(212, 208, 198);
  doc.setLineWidth(0.3);
  doc.line(pageW / 2, 16, pageW / 2, pageH - 16);

  // Left half: Prakata
  doc.setTextColor(...accent);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.text('PRAKATA & CATATAN EDISI', 20, 28);

  doc.setTextColor(...ink);
  doc.setFont('times', 'bold');
  doc.setFontSize(22);
  doc.text('Ratu yang Tidak Bertahta', 20, 40);

  doc.setDrawColor(...brass);
  doc.setLineWidth(0.4);
  doc.line(20, 46, 56, 46);

  doc.setTextColor(...muted);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  const preface = doc.splitTextToSize(
    sanitizePdfText(
      'Buku ini menghimpun kisah lengkap Semar, Gareng, Petruk, dan Bagong dalam dua bagian: lima babak naskah asli (Babak I-V) yang disajikan sesuai teks asli, serta empat babak lanjutan kisah (Babak VI-IX) yang melanjutkan perjalanan mereka di Desa Banyu Kering dan Kampung Teluk Teduh.\n\nSetiap halaman sebelah kiri memuat ilustrasi 3D bersih tanpa teks tumpang tindih, dan halaman sebelah kanan menyajikan dialog serta petunjuk panggung lengkap untuk dinikmati secara perlahan.'
    ),
    114
  );
  doc.text(preface, 20, 56);

  doc.setFillColor(...surface);
  doc.roundedRect(20, 134, 112, 40, 2, 2, 'F');
  doc.setTextColor(...ink);
  doc.setFont('times', 'italic');
  doc.setFontSize(11);
  const quoteLines = doc.splitTextToSize(
    sanitizePdfText(
      '"Aku tidak punya beras untuk dibagikan, tapi aku punya telinga."'
    ),
    98
  );
  doc.text(quoteLines, 27, 149);
  doc.setTextColor(...muted);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text('- Semar, Babak I Adegan 2', 27, 165);

  // Right half: Table of Contents
  doc.setTextColor(...accent);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.text('DAFTAR ISI', 162, 28);

  doc.setTextColor(...ink);
  doc.setFont('times', 'bold');
  doc.setFontSize(20);
  doc.text('Sembilan Babak Perjalanan', 162, 40);

  let tocY = 54;
  let runningPage = 3;
  acts.forEach((act) => {
    doc.setTextColor(...accent);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.text(
      `${act.roman}${act.isContinuation ? '  (Lanjutan)' : '  (Naskah Asli)'}`,
      162,
      tocY
    );

    doc.setTextColor(...ink);
    doc.setFont('times', 'bold');
    doc.setFontSize(11);
    doc.text(sanitizePdfText(act.title), 162, tocY + 5);

    doc.setTextColor(...muted);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.text(`Hal. ${runningPage}`, 276, tocY + 5, { align: 'right' });

    doc.setDrawColor(225, 221, 212);
    doc.setLineWidth(0.2);
    doc.line(162, tocY + 8, 276, tocY + 8);

    tocY += 15;
    runningPage += act.scenes.length;
  });

  doc.setTextColor(...muted);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.text('ii', pageW - 18, pageH - 12, { align: 'right' });

  // --- SCENE SPREADS (ONE SPREAD PER PDF PAGE) ---
  for (let i = 0; i < allScenes.length; i += 1) {
    const { act, scene } = allScenes[i];
    onProgress?.({
      current: i + 3,
      total: totalSteps,
      status: `Menambahkan ${scene.label} (${i + 1}/${allScenes.length})…`,
    });

    doc.addPage();
    paintPageBg();

    // Subtle book fold shadow line down center
    doc.setDrawColor(212, 208, 198);
    doc.setLineWidth(0.35);
    doc.line(pageW / 2, 12, pageW / 2, pageH - 12);

    // LEFT PAGE: Clean 3D illustration mat (zero text overlaid on image)
    doc.setTextColor(...muted);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.text(
      sanitizePdfText(`${act.roman} - ${act.title.toUpperCase()}`),
      18,
      18
    );

    const img = await loadImageAsDataUrl(scene.visual.src);
    doc.setFillColor(23, 22, 20);
    doc.roundedRect(18, 26, 120, 96, 2, 2, 'F');
    if (img) {
      drawFittedImage(doc, img, 19, 27, 118, 94);
    }

    doc.setTextColor(...muted);
    doc.setFont('times', 'italic');
    doc.setFontSize(8.5);
    const captionLines = doc.splitTextToSize(sanitizePdfText(scene.visual.caption), 118);
    doc.text(captionLines, 18, 130);

    // Highlight quotes cleanly BELOW artwork
    let qY = 144;
    scene.visual.highlightBubbles.slice(0, 2).forEach((bubble) => {
      doc.setFillColor(...surface);
      const bText = doc.splitTextToSize(sanitizePdfText(`"${bubble.text}"`), 110);
      const boxH = Math.max(18, 10 + bText.length * 4.2);
      doc.roundedRect(18, qY, 120, boxH, 1.5, 1.5, 'F');
      doc.setTextColor(...accent);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.text(sanitizePdfText(bubble.speaker), 22, qY + 6);
      doc.setTextColor(...ink);
      doc.setFont('times', 'italic');
      doc.setFontSize(9);
      doc.text(bText, 22, qY + 11.5);
      qY += boxH + 4;
    });

    // Left page folio
    doc.setTextColor(...muted);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.text(String(i * 2 + 1), 18, pageH - 12);

    // RIGHT PAGE: Verbatim Dialogue & Narration
    doc.setTextColor(...accent);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.text(
      sanitizePdfText(
        `${scene.label}  |  ${scene.setting}${act.isContinuation ? '  |  Lanjutan Kisah' : ''}`
      ),
      158,
      18
    );

    doc.setTextColor(...ink);
    doc.setFont('times', 'bold');
    doc.setFontSize(17);
    const sceneHeading = doc.splitTextToSize(sanitizePdfText(scene.title), 120);
    doc.text(sceneHeading, 158, 28);

    doc.setDrawColor(...brass);
    doc.setLineWidth(0.35);
    doc.line(158, 33, 186, 33);

    let y = 41;
    const maxY = 190;
    const textW = 119;

    const addOverflowPage = () => {
      doc.setTextColor(...muted);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.text(`${i * 2 + 2}`, pageW - 18, pageH - 12, { align: 'right' });

      doc.addPage();
      paintPageBg();
      doc.setTextColor(...accent);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.text(
        sanitizePdfText(`${scene.label} (lanjutan) - ${scene.title}`),
        20,
        18
      );
      y = 28;
    };

    let overflowed = false;
    for (const entry of scene.entries) {
      const colX = overflowed ? 20 : 158;
      const colW = overflowed ? 255 : textW;

      if (entry.type === 'narration') {
        const isEnd = entry.text.includes('TAMAT') || entry.text.includes('BERSAMBUNG');
        doc.setFont('times', isEnd ? 'bold' : 'italic');
        doc.setFontSize(isEnd ? 11 : 9);
        doc.setTextColor(isEnd ? ink[0] : muted[0], isEnd ? ink[1] : muted[1], isEnd ? ink[2] : muted[2]);
        const lines = doc.splitTextToSize(sanitizePdfText(entry.text), colW);
        if (y + lines.length * 4.1 > maxY) {
          addOverflowPage();
          overflowed = true;
        }
        const drawX = overflowed ? 20 : 158;
        doc.text(lines, drawX, y);
        y += lines.length * 4.1 + 3.2;
      } else {
        const header = entry.stageDirection
          ? `${entry.speaker} (${entry.stageDirection})`
          : entry.speaker;
        const bodyLines = doc.splitTextToSize(sanitizePdfText(entry.text), colW);
        const needed = 4.2 + bodyLines.length * 4.2 + 2.8;
        if (y + needed > maxY) {
          addOverflowPage();
          overflowed = true;
        }
        const drawX = overflowed ? 20 : 158;
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(7.8);
        doc.setTextColor(...accent);
        doc.text(sanitizePdfText(header), drawX, y);
        y += 4;
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9.2);
        doc.setTextColor(...ink);
        const wrappedBody = doc.splitTextToSize(
          sanitizePdfText(entry.text),
          overflowed ? 255 : textW
        );
        doc.text(wrappedBody, drawX, y);
        y += wrappedBody.length * 4.1 + 3;
      }
    }

    doc.setTextColor(...muted);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.text(String(i * 2 + 2), pageW - 18, pageH - 12, { align: 'right' });
  }

  // --- BACK COVER ---
  onProgress?.({ current: totalSteps, total: totalSteps, status: 'Menyelesaikan sampul belakang…' });
  doc.addPage();
  doc.setFillColor(23, 36, 54);
  doc.rect(0, 0, pageW, pageH, 'F');
  doc.setDrawColor(...brass);
  doc.setLineWidth(0.5);
  doc.rect(10, 10, pageW - 20, pageH - 20);

  doc.setTextColor(214, 192, 134);
  doc.setFont('times', 'italic');
  doc.setFontSize(17);
  const closingQuote = doc.splitTextToSize(
    sanitizePdfText(
      '"Harta paling tenang bukanlah istana yang tinggi, melainkan pulang dengan hati ringan dan meninggalkan setiap kampung lebih terang daripada saat kita datang."'
    ),
    190
  );
  doc.text(closingQuote, pageW / 2, 84, { align: 'center' });

  doc.setTextColor(224, 221, 214);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text('Semar  -  Babak IX, Adegan 24', pageW / 2, 114, { align: 'center' });

  doc.setDrawColor(...brass);
  doc.setLineWidth(0.4);
  doc.line(pageW / 2 - 22, 128, pageW / 2 + 22, 128);

  doc.setTextColor(250, 249, 246);
  doc.setFont('times', 'bold');
  doc.setFontSize(16);
  doc.text('Ratu yang Tidak Bertahta', pageW / 2, 144, { align: 'center' });

  doc.setTextColor(186, 182, 174);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text(
    `Edisi Lengkap Komik 3D  |  ${acts.length} Babak  |  ${allScenes.length} Adegan`,
    pageW / 2,
    154,
    { align: 'center' }
  );

  doc.save('Ratu-yang-Tidak-Bertahta-Komik-3D.pdf');
}
