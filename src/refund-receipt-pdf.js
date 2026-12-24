import { jsPDF } from 'jspdf';

const fontFilename = 'noto-sans-regular.ttf';

export async function saveRefundReceiptPdf({ brand, title, totalLabel, refund, details, filename }) {
  const fontResponse = await fetch(`${import.meta.env.BASE_URL}fonts/${fontFilename}`);
  if (!fontResponse.ok) throw new Error('Could not load the receipt font.');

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
  pdf.setTextColor('#17312b');
  pdf.setFontSize(11);
  pdf.text(brand, left, 24);
  pdf.setFontSize(23);
  pdf.text(title, left, 37);

  pdf.setFillColor('#edf3f0');
  pdf.roundedRect(left, 49, right - left, 29, 2, 2, 'F');
  pdf.setFontSize(10);
  pdf.text(totalLabel, left + 6, 58);
  pdf.setFontSize(24);
  pdf.text(refund, left + 6, 70);

  pdf.setFontSize(11);
  pdf.setDrawColor('#d7e3dd');
  let row = 91;
  for (const [label, value] of details) {
    pdf.text(label, left, row);
    pdf.text(value, right, row, { align: 'right' });
    pdf.line(left, row + 4, right, row + 4);
    row += 11;
  }

  pdf.save(filename);
}
