import * as React from "react";
import { FieldPath, FieldValues, FormState } from "react-hook-form";

export type FormFieldContextValue<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
> = { name: TName };

export const FormFieldContext = React.createContext<FormFieldContextValue>(
  {} as FormFieldContextValue
);

export type FormItemContextValue = { id: string };
export const FormItemContext = React.createContext<FormItemContextValue>(
  {} as FormItemContextValue
);

// Hook moved here to avoid mixing non-component exports in form.tsx
export const useFormField = <TFieldValues extends FieldValues>(formUtils: {
  getFieldState: (name: string, formState: FormState<TFieldValues>) => unknown;
  formState: FormState<TFieldValues>;
}) => {
  const fieldContext = React.useContext(FormFieldContext);
  const itemContext = React.useContext(FormItemContext);
  const { getFieldState, formState } = formUtils;
  const fieldState = getFieldState(fieldContext.name, formState);
  if (!fieldContext) {
    throw new Error("useFormField should be used within <FormField>");
  }
  const { id } = itemContext;
  return {
    id,
    name: fieldContext.name,
    formItemId: `${id}-form-item`,
    formDescriptionId: `${id}-form-item-description`,
    formMessageId: `${id}-form-item-message`,
    ...(typeof fieldState === 'object' && fieldState !== null ? fieldState : {}),
  };
};
