import { Capacitor } from '@capacitor/core';

/**
 * Hands a generated file to the user. In a browser that is a download. In the
 * Android app a WebView can't download a blob, so the file is written to the
 * app's cache and Android's share sheet opens: save to Files or Drive, send it
 * on WhatsApp, or print it.
 */
export function triggerDownload(blob: Blob, filename: string) {
  if (Capacitor.isNativePlatform()) {
    void shareNative(blob, filename);
    return;
  }
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  // Revoke after a tick so Safari has time to start the download
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function shareNative(blob: Blob, filename: string): Promise<void> {
  const [{ Filesystem, Directory }, { Share }, { toast }] = await Promise.all([
    import('@capacitor/filesystem'),
    import('@capacitor/share'),
    import('sonner'),
  ]);
  try {
    const { uri } = await Filesystem.writeFile({
      path: filename,
      data: await blobToBase64(blob),
      directory: Directory.Cache,
    });
    await Share.share({ title: filename, files: [uri], dialogTitle: 'Save or share the PDF' });
  } catch (err) {
    // Closing the share sheet without choosing anything is not an error.
    const msg = err instanceof Error ? err.message : String(err);
    if (/cancel/i.test(msg)) return;
    toast.error(`Couldn't share the file: ${msg}`);
  }
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result).split(',')[1] ?? '');
    r.onerror = () => reject(r.error);
    r.readAsDataURL(blob);
  });
}

export function safeFilename(input: string, fallback = 'printready'): string {
  const cleaned = (input || fallback)
    .replace(/[^\w\s.-]/g, '')
    .replace(/\s+/g, '-')
    .slice(0, 80);
  return cleaned || fallback;
}
