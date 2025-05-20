
import * as React from "react"
import * as LabelPrimitive from "@radix-ui/react-label"
import { Slot } from "@radix-ui/react-slot"
import {
  Controller,
  ControllerProps,
  FieldPath,
  FieldValues,
  FormProvider,
  useFormContext,
} from "react-hook-form"

import { cn } from "@/lib/utils"
import { Label } from "@/components/ui/label"

const Form = FormProvider

type FormFieldContextValue<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
> = {
  name: TName
}

const FormFieldContext = React.createContext<FormFieldContextValue | null>(null)

const FormField = <
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
>({
  ...props
}: ControllerProps<TFieldValues, TName>) => {
  return (
    <FormFieldContext.Provider value={{ name: props.name }}>
      <Controller {...props} />
    </FormFieldContext.Provider>
  )
}

type FormItemContextValue = {
  id: string
}

const FormItemContext = React.createContext<FormItemContextValue | null>(null)

// Define a type for the return value of useFormField
type UseFormFieldReturn = {
  id: string
  name: string
  formItemId: string
  formDescriptionId: string
  formMessageId: string
  // Make error non-optional but possibly undefined
  error: { message?: string } | undefined
}

// Create a safe version of useFormField that checks contexts before accessing them
const useFormField = (): UseFormFieldReturn => {
  const fieldContext = React.useContext(FormFieldContext)
  const itemContext = React.useContext(FormItemContext)
  
  const name = fieldContext?.name || ""
  const id = itemContext?.id || React.useId() // Fallback to generated ID
  
  // Check if we're within the proper contexts
  if (!fieldContext) {
    console.warn("useFormField should be used within <FormField>")
    // Return a fallback object that won't crash the component
    return {
      id,
      name,
      formItemId: `fallback-form-item`,
      formDescriptionId: `fallback-form-item-description`,
      formMessageId: `fallback-form-item-message`,
      error: undefined,
    }
  }

  if (!itemContext) {
    console.warn("useFormField should be used within <FormItem>")
    // Return a fallback that uses the field data but with generated ID
    return {
      id,
      name,
      formItemId: `${id}-form-item`,
      formDescriptionId: `${id}-form-item-description`,
      formMessageId: `${id}-form-item-message`,
      error: undefined,
    }
  }
  
  // Only try to get error state if all contexts are present
  let error: { message?: string } | undefined = undefined
  
  try {
    const formContext = useFormContext()
    if (formContext) {
      const fieldState = formContext.getFieldState(name, formContext.formState)
      error = fieldState.error
    }
  } catch (e) {
    console.error("Error accessing form context:", e)
  }

  return {
    id,
    name,
    formItemId: `${id}-form-item`,
    formDescriptionId: `${id}-form-item-description`,
    formMessageId: `${id}-form-item-message`,
    error,
  }
}

const FormItem = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const id = React.useId()

  return (
    <FormItemContext.Provider value={{ id }}>
      <div ref={ref} className={cn("space-y-2", className)} {...props} />
    </FormItemContext.Provider>
  )
})
FormItem.displayName = "FormItem"

const FormLabel = React.forwardRef<
  React.ElementRef<typeof LabelPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root>
>(({ className, ...props }, ref) => {
  // Use a try/catch block to handle possible errors when useFormField is called
  let formField: UseFormFieldReturn = {
    id: "",
    name: "",
    formItemId: "",
    formDescriptionId: "",
    formMessageId: "",
    error: undefined
  }
  
  try {
    formField = useFormField()
  } catch (e) {
    console.error("Error in FormLabel:", e)
  }
  
  const { error, formItemId } = formField

  return (
    <Label
      ref={ref}
      className={cn(error && "text-destructive", className)}
      htmlFor={formItemId}
      {...props}
    />
  )
})
FormLabel.displayName = "FormLabel"

const FormControl = React.forwardRef<
  React.ElementRef<typeof Slot>,
  React.ComponentPropsWithoutRef<typeof Slot>
>(({ ...props }, ref) => {
  // Use a try/catch block to handle possible errors when useFormField is called
  let formField: UseFormFieldReturn = {
    id: "",
    name: "",
    formItemId: "",
    formDescriptionId: "",
    formMessageId: "",
    error: undefined
  }
  
  try {
    formField = useFormField()
  } catch (e) {
    console.error("Error in FormControl:", e)
  }
  
  const { error, formItemId, formDescriptionId, formMessageId } = formField

  return (
    <Slot
      ref={ref}
      id={formItemId}
      aria-describedby={
        !error
          ? `${formDescriptionId}`
          : `${formDescriptionId} ${formMessageId}`
      }
      aria-invalid={!!error}
      {...props}
    />
  )
})
FormControl.displayName = "FormControl"

const FormDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => {
  // Use a try/catch block to handle possible errors when useFormField is called
  let formField: UseFormFieldReturn = {
    id: "",
    name: "",
    formItemId: "",
    formDescriptionId: "",
    formMessageId: "",
    error: undefined
  }
  
  try {
    formField = useFormField()
  } catch (e) {
    console.error("Error in FormDescription:", e)
  }

  return (
    <p
      ref={ref}
      id={formField.formDescriptionId}
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  )
})
FormDescription.displayName = "FormDescription"

const FormMessage = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, children, ...props }, ref) => {
  // Use a try/catch block to handle possible errors when useFormField is called
  let formField: UseFormFieldReturn = {
    id: "",
    name: "",
    formItemId: "",
    formDescriptionId: "",
    formMessageId: "",
    error: undefined
  }
  
  try {
    formField = useFormField()
  } catch (e) {
    console.error("Error in FormMessage:", e)
  }
  
  const body = formField.error ? String(formField.error?.message) : children

  if (!body) {
    return null
  }

  return (
    <p
      ref={ref}
      id={formField.formMessageId}
      className={cn("text-sm font-medium text-destructive", className)}
      {...props}
    >
      {body}
    </p>
  )
})
FormMessage.displayName = "FormMessage"

export {
  useFormField,
  Form,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
  FormField,
}
