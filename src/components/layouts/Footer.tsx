import { Link } from "react-router"
import { siteConfig } from "@/config/site"
import { Icons } from "@/components/icons"
import { NewsLetterForm } from "@/components/news-letter"
function Footer() {
  return (
    <footer className="ml-4 w-full border-t lg:ml-0">
      <div className="container mx-auto pt-6 pb-8 lg:py-6">
        <section className="flex flex-col gap-10 lg:flex-row lg:justify-between lg:gap-20">
          <section className="">
            <Link to="/" className="flex items-center space-x-2">
              <Icons.logo className="size-6" aria-hidden="true" />
              <span className="font-bold">{siteConfig.name}</span>
              <span className="sr-only">Home</span>
            </Link>
          </section>
          <section className="grid grid-cols-2 gap-10 md:grid-cols-4 lg:grid-cols-4">
            {siteConfig.footerNav.map((item, index) => (
              <div key={index} className="flex flex-col space-y-3 text-sm">
                <h4 className="font-semibold">{item.title}</h4>
                <ul className="space-y-2">
                  {item.items.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <Link
                        to={link.href}
                        target={link.external ? "_blank" : "_self"}
                        className="text-muted-foreground hover:text-foreground"
                      >
                        {link.title}
                        <span className="sr-only">({link.title})</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
          <section className="space-y-3">
            <h4 className="mb-4 font-semibold">Subscribe to our newsletter</h4>
            <NewsLetterForm />
          </section>
        </section>
      </div>
    </footer>
  )
}

export default Footer
