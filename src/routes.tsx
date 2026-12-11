import { lazy, Suspense, type ReactNode } from "react"
import { createBrowserRouter } from "react-router"
import Home from "./pages/Home.tsx"
import Contact from "./pages/Contact.tsx"
import RootLayout from "./pages/RootLayout.tsx"
import Error from "./pages/Error.tsx"
import About from "./pages/About.tsx"
import LoginPage from "./pages/auth/Login.tsx"
import RegisterPage from "./pages/auth/Register.tsx"

const BlogRootLayout = lazy(() => import("./pages/blogs/BlogRootLayout.tsx"))
const Blog = lazy(() => import("./pages/blogs/Blog.tsx"))
const BlogDetail = lazy(() => import("./pages/blogs/BlogDetail.tsx"))
const ProductRootLayout = lazy(
  () => import("./pages/products/ProductRootLayout.tsx")
)
const Product = lazy(() => import("./pages/products/Product.tsx"))
const ProductDetail = lazy(() => import("./pages/products/ProductDetail.tsx"))
type WithSuspenseProps = {
  children: ReactNode
}
const SuspenseFallback = () => <div className="text-center">Loading...</div>
const WithSuspense = ({ children }: WithSuspenseProps) => {
  return <Suspense fallback={<SuspenseFallback />}>{children}</Suspense>
}

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    ErrorBoundary: Error,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "contact",
        Component: Contact,
      },
      {
        path: "about",
        Component: About,
      },
      {
        path: "blogs",
        Component: () => (
          <WithSuspense>
            <BlogRootLayout />
          </WithSuspense>
        ),
        children: [
          {
            index: true,
            Component: () => (
              <WithSuspense>
                <Blog />
              </WithSuspense>
            ),
          },
          {
            path: ":postId",
            Component: () => (
              <WithSuspense>
                <BlogDetail />
              </WithSuspense>
            ),
          },
        ],
      },
      {
        path: "products",
        Component: () => (
          <WithSuspense>
            <ProductRootLayout />
          </WithSuspense>
        ),
        children: [
          {
            index: true,
            Component: () => (
              <WithSuspense>
                <Product />
              </WithSuspense>
            ),
          },
          {
            path: ":productId",
            Component: () => (
              <WithSuspense>
                <ProductDetail />
              </WithSuspense>
            ),
          },
        ],
      },
    ],
  },
  {
    path: "/login",
    Component: LoginPage,
  },
  {
    path: "/register",
    Component: RegisterPage,
  },
])
