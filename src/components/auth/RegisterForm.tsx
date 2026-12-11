import { cn } from "cn"
import { Link } from "react-router"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function RegisterForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader>
          <CardTitle>Sign Up to your account</CardTitle>
          <CardDescription>
            Enter your phone number below to create a new account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="phone">Phone Number</FieldLabel>
                <Input
                  id="phone"
                  type="text"
                  placeholder="09*******"
                  required
                />
              </Field>
              <Field>
                <div className="flex">
                  <FieldLabel htmlFor="password">Password</FieldLabel>
                </div>
                <Input id="password" type="password" required />
                <div className="flex">
                  <FieldLabel htmlFor="confirm-password">
                    Confirm Password
                  </FieldLabel>
                </div>
                <Input id="confirm-password" type="password" required />
              </Field>
              <Field>
                <Button type="submit">
                  <Link to="/">Sign Up</Link>
                </Button>
                <Button variant="outline" type="button">
                  Sign Up with Google
                </Button>
                <FieldDescription className="text-center">
                  Already had an account? <Link to="/login">Sign In</Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
