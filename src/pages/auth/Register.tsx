import RegisterForm from "@/components/auth/RegisterForm"
import { Link } from "react-router"
import { Icons } from "@/components/icons"
function Register() {
  return (
    <div className="flex min-h-screen place-items-center px-4">
      <Link
        to="/"
        className="fixed top-6 left-8 flex items-center text-lg font-bold tracking-tight text-foreground/80 transition-colors hover:text-foreground"
      >
        <Icons.logo aria-hidden="true" />
        <span>Furniture Shop</span>
      </Link>
      <RegisterForm />
    </div>
  )
}

export default Register
