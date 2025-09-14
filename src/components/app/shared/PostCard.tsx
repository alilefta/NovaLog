import { Post, PostSummary } from "@/types/types";
import Image from "next/image";
import Link from "next/link";
import imageSample from "../../../../public/articles/featured_article.png";
import { Button } from "@/components/ui/button";
import { Bookmark } from "lucide-react";
import { Tag } from "../hero/Tag";
import clsx from "clsx";
import { getAuthorById } from "@/lib/api/authors";

export async function PostCard({ post, size }: { post: PostSummary; size?: "full" | "md" }) {
	const author = await getAuthorById(post.authorId);

	if (!author) {
		throw new Error(`Author not found for ${post.slug}`);
	}

	return (
		<article
			className={clsx(
				`relative rounded-xl bg-white dark:bg-gray-900/80 border border-gray-200 dark:border-gray-800 shadow-md px-6 py-6 space-y-4 hover:shadow-xl transition-all duration-200 hover:scale-[1.01]`
			)}
		>
			<div className="relative overflow-hidden rounded-lg group">
				<Image src={imageSample} width={1900} height={1080} alt={post.excerpt ?? post.title} className="rounded-lg transition-transform duration-300 group-hover:scale-105" />
				<div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/20 rounded-lg pointer-events-none" />
			</div>
			<div className="flex items-center justify-between">
				<div className="flex items-center space-x-2">
					<p className="text-sm text-gray-400">
						By{" "}
						<Link href={`/author/${author.username}`} className="font-medium hover:underline text-gray-600 dark:text-gray-300">
							{author.fullName}
						</Link>{" "}
					</p>
					<p className="text-gray-400">
						• <span>{`${post.publishedAt}`}</span>
					</p>
				</div>

				<Button className="bg-transparent size-7 hover:bg-transparent hover:*:text-gray-500 hover:dark:*:text-gray-500 cursor-pointer">
					<Bookmark className="text-gray-400/80 dark:text-gray-600 size-6" />
				</Button>
			</div>
			<h2 className="text-xl font-bold font-poppins tracking-tighter">
				<Link href={`/articles/${post.slug}`} className=" hover:underline">
					{post.title}
				</Link>
			</h2>
			<p className="text-gray-500 -mt-2">{post.excerpt}...</p>

			<div className="flex flex-wrap gap-2 mt-2">
				<Tag title="Tech" href="/" />
				<Tag title="Physics" href="/" />
			</div>
		</article>
	);
}
