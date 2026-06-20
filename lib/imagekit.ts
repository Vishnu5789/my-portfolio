import ImageKit, { toFile } from "@imagekit/nodejs";

let client: ImageKit | null = null;

export function isImageKitConfigured(): boolean {
  return Boolean(process.env.IMAGEKIT_PRIVATE_KEY);
}

function getImageKitClient(): ImageKit {
  if (!isImageKitConfigured()) {
    throw new Error("ImageKit is not configured");
  }

  if (!client) {
    client = new ImageKit({
      privateKey: process.env.IMAGEKIT_PRIVATE_KEY!,
    });
  }

  return client;
}

export async function uploadToImageKit(
  buffer: Buffer,
  fileName: string,
  folder = "portfolio"
) {
  const ik = getImageKitClient();
  const file = await toFile(buffer, fileName);

  const response = await ik.files.upload({
    file,
    fileName,
    folder: `/${folder.replace(/^\/+/, "")}`,
    useUniqueFileName: true,
  });

  if (!response.url) {
    throw new Error("ImageKit upload did not return a URL");
  }

  return {
    url: response.url,
    fileId: response.fileId ?? "",
    thumbnailUrl: response.thumbnailUrl ?? response.url,
  };
}
