"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Search, X, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface NavbarProps {
  onSearch: (query: string) => void
}

export default function Navbar({ onSearch }: NavbarProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSearch(searchQuery)
  }

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value)
    onSearch(e.target.value)
  }

  const clearSearch = () => {
    setSearchQuery("")
    onSearch("")
    setIsSearchOpen(false)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled ? "bg-black bg-opacity-90" : "bg-gradient-to-b from-black to-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          <div className="flex items-center">
            <a href="/" className="flex items-center">
              <h1 className="text-primary font-bold text-2xl md:text-3xl">MovieFlix</h1>
            </a>

            <nav className="hidden md:flex ml-10 space-x-6">
              <a href="/" className="text-white hover:text-primary transition">
                Home
              </a>
              <a href="#movies" className="text-white hover:text-primary transition">
                Movies
              </a>
              <a href="#tvshows" className="text-white hover:text-primary transition">
                TV Shows
              </a>
            </nav>
          </div>

          <div className="flex items-center">
            {isSearchOpen ? (
              <form onSubmit={handleSearchSubmit} className="relative">
                <Input
                  type="text"
                  placeholder="Search movies & TV shows..."
                  value={searchQuery}
                  onChange={handleSearchChange}
                  className="w-[200px] md:w-[300px] bg-gray-900 border-gray-700 focus:border-primary"
                  autoFocus
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={clearSearch}
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
                  >
                    <X size={18} />
                  </button>
                )}
              </form>
            ) : (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsSearchOpen(true)}
                className="text-white hover:text-primary hover:bg-transparent"
              >
                <Search size={20} />
              </Button>
            )}

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden ml-2 text-white hover:text-primary hover:bg-transparent"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <Menu size={24} />
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-black bg-opacity-95 py-4 px-4 fade-in">
          <nav className="flex flex-col space-y-4">
            <a href="/" className="text-white hover:text-primary transition py-2">
              Home
            </a>
            <a href="#movies" className="text-white hover:text-primary transition py-2">
              Movies
            </a>
            <a href="#tvshows" className="text-white hover:text-primary transition py-2">
              TV Shows
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
