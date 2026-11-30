import { createClient } from "@sanity/client";

export const client = createClient({
  projectId: "selizxs8",
  dataset: "production",
  apiVersion: "2024-01-01",
  useCdn: true,
});

export function fetchGallery() {
  return client.fetch(`*[_type == "galleryItem"] | order(_createdAt desc){
    _id,
    mediaType,
    category,
    caption,
    "image": image.asset->url,
    "video": video.asset->url
  }`);
}