import { Icons } from "@/components/icons"
import { Link } from "react-router"
import type { User } from "@/types"
import { Button } from "../ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
interface UserProps {
  user: User
}
function AuthDropDown({ user }: UserProps) {
  if (!user) {
    return (
      <Button size="sm">
        <Link to="/signin">
          Sign In
          <span className="sr-only">Sign In</span>
        </Link>
      </Button>
    )
  }
  const initialName = `${user.firstName.charAt(0) ?? ""}${user.lastName.charAt(0) ?? ""}`
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button variant="secondary" className="size-8 rounded-full">
            <Avatar>
              <AvatarImage
                src={user.imageUrl}
                alt={initialName}
                className="grayscale"
              />
              <AvatarFallback>{initialName}</AvatarFallback>
            </Avatar>
          </Button>
        }
      />
      <DropdownMenuContent className="w-58" align="end">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="font-normal">
            <div className="flex flex-col space-y-1">
              <p className="text-md leading-none font-medium">
                {user.firstName} {user.lastName}
              </p>
              <p className="text-xs leading-none text-muted-foreground">
                {user.email}
              </p>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <div className="space-y-3">
            <DropdownMenuItem>
              <Link to="#" className="flex items-center">
                <Icons.dashboard className="mr-2 size-4" aria-hidden="true" />
                Dashboard
              </Link>
            </DropdownMenuItem>

            <DropdownMenuItem>
              <Link to="#" className="flex items-center">
                <Icons.gear className="mr-2 size-4" aria-hidden="true" />
                Settings
              </Link>
            </DropdownMenuItem>
          </div>
        </DropdownMenuGroup>

        <DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <Link to="/login" className="flex items-center">
              <Icons.exit className="mr-2 size-4" aria-hidden="true" />
              Log out
            </Link>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default AuthDropDown
