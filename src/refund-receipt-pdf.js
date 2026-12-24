import { jsPDF } from 'jspdf';

const fontFilename = 'noto-sans-regular.ttf';

export async function saveRefundReceiptPdf({ brand, title, logo, stampLines, totalLabel, refund, details, notes }) {
  const [fontResponse, logoResponse] = await Promise.all([
    fetch(`${import.meta.env.BASE_URL}fonts/${fontFilename}`),
    fetch(logo),
  ]);
  if (!fontResponse.ok || !logoResponse.ok) throw new Error('Could not load the receipt assets.');

  const bytes = new Uint8Array(await fontResponse.arrayBuffer());
  let fontData = '';
  const chunkSize = 32_768;
  for (let offset = 0; offset < bytes.length; offset += chunkSize) {
    fontData += String.fromCharCode(...bytes.subarray(offset, offset + chunkSize));
  }

  const pdf = new jsPDF({ format: 'a4', compress: true, putOnlyUsedFonts: true });
  pdf.addFileToVFS(fontFilename, fontData);
  pdf.addFont(fontFilename, 'NotoSans', 'normal');
  pdf.setFont('NotoSans');
  pdf.setProperties({ title, author: brand });

  const left = 20;
  const right = pdf.internal.pageSize.getWidth() - left;
  pdf.addImage(new Uint8Array(await logoResponse.arrayBuffer()), 'PNG', left, 15, 13, 13);
  pdf.setTextColor('#17312b');
  pdf.setFontSize(11);
  pdf.text(brand, left + 16, 24);
  pdf.setFontSize(23);
  pdf.text(title, left, 37);

  const stampX = right - 16;
  pdf.setDrawColor('#a4262c');
  pdf.setTextColor('#a4262c');
  pdf.setLineWidth(.45);
  pdf.circle(stampX, 29, 14);
  pdf.circle(stampX, 29, 12.6);
  pdf.setFontSize(9);
  pdf.text(stampLines.map((line) => line.toLocaleUpperCase('vi-VN')), stampX, 28, { align: 'center' });
  pdf.setTextColor('#17312b');

  pdf.setFillColor('#edf3f0');
  pdf.roundedRect(left, 49, right - left, 29, 2, 2, 'F');
  pdf.setFontSize(10);
  pdf.text(totalLabel, left + 6, 58);
  pdf.setFontSize(24);
  pdf.text(refund, left + 6, 70);

  pdf.setFontSize(11);
  pdf.setDrawColor('#d7e3dd');
  pdf.setLineWidth(.2);
  let row = 91;
  for (const [label, value] of details) {
    pdf.text(label, left, row);
    pdf.text(value, right, row, { align: 'right' });
    pdf.line(left, row + 4, right, row + 4);
    row += 11;
  }

  for (const [label, value] of notes) {
    if (row > 263) {
      pdf.addPage();
      row = 22;
    }
    pdf.text(label, left, row);
    row += 6;
    const lines = pdf.splitTextToSize(value, right - left);
    for (const line of lines) {
      if (row > 273) {
        pdf.addPage();
        row = 22;
      }
      pdf.text(line, left, row);
      row += 5.5;
    }
    row += 5;
  }

  pdf.save('hoa-don-hoan-tien.pdf');
}
