-- Phase 2: Supabase Storage Buckets for future PDF uploads & question images

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES
  (
    'exam-pdfs',
    'exam-pdfs',
    FALSE,
    52428800, -- 50 MB
    ARRAY['application/pdf']
  ),
  (
    'question-images',
    'question-images',
    FALSE,
    10485760, -- 10 MB
    ARRAY['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml']
  )
ON CONFLICT (id) DO NOTHING;

-- Storage RLS Policies
CREATE POLICY "Admins can manage exam PDFs"
  ON storage.objects FOR ALL
  USING (bucket_id = 'exam-pdfs' AND public.is_admin())
  WITH CHECK (bucket_id = 'exam-pdfs' AND public.is_admin());

CREATE POLICY "Admins can manage question images"
  ON storage.objects FOR ALL
  USING (bucket_id = 'question-images' AND public.is_admin())
  WITH CHECK (bucket_id = 'question-images' AND public.is_admin());

CREATE POLICY "Authenticated users can read published question images"
  ON storage.objects FOR SELECT
  USING (
    bucket_id = 'question-images'
    AND (
      public.is_admin()
      OR (
        auth.role() = 'authenticated'
        AND EXISTS (
          SELECT 1
          FROM public.question_images qi
          JOIN public.questions q ON q.id = qi.question_id
          JOIN public.examinations e ON e.id = q.examination_id
          WHERE qi.storage_path = name
            AND e.status = 'published'
        )
      )
    )
  );
