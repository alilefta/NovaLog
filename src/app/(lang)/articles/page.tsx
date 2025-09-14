import { getSortedPostSummaries } from "@/lib/api/posts";
import { dictionary } from "@/lib/dictionary";
import { Metadata } from "next";
import Link from "next/link";
import { ArticleSummary } from "@/components/layout/articles/ArticleSummary";

interface ArticlesPageProps {
	searchParams: string | string[] | undefined;
}

export const metadata: Metadata = {
	title: `Articles | ${dictionary.appTitle}`,
	description: "Top Posts Picks",
};

export default async function ArticlesPage({}: ArticlesPageProps) {
	const articles = await getSortedPostSummaries();
	const featuredArticles = articles.filter((a) => a.viewCount && a.viewCount > 1000).slice(0, 3);
	const latestArticles = articles;
	const trendingArticles = articles.sort((a, b) => (b.likeCount ?? 0) - (a.likeCount ?? 0)).slice(0, 4);

	return (
		<main className="min-h-screen bg-gradient-to-b from-background to-background/95">
			{/* Hero Section with Featured Articles */}
			<section className="relative w-full bg-gradient-to-b from-primary/5 to-background/95 pb-12">
				<div className="container mx-auto px-4 py-12 space-y-8">
					<div className="flex items-center justify-between mb-8">
						<h2 className="text-3xl font-bold font-poppins">Featured Stories</h2>
						<Link href="/articles/featured" className="text-primary hover:text-primary/80 transition-colors duration-200">
							View all
						</Link>
					</div>
					<div className="grid lg:grid-cols-3 md:grid-cols-2 gap-6">
						{featuredArticles.map((article) => (
							<ArticleSummary
								key={article.id}
								article={article}
								className="bg-white dark:bg-gray-900/50 shadow-lg hover:shadow-xl 
                                    transition-all duration-300 hover:-translate-y-1"
							/>
						))}
					</div>
				</div>
			</section>

			{/* Latest Articles Section */}
			<section className="container mx-auto px-4 py-12">
				<div className="flex items-center justify-between mb-8">
					<h2 className="text-2xl font-bold font-poppins">Latest Articles</h2>
					<Link href="/articles/latest" className="text-primary hover:text-primary/80 transition-colors duration-200">
						See more
					</Link>
				</div>
				<div className="grid lg:grid-cols-3 md:grid-cols-2 gap-6">
					{latestArticles.map((article) => (
						<ArticleSummary
							key={article.id}
							article={article}
							variant="compact"
							className="bg-white/50 dark:bg-gray-900/30 hover:bg-white/80 
                                dark:hover:bg-gray-900/50 transition-all duration-300"
						/>
					))}
				</div>
			</section>

			{/* Trending Section */}
			<section className="container mx-auto px-4 py-12">
				<div className="flex items-center justify-between mb-8">
					<h2 className="text-2xl font-bold font-poppins">Trending Now</h2>
					<Link href="/articles/trending" className="text-primary hover:text-primary/80 transition-colors duration-200">
						View all trending
					</Link>
				</div>
				<div className="grid lg:grid-cols-2 gap-6">
					{trendingArticles.map((article) => (
						<ArticleSummary
							key={article.id}
							article={article}
							variant="horizontal"
							className="bg-white/50 dark:bg-gray-900/30 hover:bg-white/80 
                                dark:hover:bg-gray-900/50 transition-all duration-300"
						/>
					))}
				</div>
			</section>
		</main>
	);
}
