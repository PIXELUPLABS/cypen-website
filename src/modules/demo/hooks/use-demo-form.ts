"use client";

import { useActionState, useState, type FormEvent } from "react";
import { bookDemo } from "../demo.actions";
import type { DemoErrors, DemoFieldName, DemoFormState } from "../demo.types";
import { demoFieldNames, emptyDemoValues, validateDemo } from "../demo.utils";

async function submit(previous: DemoFormState, formData: FormData) {
  try {
    return await bookDemo(previous, formData);
  } catch {
    // The request never reached the server, e.g. the visitor is offline.
    return { status: "failed" } satisfies DemoFormState;
  }
}

export function useDemoForm() {
  const [values, setValues] = useState(emptyDemoValues);
  const [clientErrors, setClientErrors] = useState<DemoErrors>({});
  const [edited, setEdited] = useState<DemoFieldName[]>([]);
  const [state, formAction, isPending] = useActionState(submit, {
    status: "idle",
  });

  // A message goes away as soon as the visitor changes its field.
  const errors = { ...state.errors, ...clientErrors };
  for (const name of edited) delete errors[name];

  function setValue(name: DemoFieldName, value: string) {
    setValues((current) => ({ ...current, [name]: value }));
    setEdited((current) =>
      current.includes(name) ? current : [...current, name],
    );
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    const found = validateDemo(values);
    const firstInvalid = demoFieldNames.find((name) => found[name]);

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
