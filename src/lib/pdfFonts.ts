import type jsPDF from 'jspdf';

let fontData: Promise<[string, string]> | undefined;

async function loadFont(path: string): Promise<string> {
  const response = await fetch(path);
  if (!response.ok) throw new Error('Unable to load invoice font');
  const bytes = new Uint8Array(await response.arrayBuffer());
  let binary = '';
  for (let offset = 0; offset < bytes.length; offset += 8192) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + 8192));
  }
  return btoa(binary);
}

export async function registerInvoiceFonts(doc: jsPDF): Promise<void> {
  if (!fontData) {
    fontData = Promise.all([
      loadFont('/fonts/NotoSans-Regular.ttf'),
      loadFont('/fonts/NotoSans-Bold.ttf'),
    ]).catch(error => {
      fontData = undefined;
      throw error;
    });
  }
  const [regular, bold] = await fontData;
  doc.addFileToVFS('NotoSans-Regular.ttf', regular);
  doc.addFont('NotoSans-Regular.ttf', 'NotoSans', 'normal');
  doc.addFileToVFS('NotoSans-Bold.ttf', bold);
  doc.addFont('NotoSans-Bold.ttf', 'NotoSans', 'bold');
  doc.setFont('NotoSans', 'normal');
}