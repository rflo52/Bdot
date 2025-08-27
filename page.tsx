import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle } from "lucide-react"
import Link from "next/link"

export default function ThankYouPage() {
  const registerUrl = process.env.NEXT_PUBLIC_REGISTER_URL || "#"

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-16 lg:py-24">
        <div className="max-w-2xl mx-auto text-center">
          {/* Brand */}
          <div className="mb-8">
            <p className="text-brand-accent font-medium text-lg tracking-wide">LIGHT OR DARK LLC</p>
          </div>

          {/* Success Message */}
          <div className="mb-12">
            <div className="flex justify-center mb-6">
              <CheckCircle className="w-16 h-16 text-brand-accent" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">Thank You!</h1>
            <p className="text-xl text-muted-foreground text-pretty">
              Your "Poor Host, Rich Host" guide is on its way to your inbox. Check your email in the next few minutes.
            </p>
          </div>

          {/* Class Invitation */}
          <Card className="shadow-elegant-lg border-border/50 mb-8">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-bold text-foreground">Ready for the Next Step?</CardTitle>
              <CardDescription className="text-muted-foreground text-lg">
                Join Bernadette Boudreaux for an exclusive masterclass
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center space-y-6">
              <div>
                <h2 className="text-3xl font-bold text-brand-accent mb-4">Short Stays, Long Wealth</h2>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Discover the advanced strategies that separate successful hosts from struggling ones. Learn how to
                  maximize your revenue, streamline operations, and build lasting wealth through short-term rentals.
                </p>
              </div>

              <div className="space-y-4">
                <Button
                  asChild
                  size="lg"
                  className="w-full bg-brand-accent hover:bg-brand-accent/90 text-black font-semibold py-4 text-lg transition-colors"
                >
                  <a href={registerUrl} target="_blank" rel="noopener noreferrer">
                    Reserve My Seat
                  </a>
                </Button>

                <p className="text-sm text-muted-foreground">Limited seats available • Free to attend</p>
              </div>
            </CardContent>
          </Card>

          {/* Additional Navigation */}
          <div className="text-center">
            <p className="text-muted-foreground mb-4">Want to learn more about the class first?</p>
            <Button
              variant="outline"
              asChild
              className="border-brand-accent text-brand-accent hover:bg-brand-accent hover:text-black bg-transparent"
            >
              <Link href="/class">View Class Details</Link>
            </Button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground">© Light Or Dark LLC · Education only, not legal/tax advice.</p>
        </div>
      </footer>
    </div>
  )
}
