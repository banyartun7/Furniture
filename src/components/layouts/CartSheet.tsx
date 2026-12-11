import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Label } from "@/components/ui/label"
import { formatPrice } from "@/lib/utils"
import { Link } from "react-router"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Separator } from "../ui/separator"
import { Badge } from "@/components/ui/badge"
import { cartItems } from "@/data/carts"
import { Icons } from "../icons"
import CartItem from "../carts/CartItem"
export default function SheetDemo() {
  const itemCount = 4
  const amountTotal = 190
  return (
    <Sheet>
      <SheetTrigger
        render={
          <Button
            variant="outline"
            size="icon"
            className="relative"
            aria-label="Open cart"
          >
            <Badge
              variant="destructive"
              className="absolute -top-2 -right-2 size-6 justify-center rounded-full p-2.5"
            >
              {itemCount}
            </Badge>
            <Icons.cart className="size-4" aria-hidden="true" />
          </Button>
        }
      />
      <SheetContent className="w-full md:max-w-lg">
        <SheetHeader className="mb-2">
          <SheetTitle>Cart - {itemCount}</SheetTitle>
        </SheetHeader>
        <Separator className="my-2" />
        {cartItems.length > 0 ? (
          <>
            <ScrollArea className="my-4 h-[68vh] pb-8">
              {cartItems.map((cart) => (
                <CartItem cart={cart} />
              ))}
            </ScrollArea>
            <div className="space-y-4">
              <Separator />
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
                <div className="flex justify-between">
                  <span className="">Taxes</span>
                  <span className="">Calculated at checkout</span>
                </div>
                <div className="flex justify-between">
                  <span>Total</span>
                  <span>{formatPrice(amountTotal.toFixed(2))}</span>
                </div>
              </div>
            </div>
            <SheetFooter>
              <SheetClose>
                <Button type="submit">
                  <Link to="/checkout" aria-label="Check out">
                    Continue to chekcout
                  </Link>
                </Button>
              </SheetClose>
            </SheetFooter>
          </>
        ) : (
          <div className="flex h-full flex-col items-center justify-center space-y-1">
            <Icons.cart className="mb-4 size-16 text-muted-foreground" />
            <div className="text-xl font-medium text-muted-foreground">
              Your Cart is empty
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  )
}
