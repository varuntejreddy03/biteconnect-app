import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Section } from "@/components/shared/Section"

export default function NotFound() {
  return (
    <Section className="text-center">
      <span className="font-heading text-6xl font-semibold text-primary">404</span>
      <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">Page not found</h1>
      <p className="mx-auto mt-3 max-w-md text-muted-foreground">
        The page you're looking for doesn't exist or has moved.
      </p>
      <Button size="lg" className="mt-7 rounded-full bg-primary px-7 hover:bg-brand-navy-light" render={<Link to="/" />}>
        Back to Home
      </Button>
    </Section>
  )
}
