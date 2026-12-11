import { Link } from "react-router"
import { Icons } from "@/components/icons"
import Banner from "@/data/images/house.webp"
import LoginForm from "@/components/auth/LoginForm"

function Login() {
  return (
    <div className="relative">
      <Link
        to="/"
        className="fixed top-6 left-8 flex items-center text-lg font-bold tracking-tight text-foreground/80 transition-colors hover:text-foreground"
      >
        <Icons.logo aria-hidden="true" />
        <span>Furniture Shop</span>
      </Link>
      <main className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
        <div className="flex w-full place-items-center px-4">
          <LoginForm className="w-full" />
        </div>
        <div className="relative hidden lg:block">
          <img
            src={Banner}
            alt="Furniture Shop"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
      </main>
    </div>
  )
}

export default Login
