"use client";

import { submitContactForm, type ContactFormSource } from "@/lib/contact";
import { type FormEvent, useCallback, useState } from "react";

type SubmitState = {
  submitted: boolean;
  submitting: boolean;
  error: string | null;
  fieldErrors: Record<string, string>;
};

const initialState: SubmitState = {
  submitted: false,
  submitting: false,
  error: null,
  fieldErrors: {},
};

export function useContactFormSubmit(source: ContactFormSource) {
  const [state, setState] = useState<SubmitState>(initialState);

  const onSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>): Promise<boolean> => {
      event.preventDefault();
      setState((prev) => ({
        ...prev,
        submitting: true,
        error: null,
        fieldErrors: {},
        submitted: false,
      }));

      const result = await submitContactForm(event.currentTarget, source);

      if (result.ok) {
        setState({
          submitted: true,
          submitting: false,
          error: null,
          fieldErrors: {},
        });
        event.currentTarget.reset();
        return true;
      }

      setState({
        submitted: false,
        submitting: false,
        error: result.error,
        fieldErrors: result.fieldErrors ?? {},
      });
      return false;
    },
    [source],
  );

  return { ...state, onSubmit };
}