"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="fixed top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold group-hover:scale-110 transition-transform duration-300">
              O
            </div>
            <span className="text-xl font-bold tracking-tight">OnO Electric</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/#services" className="text-sm font-medium transition-colors hover:text-primary">
              Services
            </Link>
            <Link href="/learn-more" className="text-sm font-medium transition-colors hover:text-primary">
              About Solar
            </Link>
            <Link href="/financial-assistance" className="text-sm font-medium transition-colors hover:text-primary">
              Financing
            </Link>
            <Link href="/installation-process" className="text-sm font-medium transition-colors hover:text-primary">
              Installation
            </Link>
            <Link href="/faq" className="text-sm font-medium transition-colors hover:text-primary">
              FAQ
            </Link>
            <Button asChild className="hover:scale-105 transition-transform duration-300">
              <Link href="/#contact">Get a Quote</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-foreground hover:bg-muted rounded-lg transition-colors"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-b bg-background animate-in slide-in-from-top-5 duration-300">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-3">
            <Link
              href="/#services"
              className="text-sm font-medium py-2 px-3 hover:bg-muted rounded-lg transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Services
            </Link>
            <Link
              href="/learn-more"
              className="text-sm font-medium py-2 px-3 hover:bg-muted rounded-lg transition-colors"
              onClick={() => setIsOpen(false)}
            >
              About Solar
            </Link>
            <Link
              href="/financial-assistance"
              className="text-sm font-medium py-2 px-3 hover:bg-muted rounded-lg transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Financing
            </Link>
            <Link
              href="/installation-process"
              className="text-sm font-medium py-2 px-3 hover:bg-muted rounded-lg transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Installation
            </Link>
            <Link
              href="/faq"
              className="text-sm font-medium py-2 px-3 hover:bg-muted rounded-lg transition-colors"
              onClick={() => setIsOpen(false)}
            >
              FAQ
            </Link>
            <Button asChild className="w-full">
              <Link href="/#contact" onClick={() => setIsOpen(false)}>
                Get a Quote
              </Link>
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}