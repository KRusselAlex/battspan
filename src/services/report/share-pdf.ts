import { File } from 'expo-file-system';
import { printToFileAsync } from 'expo-print';
import { shareAsync } from 'expo-sharing';

const MARGIN = 40;

/** Makes a PDF on the phone and opens the iOS share sheet. The user chooses where it goes. */
export async function sharePdf(html: string, name: string): Promise<void> {
  const { uri } = await printToFileAsync({
    html,
    // A4 in points.
    width: 595,
    height: 842,
    margins: { top: MARGIN, right: MARGIN, bottom: MARGIN, left: MARGIN },
  });
  const pdf = new File(uri);
  try {
    // Renaming fails if a copy from an interrupted export is still there.
    const leftover = new File(pdf.parentDirectory, name);
    if (leftover.exists) leftover.delete();
    // The share sheet shows this name.
    pdf.rename(name);
    await shareAsync(pdf.uri, { UTI: 'com.adobe.pdf', mimeType: 'application/pdf' });
  } finally {
    // The copy the user saved or sent is separate.
    if (pdf.exists) pdf.delete();
  }
}
