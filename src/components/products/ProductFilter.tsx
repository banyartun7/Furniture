import { Checkbox } from "@/components/ui/checkbox"
import {
  Field,
  FieldLabel,
  FieldLegend,
  FieldGroup,
  FieldSet,
} from "@/components/ui/field"
import type { Category } from "@/types"
interface FilterProps {
  filterList: { categories: Category[]; types: Category[] }
}
// interface ProductFilterProps {
//   filterList: FilterProps
//   selectedCategory: string[]
//   selectedType: string[]
//   onFilterChange: (category: string[], type: string[]) => void
// }

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm, Controller } from "react-hook-form"
import { z } from "zod"
import { Button } from "../ui/button"

const FormSchema = z.object({
  categories: z
    .array(z.string())
    .refine((value) => value.some((item) => item), {
      message: "You have to select at least one category.",
    }),
  types: z.array(z.string()).refine((value) => value.some((item) => item), {
    message: "You have to select at least one type.",
  }),
})
function ProductFilter({ filterList }: FilterProps) {
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      categories: [],
      types: [],
    },
  })
  function onSubmit(data: z.infer<typeof FormSchema>) {
    console.log("Submit data .... ", data)
    // onFilterChange(data.categories, data.types)
  }
  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
      <FieldSet>
        <Controller
          name="categories"
          control={form.control}
          render={({ field }) => (
            <Field>
              <div className="mb-4">
                <FieldLegend className="text-base" variant="label">
                  Furniture Made By
                </FieldLegend>
              </div>
              <FieldGroup className="gap-3">
                {filterList.categories.map((item) => (
                  <Field key={item.id} orientation="horizontal">
                    <Checkbox
                      id={item.id}
                      name={item.label}
                      checked={field.value?.includes(item.id.toString())}
                      onCheckedChange={(checked) => {
                        return checked
                          ? field.onChange([...field.value, item.id.toString()])
                          : field.onChange(
                              field.value?.filter(
                                (value) => value !== item.id.toString()
                              )
                            )
                      }}
                    />
                    <FieldLabel className="text-sm font-normal">
                      {item.label}
                    </FieldLabel>
                  </Field>
                ))}
              </FieldGroup>
            </Field>
          )}
        />
      </FieldSet>
      <FieldSet>
        <Controller
          name="types"
          control={form.control}
          render={({ field }) => (
            <Field>
              <div className="mb-4">
                <FieldLegend className="text-base" variant="label">
                  Furniture Types
                </FieldLegend>
              </div>
              <FieldGroup>
                {filterList.types.map((item) => (
                  <Field key={item.id} orientation="horizontal">
                    <Checkbox
                      id={item.id}
                      name={item.label}
                      checked={field.value?.includes(item.id.toString())}
                      onCheckedChange={(checked) => {
                        return checked
                          ? field.onChange([...field.value, item.id.toString()])
                          : field.onChange(
                              field.value?.filter(
                                (value) => value !== item.id.toString()
                              )
                            )
                      }}
                    />
                    <FieldLabel className="text-sm font-normal">
                      {item.label}
                    </FieldLabel>
                  </Field>
                ))}
              </FieldGroup>
            </Field>
          )}
        />
      </FieldSet>
      <Button type="submit" variant="outline">
        Filter
      </Button>
    </form>
  )
}
export default ProductFilter
