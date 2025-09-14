"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookMarked, MessageSquare, Settings, User2, Users, Newspaper, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

export function ProfileSideNav({ username, isOwnProfile }: { username: string; isOwnProfile: boolean }) {
	const pathname = usePathname();

	const publicLinks = [
		{
			href: `/${username}`,
			label: "Profile",
			icon: User2,
			section: "Profile",
		},
		{
			href: `/${username}/articles`,
			label: "Articles",
			icon: Newspaper,
			section: "Content",
		},
		{
			href: `/${username}/comments`,
			label: "Comments",
			icon: MessageSquare,
			section: "Content",
		},
	];

	const privateLinks = [
		{
			href: `/${username}/bookmarks`,
			label: "Bookmarks",
			icon: BookMarked,
			section: "Personal",
		},
		{
			href: `/${username}/following`,
			label: "Following",
			icon: Users,
			section: "Personal",
		},
		{
			href: `/${username}/settings`,
			label: "Settings",
			icon: Settings,
			section: "Settings",
		},
	];

	const navLinks = isOwnProfile ? [...publicLinks, ...privateLinks] : publicLinks;

	// Group links by section
	const sections = navLinks.reduce((acc, link) => {
		if (!acc[link.section]) {
			acc[link.section] = [];
		}
		acc[link.section].push(link);
		return acc;
	}, {} as Record<string, typeof navLinks>);

	return (
		<aside className="w-full">
			<nav className="space-y-6">
				{Object.entries(sections).map(([sectionName, sectionLinks]) => (
					<div key={sectionName} className="space-y-2">
						<h3 className="px-4 text-sm font-medium text-gray-500 dark:text-gray-400">{sectionName}</h3>
						<div className="space-y-1">
							{sectionLinks.map((link) => {
								const Icon = link.icon;
								const isActive = pathname === link.href;
								return (
									<Link
										key={link.href}
										href={link.href}
										className={cn(
											"flex items-center gap-3 px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200",
											isActive ? "bg-primary/10 text-primary hover:bg-primary/20" : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
										)}
									>
										<Icon className="size-4" />
										<span>{link.label}</span>
									</Link>
								);
							})}
						</div>
					</div>
				))}
			</nav>
		</aside>
	);
}
