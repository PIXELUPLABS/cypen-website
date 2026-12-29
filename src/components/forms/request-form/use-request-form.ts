"use client";

import { useActionState, useState, type FormEvent } from "react";
import { sendRequest } from "./request-form.actions";
import { requestFields } from "./request-form.content";
import type {
  FieldName,
  FormErrors,
  RequestFormState,
  RequestSource,
} from "./request-form.types";
import { emptyValues, validateRequest } from "./request-form.utils";

export function useRequestForm(source: RequestSource) {
  const [values, setValues] = useState(emptyValues);
  const [clientErrors, setClientErrors] = useState<FormErrors>({});
  const [edited, setEdited] = useState<FieldName[]>([]);
  const [state, formAction, isPending] = useActionState(
    async (
      _previous: RequestFormState,
      formData: FormData,
    ): Promise<RequestFormState> => {
      try {
        return await sendRequest(source, formData);
      } catch {
        // The request never reached the server, e.g. the visitor is offline.
        return { status: "failed" };
      }
    },
    { status: "idle" },
  );

  // A message goes away as soon as the visitor changes its field.
  const errors = { ...state.errors, ...clientErrors };
  for (const name of edited) delete errors[name];

  function setValue(name: FieldName, value: string) {
    setValues((current) => ({ ...current, [name]: value }));
    setEdited((current) =>
      current.includes(name) ? current : [...current, name],
    );
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    const found = validateRequest(source, values);
    const firstInvalid = requestFields[source].find((name) => found[name]);

    if (isPending || firstInvalid) event.preventDefault();
    if (isPending) return;

    setClientErrors(found);
    setEdited([]);
    if (firstInvalid) {
      event.currentTarget
        .querySelector<HTMLElement>(`[data-field="${firstInvalid}"]`)
        ?.focus();
    }
  }

  return {
    values,
    setValue,
    errors: isPending ? {} : errors,
    onSubmit,
    formAction,
    isPending,
    isSent: state.status === "sent",
    hasFailed: state.status === "failed" && !isPending && edited.length === 0,
  };
}
