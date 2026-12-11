import { Link } from "react-router"
import type { MainNavItem } from "@/types"
import { siteConfig } from "@/config/site"
import { Icons } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { ScrollArea } from "@/components/ui/scroll-area"
interface MainNavigationProps {
  items?: MainNavItem[]
}
function MobileNavigation({ items }: MainNavigationProps) {
  const [isOpen, setIsOpen] = useState(false)
  const query = "(min-width: 1024px)"
  useEffect(() => {
    const mediaQuery = window.matchMedia(query)
    mediaQuery.addEventListener("change", (e) => {
      if (e.matches) {
        setIsOpen(false)
      }
    })
    return () => {
      mediaQuery.removeEventListener("change", (e) => {
        if (e.matches) {
          setIsOpen(false)
        }
      })
    }
  }, [query])

  return (
    <div className="lg:hidden">
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger
          render={
            <Button variant="ghost" size="icon" className="ml-4 size-5">
              <Icons.menu aria-hidden="true" />
              <span className="sr-only">Toggle Menu</span>
            </Button>
          }
        />
        <SheetContent side="left" className="pt-9 pr-0 pl-1">
          <SheetClose>
            <Link to="/" className="flex items-center space-x-2">
              <Icons.logo className="size-4m mr-2" />
              <span className="font-bold">{siteConfig.name}</span>
              <span className="sr-only">Home</span>
            </Link>
          </SheetClose>
          <ScrollArea className="my-4 h-[calc(100vh-8rem)] pb-8">
            <Accordion className="w-full">
              <AccordionItem value={items?.[0]?.title}>
                <AccordionTrigger className="font-bold">
                  {items?.[0]?.title}
                </AccordionTrigger>
                <AccordionContent>
                  {items?.[0]?.card?.map((item, index) => (
                    <SheetClose
                      key={index}
                      className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-muted-foreground"
                    >
                      <Link to={item.href}>{item.title}</Link>
                    </SheetClose>
                  ))}
                </AccordionContent>
              </AccordionItem>
            </Accordion>
            <div className="mt-3 flex flex-col space-y-3">
              {items?.[0].menu?.map((item, index) => (
                <SheetClose key={index} className="text-left">
                  <Link to={item.href} className="font-bold">
                    {item.title}
                  </Link>
                </SheetClose>
              ))}
            </div>
          </ScrollArea>
        </SheetContent>
      </Sheet>
    </div>
  )
}

export default MobileNavigation
