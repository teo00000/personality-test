--
-- PostgreSQL database dump
--


-- Dumped from database version 17.11
-- Dumped by pg_dump version 19.0

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: public; Type: SCHEMA; Schema: -; Owner: -
--



--
-- Name: SCHEMA public; Type: COMMENT; Schema: -; Owner: -
--

COMMENT ON SCHEMA public IS 'standard public schema';


--
-- Name: rls_auto_enable(); Type: FUNCTION; Schema: public; Owner: -
--

CREATE FUNCTION public.rls_auto_enable() RETURNS event_trigger
    LANGUAGE plpgsql SECURITY DEFINER
    SET search_path TO 'pg_catalog'
    AS $$
DECLARE
  cmd record;
  tbl name;
BEGIN
  FOR cmd IN
    SELECT *
    FROM pg_event_trigger_ddl_commands()
    WHERE command_tag IN ('CREATE TABLE', 'CREATE TABLE AS', 'SELECT INTO')
      AND object_type IN ('table','partitioned table')
  LOOP
     IF cmd.schema_name IS NOT NULL AND cmd.schema_name IN ('public') AND cmd.schema_name NOT IN ('pg_catalog','information_schema') AND cmd.schema_name NOT LIKE 'pg_toast%' AND cmd.schema_name NOT LIKE 'pg_temp%' THEN
      BEGIN
        SELECT c.relname INTO tbl FROM pg_catalog.pg_class c WHERE c.oid = cmd.objid;
        EXECUTE format('alter table if exists %I.%I enable row level security', cmd.schema_name, tbl);
        RAISE LOG 'rls_auto_enable: enabled RLS on %', cmd.object_identity;
      EXCEPTION
        WHEN OTHERS THEN
          RAISE LOG 'rls_auto_enable: failed to enable RLS on %', cmd.object_identity;
      END;
     ELSE
        RAISE LOG 'rls_auto_enable: skip % (either system schema or not in enforced list: %.)', cmd.object_identity, cmd.schema_name;
     END IF;
  END LOOP;
END;
$$;


--
-- Name: update_answered_at(); Type: FUNCTION; Schema: public; Owner: -
--

CREATE FUNCTION public.update_answered_at() RETURNS trigger
    LANGUAGE plpgsql
    AS $$
BEGIN
    NEW.answered_at = NOW();
    RETURN NEW;
END;
$$;


--
-- Name: update_updated_at(); Type: FUNCTION; Schema: public; Owner: -
--

CREATE FUNCTION public.update_updated_at() RETURNS trigger
    LANGUAGE plpgsql
    AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$;


SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: answer_options; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.answer_options (
    id bigint NOT NULL,
    question_id bigint NOT NULL,
    text text NOT NULL,
    score integer NOT NULL,
    "position" integer NOT NULL,
    CONSTRAINT answer_options_score_check CHECK (((score >= 1) AND (score <= 5)))
);


--
-- Name: answer_options_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

ALTER TABLE public.answer_options ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME public.answer_options_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: questions; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.questions (
    id bigint NOT NULL,
    text text NOT NULL,
    "position" integer NOT NULL,
    is_active boolean DEFAULT true NOT NULL
);


--
-- Name: questions_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

ALTER TABLE public.questions ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME public.questions_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: test_submissions; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.test_submissions (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid,
    status text DEFAULT 'in_progress'::text NOT NULL,
    last_question_position integer DEFAULT 1 NOT NULL,
    payment_status text DEFAULT 'pending'::text NOT NULL,
    payment_reference text,
    result_type text,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    completed_at timestamp with time zone,
    paid_at timestamp with time zone,
    CONSTRAINT last_question_position_max_check CHECK ((last_question_position <= 52)),
    CONSTRAINT test_submissions_last_question_position_check CHECK ((last_question_position >= 1)),
    CONSTRAINT test_submissions_payment_status_check CHECK ((payment_status = ANY (ARRAY['pending'::text, 'paid'::text, 'failed'::text, 'refunded'::text]))),
    CONSTRAINT test_submissions_status_check CHECK ((status = ANY (ARRAY['in_progress'::text, 'completed'::text, 'abandoned'::text])))
);


--
-- Name: user_responses; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.user_responses (
    id bigint NOT NULL,
    submission_id uuid NOT NULL,
    question_id bigint NOT NULL,
    answer_option_id bigint NOT NULL,
    answer_text text,
    answered_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: user_responses_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

ALTER TABLE public.user_responses ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME public.user_responses_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: answer_options answer_options_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.answer_options
    ADD CONSTRAINT answer_options_pkey PRIMARY KEY (id);


--
-- Name: answer_options answer_options_question_id_id_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.answer_options
    ADD CONSTRAINT answer_options_question_id_id_key UNIQUE (question_id, id);


--
-- Name: answer_options answer_options_question_id_position_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.answer_options
    ADD CONSTRAINT answer_options_question_id_position_key UNIQUE (question_id, "position");


--
-- Name: questions questions_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.questions
    ADD CONSTRAINT questions_pkey PRIMARY KEY (id);


--
-- Name: questions questions_position_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.questions
    ADD CONSTRAINT questions_position_key UNIQUE ("position");


--
-- Name: test_submissions test_submissions_payment_reference_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.test_submissions
    ADD CONSTRAINT test_submissions_payment_reference_key UNIQUE (payment_reference);


--
-- Name: test_submissions test_submissions_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.test_submissions
    ADD CONSTRAINT test_submissions_pkey PRIMARY KEY (id);


--
-- Name: user_responses unique_submission_question; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.user_responses
    ADD CONSTRAINT unique_submission_question UNIQUE (submission_id, question_id);


--
-- Name: user_responses user_responses_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.user_responses
    ADD CONSTRAINT user_responses_pkey PRIMARY KEY (id);


--
-- Name: answer_options_question_id_score_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX answer_options_question_id_score_key ON public.answer_options USING btree (question_id, score) WHERE (question_id <> ALL (ARRAY[(14)::bigint, (27)::bigint, (40)::bigint, (53)::bigint]));


--
-- Name: idx_test_submissions_user_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_test_submissions_user_id ON public.test_submissions USING btree (user_id);


--
-- Name: idx_user_responses_question_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_user_responses_question_id ON public.user_responses USING btree (question_id);


--
-- Name: idx_user_responses_submission_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_user_responses_submission_id ON public.user_responses USING btree (submission_id);


--
-- Name: test_submissions set_test_submissions_updated_at; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER set_test_submissions_updated_at BEFORE UPDATE ON public.test_submissions FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();


--
-- Name: user_responses set_user_responses_answered_at; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER set_user_responses_answered_at BEFORE UPDATE ON public.user_responses FOR EACH ROW EXECUTE FUNCTION public.update_answered_at();


--
-- Name: answer_options answer_options_question_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.answer_options
    ADD CONSTRAINT answer_options_question_id_fkey FOREIGN KEY (question_id) REFERENCES public.questions(id) ON DELETE RESTRICT;


--
-- Name: test_submissions test_submissions_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.test_submissions
    ADD CONSTRAINT test_submissions_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE SET NULL;


--
-- Name: user_responses user_responses_answer_option_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.user_responses
    ADD CONSTRAINT user_responses_answer_option_id_fkey FOREIGN KEY (answer_option_id) REFERENCES public.answer_options(id) ON DELETE RESTRICT;


--
-- Name: user_responses user_responses_question_answer_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.user_responses
    ADD CONSTRAINT user_responses_question_answer_fkey FOREIGN KEY (question_id, answer_option_id) REFERENCES public.answer_options(question_id, id);


--
-- Name: user_responses user_responses_question_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.user_responses
    ADD CONSTRAINT user_responses_question_id_fkey FOREIGN KEY (question_id) REFERENCES public.questions(id) ON DELETE RESTRICT;


--
-- Name: user_responses user_responses_submission_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.user_responses
    ADD CONSTRAINT user_responses_submission_id_fkey FOREIGN KEY (submission_id) REFERENCES public.test_submissions(id) ON DELETE RESTRICT;


--
-- Name: questions Public can read active questions; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Public can read active questions" ON public.questions FOR SELECT TO authenticated, anon USING ((is_active = true));


--
-- Name: answer_options Public can read options for active questions; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Public can read options for active questions" ON public.answer_options FOR SELECT TO authenticated, anon USING ((EXISTS ( SELECT 1
   FROM public.questions
  WHERE ((questions.id = answer_options.question_id) AND (questions.is_active = true)))));


--
-- Name: answer_options; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.answer_options ENABLE ROW LEVEL SECURITY;

--
-- Name: questions; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.questions ENABLE ROW LEVEL SECURITY;

--
-- Name: test_submissions; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.test_submissions ENABLE ROW LEVEL SECURITY;

--
-- Name: user_responses; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.user_responses ENABLE ROW LEVEL SECURITY;

--
-- PostgreSQL database dump complete
--

--
-- Event trigger: enable RLS automatically on new public tables
--

CREATE EVENT TRIGGER ensure_rls ON ddl_command_end
    WHEN TAG IN ('CREATE TABLE', 'CREATE TABLE AS', 'SELECT INTO')
    EXECUTE FUNCTION public.rls_auto_enable();
