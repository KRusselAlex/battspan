import { getDocumentAsync } from 'expo-document-picker';

export async function pickTextFile(): Promise<string | null> {
  const result = await getDocumentAsync({ type: '*/*', base64: false });
  return result.canceled ? null : ((await result.assets[0].file?.text()) ?? null);
}
