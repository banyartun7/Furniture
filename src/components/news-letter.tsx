import { Icons } from "@/components/icons"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner"
import * as z from "zod"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Loader2 } from "lucide-react"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

const emailSchema = z.object({
  email: z
    .string()
    .email("Invalid email address.")
    .min(3, "Email must be at least 3 characters.")
    .max(100, "Email must be at most 100 characters."),
})

export function NewsLetterForm() {
  const [loading, setLoading] = useState(false)
  const form = useForm<z.infer<typeof emailSchema>>({
    resolver: zodResolver(emailSchema),
    defaultValues: {
      email: "",
    },
  })

  function onSubmit(data: z.infer<typeof emailSchema>) {
    setLoading(true)
    toast("You submitted the following values:", {
      description: (
        <pre className="bg-code text-code-foreground mt-2 w-[320px] overflow-x-auto rounded-md p-4">
          <code>{JSON.stringify(data, null, 2)}</code>
        </pre>
      ),
      position: "bottom-right",
      classNames: {
        content: "flex flex-col gap-2",
      },
      style: {
        "--border-radius": "calc(var(--radius)  + 4px)",
      } as React.CSSProperties,
    })
  }

  return (
    <Card className="w-full sm:max-w-md">
      <CardContent>
        <form
          id="form-rhf-input"
          onSubmit={form.handleSubmit(onSubmit)}
          autoComplete="off"
          className="grid w-full pr-8 lg:pr-0"
        >
          <FieldGroup className="relative space-y-0">
            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel
                    className="sr-only"
                    htmlFor="form-rhf-input-email"
                  >
                    Email
                  </FieldLabel>
                  <Input
                    {...field}
                    id="form-rhf-input-email"
                    aria-invalid={fieldState.invalid}
                    placeholder="furniture@gmail.com"
                    autoComplete="email"
                    className="pr-12"
                  />

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Button
              size="icon"
              className="absolute top-[2px] right-[3.5px] z-20 size-7"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <Icons.send className="size-3" aria-hidden="true" />
              )}
              <span className="sr-only">Join newsletter</span>
            </Button>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  )
}
