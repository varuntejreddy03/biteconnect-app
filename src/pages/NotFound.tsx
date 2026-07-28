import { Link } from "react-router-dom"
import { ArrowRight, Home } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80svh] items-center justify-center overflow-hidden">
      {/* Background orbs */}
      <div className="pointer-events-none absolute -top-40 -right-40 size-[500px] rounded-full bg-primary/6 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 size-[400px] rounded-full bg-brand-green/6 blur-[80px]" />

      <div className="relative mx-auto max-w-lg px-5 text-center">
        {/* Big 404 */}
        <div className="font-heading text-[8rem] font-semibold leading-none text-primary/8 [-webkit-text-stroke:2px_rgba(10,77,130,0.15)] sm:text-[10rem]">
          404
        </div>

        <div className="-mt-4">
          <h1 className="font-heading text-3xl font-semibold sm:text-4xl">Page not found</h1>
          <p className="mx-auto mt-4 max-w-sm text-muted-foreground">
            The page you're looking for doesn't exist or has been moved. Let's get you back on track.
          </p>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Button
              size="lg"
              className="w-full rounded-full bg-primary px-8 hover:-translate-y-0.5 hover:bg-brand-navy-light sm:w-auto"
              render={<Link to="/" />}
            >
              <Home className="size-4" /> Back to Home
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full rounded-full border-primary px-8 text-primary hover:-translate-y-0.5 hover:bg-primary hover:text-white sm:w-auto"
              render={<Link to="/contact" />}
            >
              Contact Us <ArrowRight className="size-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
