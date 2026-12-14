import { createClient } from "@/lib/supabase/server";

export const STORAGE_BUCKETS = {
  EXAM_PDFS: "exam-pdfs",
  QUESTION_IMAGES: "question-images",
} as const;

/**
 * Generates a short-lived signed URL for private storage objects (PDFs / question images).
 */
export async function createSignedStorageUrl(
  bucket: (typeof STORAGE_BUCKETS)[keyof typeof STORAGE_BUCKETS],
  path: string,
  expiresInSeconds = 300
) {
  const supabase = await createClient();
  const { data, error } = await supabase.storage
    .from(bucket)
    .createSignedUrl(path, expiresInSeconds);

  if (error) {
    throw new Error(`Failed to create signed URL: ${error.message}`);
  }

  return data.signedUrl;
}
