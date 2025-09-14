"use client";

import { dictionary } from "@/lib/dictionary";
import Link from "next/link";
import { ThemeToggle } from "../app/header/ThemeToggle";
import { LiveSearch } from "../app/header/LiveSearch";
import { Button } from "../ui/button";
import { User } from "lucide-react";
import { useEffect, useState } from "react";
import clsx from "clsx";

export function Header() {
	const [scrolled, setScrolled] = useState(false);

	useEffect(() => {
		const handleScroll = () => {
			const isScrolled = window.scrollY > 20;
			setScrolled(isScrolled);
		};

		// Initial check
		handleScroll();

		window.addEventListener("scroll", handleScroll, { passive: true });
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);
	return (
		<header className={clsx("sticky top-0 z-50 w-full border-b backdrop-blur-lg transition-all duration-200", scrolled ? "bg-background/75 border-border" : "bg-background/50 border-transparent")}>
			<div className="container mx-auto px-4">
				<div className="flex h-16 items-center justify-between">
					{/* Logo */}
					<Link href="/" className="relative group">
						<span
							className="font-poppins font-black text-2xl bg-gradient-to-r from-primary/90 to-indigo-600 
                            bg-clip-text text-transparent transition-all duration-200 group-hover:to-primary"
						>
							{dictionary.appTitle}
						</span>
					</Link>

					{/* Navigation */}
					<nav className="flex items-center gap-6">
						<ul className="flex items-center gap-1">
							<li>
								<Link
									href="/articles"
									className="px-4 py-2 text-sm font-medium text-foreground/60 
                                        hover:text-foreground transition-colors rounded-md hover:bg-accent"
								>
									Articles
								</Link>
							</li>
							<li>
								<Link
									href="/topics"
									className="px-4 py-2 text-sm font-medium text-foreground/60 
                                        hover:text-foreground transition-colors rounded-md hover:bg-accent"
								>
									Topics
								</Link>
							</li>
						</ul>

						{/* Actions */}
						<div className="flex items-center gap-2">
							<LiveSearch className="w-[200px] lg:w-[300px]" />
							<ThemeToggle />
							<Button variant="outline" size="sm" className="gap-2 font-medium">
								<User className="size-4" />
								<span>Login</span>
							</Button>
						</div>
					</nav>
				</div>
			</div>
		</header>
	);
}
