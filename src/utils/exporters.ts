import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import {
  Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType,
} from 'docx';
import { saveAs } from 'file-saver';
import type { InvoiceData, PastelColor } from '@/types';
import { formatIDR, formatDateID, CLINIC_NAME, CLINIC_TAGLINE } from '@/types';

export interface ExportContext {
  element: HTMLElement;
  data: InvoiceData;
  color: PastelColor;
  invoiceNumber: string;
  clientFileName: string;
}

async function captureCanvas(element: HTMLElement): Promise<HTMLCanvasElement> {
  // Wait for images to finish loading so they aren't blank in exports
  const imgs = Array.from(element.querySelectorAll('img'));
  await Promise.all(
    imgs.map((img) => {
      if (img.complete && img.naturalWidth > 0) return Promise.resolve();
      return new Promise<void>((resolve) => {
        img.onload = () => resolve();
        img.onerror = () => resolve();
        setTimeout(resolve, 1500);
      });
    })
  );

  const options = {
    scale: 2,
    useCORS: true,
    backgroundColor: '#ffffff',
    logging: false,
  } as unknown as Parameters<typeof html2canvas>[1];
  const canvas = await html2canvas(element, options);
  return canvas;
}

export async function exportPNG(ctx: ExportContext): Promise<void> {
  const canvas = await captureCanvas(ctx.element);
  canvas.toBlob((blob) => {
    if (blob) saveAs(blob, `${ctx.clientFileName}.png`);
  }, 'image/png');
}

export async function exportJPG(ctx: ExportContext): Promise<void> {
  const canvas = await captureCanvas(ctx.element);
  canvas.toBlob(
    (blob) => {
      if (blob) saveAs(blob, `${ctx.clientFileName}.jpg`);
    },
    'image/jpeg',
    0.92
  );
}

export async function exportPDF(ctx: ExportContext): Promise<void> {
  const canvas = await captureCanvas(ctx.element);
  const imgData = canvas.toDataURL('image/jpeg', 0.92);
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const imgRatio = canvas.height / canvas.width;
  const renderWidth = pageWidth;
  const renderHeight = renderWidth * imgRatio;

  if (renderHeight <= pageHeight) {
    pdf.addImage(imgData, 'JPEG', 0, 0, renderWidth, renderHeight);
  } else {
    // Multi-page handling
    let remaining = renderHeight;
    let position = 0;
    pdf.addImage(imgData, 'JPEG', 0, position, renderWidth, renderHeight);
    remaining -= pageHeight;
    while (remaining > 0) {
      position -= pageHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'JPEG', 0, position, renderWidth, renderHeight);
      remaining -= pageHeight;
    }
  }

  pdf.save(`${ctx.clientFileName}.pdf`);
}

export async function exportWord(ctx: ExportContext): Promise<void> {
  const { data, color, invoiceNumber } = ctx;

  const headingColor = color.accentText.replace('#', '');

  const children: Paragraph[] = [
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      alignment: AlignmentType.CENTER,
      children: [new TextRun({ text: CLINIC_NAME, bold: true, color: headingColor, size: 32 })],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [new TextRun({ text: CLINIC_TAGLINE, italics: true, color: headingColor, size: 18 })],
    }),
    new Paragraph({ children: [new TextRun({ text: '' })] }),
    new Paragraph({
      alignment: AlignmentType.RIGHT,
      children: [new TextRun({ text: `Invoice No. ${invoiceNumber}`, size: 18, color: '888888' })],
    }),
    new Paragraph({ children: [new TextRun({ text: '' })] }),
    new Paragraph({
      children: [
        new TextRun({ text: 'Nama Klien: ', bold: true, size: 20 }),
        new TextRun({ text: data.name || '-', size: 20 }),
      ],
    }),
    new Paragraph({
      children: [
        new TextRun({ text: 'Tanggal Treatment: ', bold: true, size: 20 }),
        new TextRun({ text: formatDateID(data.date), size: 20 }),
      ],
    }),
    new Paragraph({ children: [new TextRun({ text: '' })] }),
    new Paragraph({
      children: [new TextRun({ text: 'Treatment yang Diambil:', bold: true, size: 20 })],
    }),
    ...data.treatments.map(
      (t, i) =>
        new Paragraph({
          children: [
            new TextRun({ text: `${i + 1}. ${t.name || `Treatment ${i + 1}`}`, size: 20 }),
            t.price > 0
              ? new TextRun({ text: `   —   ${formatIDR(t.price)}`, size: 20 })
              : new TextRun({ text: '' }),
          ],
        })
    ),
    new Paragraph({ children: [new TextRun({ text: '' })] }),
    new Paragraph({
      alignment: AlignmentType.RIGHT,
      children: [
        new TextRun({ text: 'Total: ', bold: true, size: 24, color: headingColor }),
        new TextRun({ text: formatIDR(data.total), bold: true, size: 24, color: headingColor }),
      ],
    }),
  ];

  if (data.notes) {
    children.push(
      new Paragraph({ children: [new TextRun({ text: '' })] }),
      new Paragraph({
        children: [
          new TextRun({ text: 'Catatan: ', italics: true, size: 18 }),
          new TextRun({ text: data.notes, italics: true, size: 18 }),
        ],
      })
    );
  }

  children.push(
    new Paragraph({ children: [new TextRun({ text: '' })] }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [
        new TextRun({
          text: `Terima kasih telah mempercayakan perawatan Anda kepada ${CLINIC_NAME}.`,
          italics: true,
          size: 18,
          color: headingColor,
        }),
      ],
    })
  );

  const doc = new Document({
    sections: [{ children }],
  });

  const blob = await Packer.toBlob(doc);
  saveAs(blob, `${ctx.clientFileName}.docx`);
}

export function buildWhatsAppMessage(data: InvoiceData, invoiceNumber: string): string {
  const treatmentLines = data.treatments.length
    ? data.treatments
        .map((t, i) => `${i + 1}. ${t.name || `Treatment ${i + 1}`}${t.price > 0 ? ` — ${formatIDR(t.price)}` : ''}`)
        .join('\n')
    : '-';

  return (
    `*${CLINIC_NAME} — Invoice*\n` +
    `No: ${invoiceNumber}\n` +
    `Tanggal: ${formatDateID(data.date)}\n\n` +
    `Nama: ${data.name || '-'}\n` +
    `Treatment:\n${treatmentLines}\n\n` +
    `*Total: ${formatIDR(data.total)}*\n\n` +
    (data.notes ? `Catatan: ${data.notes}\n\n` : '') +
    `Terima kasih telah mempercayakan perawatan Anda kepada kami.`
  );
}

export function shareToWhatsApp(data: InvoiceData, invoiceNumber: string): void {
  const message = buildWhatsAppMessage(data, invoiceNumber);
  const encoded = encodeURIComponent(message);
  // wa.me opens WhatsApp; no number prefilled so user picks recipient in WA
  window.open(`https://wa.me/?text=${encoded}`, '_blank', 'noopener,noreferrer');
}
