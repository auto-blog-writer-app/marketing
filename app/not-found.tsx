
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";

export default function NotFound() {
    return (
        <div className="min-h-screen bg-background flex flex-col">
            <Navbar />
            <main className="flex-1 flex flex-col items-center justify-center text-center px-4">
                <h1 className="text-9xl font-bold text-primary mb-4">404</h1>
                <h2 className="text-2xl font-semibold mb-6">Page not found</h2>
                <p className="text-muted-foreground max-w-md mb-8">
                    Sorry, we couldn't find the page you're looking for. It might have been moved or doesn't exist.
                </p>
                <Button asChild size="lg">
                    <Link href="/">Go back home</Link>
                </Button>
            </main>
            <Footer />
        </div>
    );
}
