"use client";

import { IconEye, IconEyeOff } from "@tabler/icons-react";
import { ComponentProps, useState } from "react";

interface FieldProps {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}

const Field = ({ id, label, error, children }: FieldProps) => {
  return (
    <div className="w-full min-w-0">
      <label className="mb-1.5 block text-sm font-medium" htmlFor={id}>
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
};

type BaseProps = { id: string; label: string; error?: string };

const errorProps = (id: string, error?: string) => ({
  "aria-invalid": Boolean(error),
  "aria-describedby": error ? `${id}-error` : undefined,
});

export const TextField = ({
  id,
  label,
  error,
  ...props
}: BaseProps & ComponentProps<"input">) => (
  <Field id={id} label={label} error={error}>
    <input
      id={id}
      className="field-input"
      {...errorProps(id, error)}
      {...props}
    />
  </Field>
);

export const SelectField = ({
  id,
  label,
  error,
  children,
  ...props
}: BaseProps & ComponentProps<"select">) => (
  <Field id={id} label={label} error={error}>
    <select
      id={id}
      className="field-input"
      {...errorProps(id, error)}
      {...props}
    >
      {children}
    </select>
  </Field>
);

export const PasswordField = ({
  id,
  label,
  error,
  ...props
}: BaseProps & ComponentProps<"input">) => {
  const [isVisible, setVisible] = useState(false);
  const Icon = isVisible ? IconEyeOff : IconEye;

  return (
    <Field id={id} label={label} error={error}>
      <div className="relative">
        <input
          id={id}
          className="field-input pr-12"
          {...errorProps(id, error)}
          {...props}
          type={isVisible ? "text" : "password"}
        />
        <button
          type="button"
          aria-label={isVisible ? "Hide password" : "Show password"}
          onClick={() => setVisible(!isVisible)}
          className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-muted hover:text-ink"
        >
          <Icon size={18} />
        </button>
      </div>
    </Field>
  );
};
