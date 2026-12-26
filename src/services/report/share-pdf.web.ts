/** Browsers make the PDF themselves, from their print window. */
export async function sharePdf(html: string, name: string): Promise<void> {
  const frame = document.createElement('iframe');
  frame.style.display = 'none';
  frame.title = name;
  frame.srcdoc = html;
  await new Promise((resolve) => {
    frame.onload = resolve;
    document.body.append(frame);
  });
  frame.contentWindow?.print();
}
