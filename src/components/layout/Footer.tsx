import Link from "next/link";
import { Twitter, Github, Linkedin } from "lucide-react";

const footerSections = [
	{
		title: "Articles",
		links: [
			{ href: "/articles/featured", label: "Featured" },
			{ href: "/articles/latest", label: "Latest" },
			{ href: "/articles/trending", label: "Trending" },
			{ href: "/categories", label: "Categories" },
		],
	},
	{
		title: "Resources",
		links: [
			{ href: "/about", label: "About Us" },
			{ href: "/contact", label: "Contact" },
			{ href: "/privacy", label: "Privacy Policy" },
			{ href: "/terms", label: "Terms of Use" },
		],
	},
	{
		title: "Community",
		links: [
			{ href: "/authors", label: "Authors" },
			{ href: "/newsletter", label: "Newsletter" },
			{ href: "/rss", label: "RSS Feed" },
			{ href: "/contribute", label: "Write for Us" },
		],
	},
];

const socialLinks = [
	{ href: "https://twitter.com/novalog", icon: Twitter, label: "Twitter" },
	{ href: "https://github.com/novalog", icon: Github, label: "GitHub" },
	{ href: "https://linkedin.com/company/novalog", icon: Linkedin, label: "LinkedIn" },
];

export function Footer() {
	const year = new Date().getFullYear();

	return (
		<footer className="bg-gray-50 dark:bg-gray-900/50 border-t border-gray-200 dark:border-gray-800">
			<div className="container mx-auto px-4 py-12">
				<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mb-8">
					{footerSections.map((section) => (
						<div key={section.title} className="space-y-4">
							<h3 className="font-semibold text-foreground/90">{section.title}</h3>
							<ul className="space-y-2">
								{section.links.map((link) => (
									<li key={link.href}>
										<Link
											href={link.href}
											className="text-sm text-foreground/60 hover:text-foreground 
                                                transition-colors duration-200"
										>
											{link.label}
										</Link>
									</li>
								))}
							</ul>
						</div>
					))}
				</div>

				<div
					className="flex flex-col md:flex-row items-center justify-between pt-8 
                    border-t border-gray-200 dark:border-gray-800"
				>
					<p className="text-sm text-foreground/60 mb-4 md:mb-0">© {year} NovaLog. All rights reserved.</p>
					<div className="flex items-center gap-4">
						{socialLinks.map((link) => {
							const Icon = link.icon;
							return (
								<Link
									key={link.href}
									href={link.href}
									target="_blank"
									rel="noopener noreferrer"
									className="text-foreground/60 hover:text-foreground 
                                        transition-colors duration-200"
								>
									<Icon className="size-5" />
									<span className="sr-only">{link.label}</span>
								</Link>
							);
						})}
					</div>
				</div>
			</div>
		</footer>
	);
}
