import { Link } from "react-router"
import {
  Card,
  CardContent,
  CardTitle,
  CardDescription,
  CardFooter,
  CardHeader,
} from "@/components/ui/card"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Button } from "@/components/ui/button"
import { Icons } from "@/components/icons"
import { formatPrice, cn } from "@/lib/utils"
import type { Products } from "@/types"
import type React from "react"

interface ProductProps extends React.HTMLAttributes<HTMLDivElement> {
  products: Products
}

function ProductCard({ products, className }: ProductProps) {
  return (
    <Card className={cn("size-full overflow-hidden rounded-lg", className)}>
      <Link to={`/products/${products.id}`} aria-label={products.name}>
        <CardHeader className="border-b p-0">
          <AspectRatio ratio={1 / 1} className="bg-muted">
            <img
              src={products.images[0]}
              alt="prodcut image"
              className="size-full object-cover"
              loading="lazy"
            />
          </AspectRatio>
        </CardHeader>
        <CardContent className="space-y-1.5 p-4">
          <CardTitle className="line-clamp-1">{products.name}</CardTitle>
          <CardDescription className="line-clamp-1">
            {formatPrice(products.price)}
            {products.discount > 0 && (
              <span className="ml-2 font-extralight line-through">
                {formatPrice(products.discount)}
              </span>
            )}
          </CardDescription>
        </CardContent>
      </Link>

      <CardFooter className="p-4 pt-1">
        {products.status === "sold" ? (
          <Button
            size="sm"
            className="h-8 w-full rounded-sm font-bold"
            aria-label="Sold Out"
            disabled={true}
          >
            Sold Out
          </Button>
        ) : (
          <Button
            size="sm"
            className="h-8 w-full rounded-sm bg-[#3b5b50] font-bold"
          >
            <Icons.plus className="" />
            Add To Cart
          </Button>
        )}
      </CardFooter>
    </Card>
  )
}

export default ProductCard
