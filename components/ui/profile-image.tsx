import Image, { type ImageProps } from "next/image";
import { isGoogleDriveUrl, resolveImageUrl } from "@/lib/utils";

type ProfileImageProps = Omit<ImageProps, "src"> & { src: string };

export function ProfileImage({ src, ...props }: ProfileImageProps) {
  return (
    <Image
      src={resolveImageUrl(src)}
      unoptimized={isGoogleDriveUrl(src)}
      {...props}
    />
  );
}
