const cache = new Map<string, Promise<Blob>>();

/** Fetches the file once and keeps it ready, so the click can save it straight away. */
export function prepareFile(url: string): Promise<Blob> {
  let pending = cache.get(url);
  if (!pending) {
    pending = fetch(url).then((response) => {
      if (!response.ok) throw new Error(`File request failed: ${response.status}`);
      return response.blob();
    });
    pending.catch(() => cache.delete(url));
    cache.set(url, pending);
  }
  return pending;
}

function saveBlob(blob: Blob, filename: string) {
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = objectUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(objectUrl), 30_000);
}

/** Saves the file to the visitor's device; falls back to opening it when it cannot be fetched. */
export async function downloadFile(url: string, filename: string) {
  try {
    saveBlob(await prepareFile(url), filename);
  } catch {
    window.location.assign(url);
  }
}
