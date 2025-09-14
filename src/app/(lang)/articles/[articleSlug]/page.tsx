import { getAllPosts, getPostData } from "@/lib/api/posts";
import { dictionary } from "@/lib/dictionary";
import { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import imageSample from "../../../../../public/articles/featured_article.png";
import Link from "next/link";
import avatarSample from "../../../../../public/avatars/alex-suprun-ZHvM3XIOHoE-unsplash.jpg";
import { Button } from "@/components/ui/button";
import { getAuthorById } from "@/lib/api/authors";
import { getTopicById } from "@/lib/api/topics";
import { getTagsByIds } from "@/lib/api/tags";
import { CustomMDX } from "@/mdx-components";
import Welcome from "@/content/articles/getting-started-with-nextjs-14.mdx";

interface ArticlePageProps {
	params: Promise<{
		articleSlug: string;
	}>;

	searchParams: string | string[] | undefined;
}

// export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
// 	const { articleSlug } = await params;

// 	const post = await getPostData(articleSlug);

// 	if (!post) {
// 		return {
// 			title: "Post Not Found",
// 		};
// 	}
// 	const author = await getAuthorById(post.authorId);

// 	if (!author) {
// 		throw new Error(`Author not found for ${post.slug}`);
// 	}

// 	return {
// 		title: `${post.title} | ${dictionary.appTitle}`,
// 		description: post.content.substring(0, 150),
// 		authors: [{ name: author.fullName }],
// 	};
// }

export async function generateStaticParams() {
	const posts = getAllPosts();

	return posts.map((post) => ({
		slug: post.slug,
	}));
}

export default async function ArticlePage({ params }: ArticlePageProps) {
	const { articleSlug } = await params;

	const post = await getPostData(articleSlug);
	if (!post) {
		notFound();
	}
	const author = await getAuthorById(post.authorId);
	const topic = await getTopicById(post.topicId);
	const tags = post.tagIds ? await getTagsByIds(post.tagIds) : [];

	if (!author) {
		throw new Error(`Author not found for ${post.slug}`);
	}

	if (!topic) {
		throw new Error(`Topic not found for ${post.slug}`);
	}

	return (
		<article className="w-full mx-auto">
			{/* Hero Section with Featured Image */}
			<div className="relative w-full aspect-[21/9] mb-12">
				<div className="absolute inset-0 bg-gradient-to-b from-black/30 to-transparent z-10" />
				<Image priority className="object-cover" src={imageSample} fill={true} alt={post.excerpt ?? post.title} />
			</div>

			{/* Main Content */}
			<div className="max-w-[min(65ch,90%)] mx-auto px-4 space-y-8 font-inter">
				{/* Categories and Tags Header */}
				<div className="flex flex-wrap items-center gap-3">
					{topic && (
						<Link
							href={`/categories/${topic.slug}`}
							style={{ backgroundColor: topic.color ? `${topic.color}20` : undefined }}
							className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium 
                                hover:opacity-80 transition-all duration-200"
						>
							{topic.title}
						</Link>
					)}

					{/* Keywords as pills */}
					{post.keywords && post.keywords.length > 0 && (
						<div className="flex flex-wrap gap-2">
							{post.keywords.map((keyword) => (
								<span
									key={keyword}
									className="px-2 py-1 text-xs rounded-full bg-gray-100 
                                    dark:bg-gray-800 text-gray-600 dark:text-gray-300"
								>
									{keyword}
								</span>
							))}
						</div>
					)}
				</div>

				{/* Title */}
				<h1
					className="text-4xl md:text-5xl font-poppins font-bold tracking-tight 
                    text-balance leading-tight"
				>
					{post.title}
				</h1>

				{/* Subtitle/Excerpt */}
				{post.excerpt && <p className="text-xl text-gray-600 dark:text-gray-300 font-medium">{post.excerpt}</p>}

				{/* Meta Information Bar */}
				<div className="flex items-center justify-between py-6 border-y border-gray-200 dark:border-gray-800">
					<div className="flex items-center gap-4">
						<Link href={`/authors/${author.username}`} className="group">
							<div className="relative">
								<Image
									src={author.avatar ?? avatarSample}
									width={56}
									height={56}
									className="rounded-full ring-2 ring-offset-2 ring-gray-200 dark:ring-gray-800 
                                        group-hover:ring-blue-500 transition-all duration-200"
									alt={author.username}
								/>
							</div>
						</Link>
						<div className="space-y-1">
							<h3 className="flex items-center gap-2">
								<Link
									className="font-semibold hover:text-blue-600 dark:hover:text-blue-400 
                                        transition-colors duration-200"
									href={`/authors/${author.username}`}
								>
									{author.fullName}
								</Link>
								{author.expertise && author.expertise.length > 0 && <span className="text-sm text-gray-500">{author.expertise[0]}</span>}
							</h3>
							<div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
								{post.publishedAt && (
									<>
										<time dateTime={post.publishedAt.toISOString()}>
											{post.publishedAt.toLocaleDateString("en-US", {
												month: "long",
												day: "numeric",
												year: "numeric",
											})}
										</time>
										<span>·</span>
									</>
								)}
								<span>{post.readingTime ?? "5"} min read</span>
								{post.viewCount !== undefined && (
									<>
										<span>·</span>
										<span>{post.viewCount.toLocaleString()} views</span>
									</>
								)}
							</div>
						</div>
					</div>

					<div className="flex items-center gap-3">
						<Button variant="outline" size="sm" className="gap-2">
							<span>Follow</span>
						</Button>
					</div>
				</div>

				{/* Article Content */}
				<div
					className="prose prose-lg dark:prose-invert 
                    prose-headings:font-poppins prose-headings:font-bold prose-headings:tracking-tight
                    prose-a:text-blue-600 dark:prose-a:text-blue-400 
                    prose-blockquote:border-l-blue-600 dark:prose-blockquote:border-l-blue-400
                    max-w-none pb-12"
				>
					<CustomMDX source={post.content} />
				</div>

				{/* Engagement Section */}
				<div className="flex items-center justify-between py-6 border-y border-gray-200 dark:border-gray-800">
					<div className="flex items-center gap-4">
						{post.likeCount !== undefined && <span className="text-sm text-gray-600 dark:text-gray-400">{post.likeCount.toLocaleString()} likes</span>}
						{post.commentCount !== undefined && post.commentsEnabled && <span className="text-sm text-gray-600 dark:text-gray-400">{post.commentCount.toLocaleString()} comments</span>}
					</div>
				</div>

				{/* Tags Section */}
				{tags && tags.length > 0 && (
					<div className="flex flex-wrap gap-2 py-8">
						{tags.map((tag) => (
							<Link
								key={tag.id}
								href={`/tags/${tag.slug}`}
								style={{ backgroundColor: tag.color ? `${tag.color}20` : undefined }}
								className="px-3 py-1 text-sm rounded-full hover:opacity-80 
                                    transition-colors duration-200 flex items-center gap-2"
							>
								{tag.icon && <span className="text-lg">{tag.icon}</span>}
								{tag.name}
							</Link>
						))}
					</div>
				)}

				{/* Series Information */}
				{post.series && (
					<div className="rounded-lg bg-gray-50 dark:bg-gray-800/50 p-6 mt-8">
						<h3 className="text-lg font-semibold mb-2">Part of series: {post.series.name}</h3>
						<p className="text-sm text-gray-600 dark:text-gray-400">Article {post.series.order} in the series</p>
					</div>
				)}
			</div>
		</article>
	);
}
