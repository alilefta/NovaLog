import { getAllTopics } from "@/lib/api/topics";
import Link from "next/link";
import { Twitter, Github, Linkedin, Rss } from "lucide-react";

export async function ArticlesSideBar() {
	const topics = await getAllTopics();
	return (
		<nav className="space-y-8 py-4 overflow-auto">
			{/* Featured topics */}
			<div className="space-y-4">
				<h2 className="text-lg font-semibold px-4 text-foreground/90">Topics</h2>
				<ul className="space-y-1">
					{topics.map((topic) => (
						<li key={topic.id}>
							<Link
								href={`/topics/${topic.slug}`}
								className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-foreground/70 
                                    hover:text-foreground hover:bg-gray-100 dark:hover:bg-gray-800/50 
                                    transition-colors duration-200 rounded-lg group"
							>
								{topic.color && <span className="size-2 rounded-full" style={{ backgroundColor: topic.color }} />}
								<span>{topic.title}</span>
								{topic.postCount && (
									<span
										className="ml-auto text-xs text-foreground/50 
                                        group-hover:text-foreground/70 transition-colors duration-200"
									>
										{topic.postCount}
									</span>
								)}
							</Link>
						</li>
					))}
				</ul>
			</div>

			{/* Quick Links */}
			<div className="space-y-4">
				<h2 className="text-lg font-semibold px-4 text-foreground/90">Quick Links</h2>
				<ul className="space-y-1">
					<li>
						<Link
							href="/articles/latest"
							className="flex items-center px-4 py-2 text-sm font-medium text-foreground/70 
                                hover:text-foreground hover:bg-gray-100 dark:hover:bg-gray-800/50 
                                transition-colors duration-200 rounded-lg"
						>
							Latest Articles
						</Link>
					</li>
					<li>
						<Link
							href="/articles/trending"
							className="flex items-center px-4 py-2 text-sm font-medium text-foreground/70 
                                hover:text-foreground hover:bg-gray-100 dark:hover:bg-gray-800/50 
                                transition-colors duration-200 rounded-lg"
						>
							Trending Now
						</Link>
					</li>
					<li>
						<Link
							href="/articles/featured"
							className="flex items-center px-4 py-2 text-sm font-medium text-foreground/70 
                                hover:text-foreground hover:bg-gray-100 dark:hover:bg-gray-800/50 
                                transition-colors duration-200 rounded-lg"
						>
							Featured Posts
						</Link>
					</li>
				</ul>
			</div>

			{/* Social Links */}
			<div className="space-y-4">
				<h2 className="text-lg font-semibold px-4 text-foreground/90">Connect With Us</h2>
				<ul className="space-y-1">
					<li>
						<Link
							href="https://twitter.com/novalog"
							target="_blank"
							rel="noopener noreferrer"
							className="flex items-center gap-3 px-4 py-2 text-sm font-medium text-foreground/70 
                                hover:text-foreground hover:bg-gray-100 dark:hover:bg-gray-800/50 
                                transition-colors duration-200 rounded-lg group"
						>
							<Twitter className="size-4" />
							Twitter
						</Link>
					</li>
					<li>
						<Link
							href="https://github.com/novalog"
							target="_blank"
							rel="noopener noreferrer"
							className="flex items-center gap-3 px-4 py-2 text-sm font-medium text-foreground/70 
                                hover:text-foreground hover:bg-gray-100 dark:hover:bg-gray-800/50 
                                transition-colors duration-200 rounded-lg group"
						>
							<Github className="size-4" />
							GitHub
						</Link>
					</li>
					<li>
						<Link
							href="https://linkedin.com/company/novalog"
							target="_blank"
							rel="noopener noreferrer"
							className="flex items-center gap-3 px-4 py-2 text-sm font-medium text-foreground/70 
                                hover:text-foreground hover:bg-gray-100 dark:hover:bg-gray-800/50 
                                transition-colors duration-200 rounded-lg group"
						>
							<Linkedin className="size-4" />
							LinkedIn
						</Link>
					</li>
					<li>
						<Link
							href="/rss.xml"
							className="flex items-center gap-3 px-4 py-2 text-sm font-medium text-foreground/70 
                                hover:text-foreground hover:bg-gray-100 dark:hover:bg-gray-800/50 
                                transition-colors duration-200 rounded-lg group"
						>
							<Rss className="size-4" />
							RSS Feed
						</Link>
					</li>
				</ul>
			</div>
		</nav>
	);
}
