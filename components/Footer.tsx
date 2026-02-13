import Link from "next/link"
import { Github, Twitter, Linkedin } from "lucide-react"

export function Footer() {
    return (
        <footer className="border-t border-border bg-surface-1">
            <div className="container mx-auto px-4 py-16 md:px-6 md:py-20">
                <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-5">
                    <div className="lg:col-span-2">
                        <Link href="/" className="flex items-center gap-1.5 mb-4">
                            <span className="font-display text-xl font-bold text-foreground tracking-tight">
                                autoblogwriter
                            </span>
                            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                        </Link>
                        <p className="text-sm text-text-secondary max-w-xs mb-8 leading-relaxed">
                            AI-powered blog automation for Next.js.
                        </p>
                        <div className="flex gap-4">
                            <Link href="#" className="text-text-tertiary hover:text-primary transition-colors">
                                <Twitter className="h-5 w-5" />
                                <span className="sr-only">Twitter</span>
                            </Link>
                            <Link href="#" className="text-text-tertiary hover:text-primary transition-colors">
                                <Github className="h-5 w-5" />
                                <span className="sr-only">GitHub</span>
                            </Link>
                            <Link href="#" className="text-text-tertiary hover:text-primary transition-colors">
                                <Linkedin className="h-5 w-5" />
                                <span className="sr-only">LinkedIn</span>
                            </Link>
                        </div>
                    </div>

                    <div className="flex flex-col gap-3">
                        <h3 className="font-display font-bold text-sm mb-1">Product</h3>
                        <Link href="/#features" className="text-sm text-text-secondary hover:text-foreground transition-colors">Features</Link>
                        <Link href="/pricing" className="text-sm text-text-secondary hover:text-foreground transition-colors">Pricing</Link>
                        <Link href="https://docs.autoblogwriter.app/" className="text-sm text-text-secondary hover:text-foreground transition-colors">Documentation</Link>
                    </div>

                    <div className="flex flex-col gap-3">
                        <h3 className="font-display font-bold text-sm mb-1">Resources</h3>
                        <Link href="/blog" className="text-sm text-text-secondary hover:text-foreground transition-colors">Blog</Link>
                        <Link href="/#how-it-works" className="text-sm text-text-secondary hover:text-foreground transition-colors">How It Works</Link>
                        <Link href="/#faq" className="text-sm text-text-secondary hover:text-foreground transition-colors">FAQ</Link>
                    </div>

                    <div className="flex flex-col gap-3">
                        <h3 className="font-display font-bold text-sm mb-1">Company</h3>
                        <Link href="/about" className="text-sm text-text-secondary hover:text-foreground transition-colors">About</Link>
                        <Link href="/contact" className="text-sm text-text-secondary hover:text-foreground transition-colors">Contact</Link>
                        <Link href="/terms" className="text-sm text-text-secondary hover:text-foreground transition-colors">Terms</Link>
                        <Link href="/privacy" className="text-sm text-text-secondary hover:text-foreground transition-colors">Privacy</Link>
                    </div>
                </div>

                <div className="mt-16 pt-8 border-t border-border text-sm text-text-tertiary">
                    <p>&copy; {new Date().getFullYear()} Autoblogwriter. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}
