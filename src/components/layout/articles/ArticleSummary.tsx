import { PostSummary } from "@/types/types";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Bookmark } from "lucide-react";
import { getTopicById } from "@/lib/api/topics";
import { getAuthorById } from "@/lib/api/authors";

interface ArticleSummaryProps {
	article: PostSummary;
	variant?: "default" | "compact" | "horizontal";
	className?: string;
}

export async function ArticleSummary({ article, variant = "default", className }: ArticleSummaryProps) {
	const isHorizontal = variant === "horizontal";
	const isCompact = variant === "compact";

	const topic = await getTopicById(article.topicId);
	const author = await getAuthorById(article.authorId);

	if (!author) {
		throw new Error(`Author for article ${article.slug} not found`);
	}

	return (
		<article className={cn("group relative rounded-xl overflow-hidden", isHorizontal ? "grid grid-cols-2 gap-6" : "flex flex-col", className)}>
			{/* Featured Image */}
			<div className={cn("relative overflow-hidden rounded-lg", isHorizontal ? "h-full" : "aspect-[16/9]", isCompact ? "aspect-[2/1]" : "")}>
				<Image
					src={article.featuredImage?.url ?? "/articles/featured_article.png"}
					alt={article.featuredImage?.alt ?? article.title}
					fill
					className="object-cover transition-transform duration-300 group-hover:scale-105"
				/>
				<div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
			</div>

			{/* Content */}
			<div className={cn("flex flex-col", isCompact ? "p-4" : "p-6", isHorizontal ? "justify-between" : "flex-1")}>
				{/* Category & Meta */}
				<div className="flex items-center justify-between gap-4 mb-3">
					{topic && (
						<Link
							href={`/categories/${topic.slug}`}
							className="text-sm font-medium text-primary hover:text-primary/80 
                                transition-colors duration-200"
						>
							{topic.title}
						</Link>
					)}
					<Button variant="ghost" size="icon" className="h-8 w-8">
						<Bookmark className="h-4 w-4" />
					</Button>
				</div>

				{/* Title & Excerpt */}
				<div>
					<Link href={`/articles/${article.slug}`}>
						<h3 className={cn("font-bold tracking-tight hover:text-primary/90 transition-colors duration-200", isCompact ? "text-lg" : "text-2xl", "line-clamp-2 mb-2")}>
							{article.title}
						</h3>
					</Link>
					{!isCompact && article.excerpt && <p className="text-muted-foreground line-clamp-2 mb-4">{article.excerpt}</p>}
				</div>

				{/* Author & Date */}
				<div className="flex items-center gap-3 mt-auto">
					{author.avatar && <Image src={author.avatar} alt={author.fullName} width={32} height={32} className="rounded-full" />}
					<div className="flex flex-col">
						<Link href={`/authors/${author.username}`} className="text-sm font-medium hover:text-primary transition-colors duration-200">
							{author.fullName}
						</Link>
						{article.publishedAt && <time className="text-xs text-muted-foreground">{format(article.publishedAt, "MMM d, yyyy")}</time>}
					</div>
				</div>
			</div>
		</article>
	);
}
