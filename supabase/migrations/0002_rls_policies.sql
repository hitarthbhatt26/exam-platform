-- Phase 2: Row Level Security (RLS) & Role-Based Access Policies

-- Security-definer helper to check admin role without RLS recursion
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.profiles
    WHERE id = auth.uid()
      AND role = 'admin'
      AND is_active = TRUE
  );
$$;

-- Enable RLS on every table
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.examinations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exam_sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.question_options ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.question_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.answer_keys ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exam_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_responses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.question_activity ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exam_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.performance_reports ENABLE ROW LEVEL SECURITY;

-- 1. profiles
CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id OR public.is_admin());

CREATE POLICY "Users can update own non-privileged profile fields"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id OR public.is_admin())
  WITH CHECK (
    public.is_admin()
    OR (
      auth.uid() = id
      AND role = (SELECT p.role FROM public.profiles p WHERE p.id = auth.uid())
      AND is_active = (SELECT p.is_active FROM public.profiles p WHERE p.id = auth.uid())
    )
  );

-- 2. examinations
CREATE POLICY "Students can view published or scheduled examinations"
  ON public.examinations FOR SELECT
  USING (status IN ('published', 'scheduled') OR public.is_admin());

CREATE POLICY "Admins manage examinations"
  ON public.examinations FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- 3. exam_sections
CREATE POLICY "Students can view sections of published examinations"
  ON public.exam_sections FOR SELECT
  USING (
    public.is_admin()
    OR EXISTS (
      SELECT 1 FROM public.examinations e
      WHERE e.id = examination_id AND e.status IN ('published', 'scheduled')
    )
  );

CREATE POLICY "Admins manage exam sections"
  ON public.exam_sections FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- 4. questions
CREATE POLICY "Students can view questions of published examinations"
  ON public.questions FOR SELECT
  USING (
    public.is_admin()
    OR EXISTS (
      SELECT 1 FROM public.examinations e
      WHERE e.id = examination_id AND e.status = 'published'
    )
  );

CREATE POLICY "Admins manage questions"
  ON public.questions FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- 5. question_options
CREATE POLICY "Students can view options of accessible questions"
  ON public.question_options FOR SELECT
  USING (
    public.is_admin()
    OR EXISTS (
      SELECT 1 FROM public.questions q
      JOIN public.examinations e ON e.id = q.examination_id
      WHERE q.id = question_id AND e.status = 'published'
    )
  );

CREATE POLICY "Admins manage question options"
  ON public.question_options FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- 6. question_images
CREATE POLICY "Students can view images of accessible questions"
  ON public.question_images FOR SELECT
  USING (
    public.is_admin()
    OR EXISTS (
      SELECT 1 FROM public.questions q
      JOIN public.examinations e ON e.id = q.examination_id
      WHERE q.id = question_id AND e.status = 'published'
    )
  );

CREATE POLICY "Admins manage question images"
  ON public.question_images FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- 7. answer_keys (Admins only; students only see answers after evaluation via server/results)
CREATE POLICY "Only admins can access answer keys directly"
  ON public.answer_keys FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- 8. exam_attempts
CREATE POLICY "Students can view own exam attempts"
  ON public.exam_attempts FOR SELECT
  USING (student_id = auth.uid() OR public.is_admin());

CREATE POLICY "Students can create own exam attempts"
  ON public.exam_attempts FOR INSERT
  WITH CHECK (student_id = auth.uid());

CREATE POLICY "Students can update own in-progress attempts"
  ON public.exam_attempts FOR UPDATE
  USING ((student_id = auth.uid() AND status = 'in_progress') OR public.is_admin())
  WITH CHECK (student_id = auth.uid() OR public.is_admin());

-- 9. student_responses
CREATE POLICY "Students can view own responses"
  ON public.student_responses FOR SELECT
  USING (
    public.is_admin()
    OR EXISTS (
      SELECT 1 FROM public.exam_attempts a
      WHERE a.id = attempt_id AND a.student_id = auth.uid()
    )
  );

CREATE POLICY "Students can upsert responses on own in-progress attempts"
  ON public.student_responses FOR ALL
  USING (
    public.is_admin()
    OR EXISTS (
      SELECT 1 FROM public.exam_attempts a
      WHERE a.id = attempt_id
        AND a.student_id = auth.uid()
        AND a.status = 'in_progress'
    )
  )
  WITH CHECK (
    public.is_admin()
    OR EXISTS (
      SELECT 1 FROM public.exam_attempts a
      WHERE a.id = attempt_id
        AND a.student_id = auth.uid()
        AND a.status = 'in_progress'
    )
  );

-- 10. question_activity
CREATE POLICY "Students can view and log own question activity"
  ON public.question_activity FOR SELECT
  USING (student_id = auth.uid() OR public.is_admin());

CREATE POLICY "Students can insert own question activity"
  ON public.question_activity FOR INSERT
  WITH CHECK (student_id = auth.uid());

-- 11. exam_results
CREATE POLICY "Students can view own exam results"
  ON public.exam_results FOR SELECT
  USING (student_id = auth.uid() OR public.is_admin());

CREATE POLICY "Admins manage exam results"
  ON public.exam_results FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- 12. performance_reports
CREATE POLICY "Students can view own performance reports"
  ON public.performance_reports FOR SELECT
  USING (student_id = auth.uid() OR public.is_admin());

CREATE POLICY "Admins manage performance reports"
  ON public.performance_reports FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());
