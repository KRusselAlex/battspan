import { getDocumentAsync } from 'expo-document-picker';
import { File } from 'expo-file-system';

/** Opens the iOS file picker. Returns null if the user cancels. Throws if the file is unreadable. */
export async function pickTextFile(): Promise<string | null> {
  // Any type: iOS adds endings such as ".ips.ca.synced", which have no registered type.
  const result = await getDocumentAsync({ type: '*/*', copyToCacheDirectory: true });
  if (result.canceled) return null;

  const copy = new File(result.assets[0].uri);
  try {
    return await copy.text();
  } finally {
    // The copy holds private data that we do not keep.
    copy.delete();
  }
}
