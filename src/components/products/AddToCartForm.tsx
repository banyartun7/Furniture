import { Icons } from "@/components/icons"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { cn } from "@/lib/utils"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

const quantitySchema = z.object({
  quantity: z
    .string()
    .min(1, "Must not be empty")
    .max(4, "Too Many! Is it real?")
    .regex(/^\d+$/, "Must be a number"),
})
interface ShowByNowProps {
  canBuy: boolean
}
export function AddToCartForm({ canBuy }: ShowByNowProps) {
  const form = useForm<z.infer<typeof quantitySchema>>({
    resolver: zodResolver(quantitySchema),
    defaultValues: {
      quantity: "1",
    },
  })

  function onSubmit(data: z.infer<typeof quantitySchema>) {
    console.log(data)
    toast.success("Product is added to cart successfully")
  }

  return (
    <form
      id="form-rhf-input"
      onSubmit={form.handleSubmit(onSubmit)}
      className="flex max-w-[110px] flex-col gap-4"
    >
      <div className="flex items-center">
        <Button
          type="button"
          variant="outline"
          size="icon"
          className="size-8 shrink-0 rounded-r-none"
        >
          <Icons.minus className="size-3" aria-hidden="true" />
          <span className="sr-only">Remove one itme</span>
        </Button>
        <FieldGroup className="space-y-0">
          <Controller
            name="quantity"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} className="space-y-0">
                <FieldLabel className="sr-only" htmlFor="form-rhf-input-email">
                  Quantity
                </FieldLabel>
                <Input
                  type="number"
                  {...field}
                  id="form-rhf-input-email"
                  aria-invalid={fieldState.invalid}
                  inputMode="numeric"
                  min={1}
                  className="h-8 w-16 rounded-none border-x-0"
                />
              </Field>
            )}
          />
        </FieldGroup>
        <Button
          type="button"
          variant="outline"
          size="icon"
          className="size-8 shrink-0 rounded-l-none"
        >
          <Icons.plus className="size-3" aria-hidden="true" />
          <span className="sr-only">Add one itme</span>
        </Button>
      </div>
      <div className="flex items-center space-x-2.5">
        <Button
          type="button"
          aria-label="Buy now"
          size="sm"
          className={cn(
            "h-8 w-full bg-[#3b5d50] font-bold",
            !canBuy && "bg-slate-400"
          )}
          disabled={!canBuy}
        >
          Buy Now
        </Button>
        <Button
          type="submit"
          aria-label="Add to Cart"
          variant={canBuy ? "outline" : "default"}
          size="sm"
          className="h-8 w-full font-semibold"
        >
          Add To Cart
        </Button>
      </div>
    </form>
  )
}
