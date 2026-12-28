"use client";

import {
  useActionState,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { requestDemo } from "./email-form.actions";
import type { EmailFormState } from "./email-form.types";
import { validateWorkEmail } from "./email-form.utils";

async function submit(previous: EmailFormState, formData: FormData) {
  try {
    return await requestDemo(previous, formData);
  } catch {
    // The request never reached the server, e.g. the visitor is offline.
    return { status: "failed" } satisfies EmailFormState;
  }
}

export function useEmailForm() {
  const [email, setEmail] = useState("");
  const [clientError, setClientError] = useState<string>();
  const [hasEdited, setHasEdited] = useState(false);
  const [state, formAction, isPending] = useActionState(submit, {
    status: "idle",
  });

  function onChange(event: ChangeEvent<HTMLInputElement>) {
    setEmail(event.target.value);
    setClientError(undefined);
    setHasEdited(true);
  }

  function onSubmit(event: FormEvent) {
    const error = validateWorkEmail(email);
    setClientError(error);
    setHasEdited(false);
    if (error) event.preventDefault();
  }

  // Messages from the last submit go away as soon as the visitor types.
  const showResult = !hasEdited && !isPending && !clientError;

  return {
    email,
    onChange,
    onSubmit,
    formAction,
    isPending,
    isSent: state.status === "sent",
    hasFailed: showResult && state.status === "failed",
    error: clientError ?? (showResult ? state.error : undefined),
  };
}
