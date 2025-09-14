import Image from "next/image";
import featuredImageExample from "../../../../public/articles/featured_article.png";
import avatarImageExample from "../../../../public/avatars/alex-suprun-ZHvM3XIOHoE-unsplash.jpg";
import { Tag } from "../../app/hero/Tag";
import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";
import { getPostData } from "@/lib/api/posts";
export async function Hero() {
	const tags = ["Tech", "Physics", "Life", "Lifestyle"];

	// featured sample
	const post = await getPostData("getting-started-with-nextjs-14");

	return (
		<div className="container lg:max-w-[82%] mx-auto px-4 py-6 md:px-6 from-0% to-30% bg-gradient-to-r dark:from-teal-700  from-teal-300  rounded-es-4xl rounded-xl">
			<section className="grid gap-6 lg:grid-cols-2 lg:gap-12">
				<Image src={featuredImageExample} alt="Beyond Resistance: Unraveling the Wonders of Superconductors" width={600} height={350} className="rounded-sm border-2 rounded-ee-4xl" />
				<div className="flex flex-col items-start justify-center space-y-4">
					<div className="flex items-center mt-4  md:mt-0 justify-between w-full">
						<div className="inline-block rounded-sm  text-slate-50 tracking-tight bg-gray-500 px-3 py-1 text-sm dark:bg-indigo-800">Featured</div>
						<div className="flex items-center space-x-1">
							<Heart size={18} /> <span>92K</span>
						</div>
					</div>
					<div className="space-x-2 flex items-center  mt-4">
						{tags.map((tag) => (
							<Tag key={tag} href={tag} title={tag} />
						))}
					</div>
					<h1 className="text-3xl font-bold tracking-tighter">
						<Link href={`/articles/${post.slug}`}>{post.title}</Link>
					</h1>

					<div className="flex items-center gap-2">
						<Image src={avatarImageExample} width={40} height={40} alt="Alex Suprun" className="rounded-full border-1 border-neutral-500 dark:border-neutral-100" />
						<div className="flex items-center gap-2">
							<h2 className="text-md font-medium">Alex Suprun</h2>
							<span>-</span>
							<p>{post.publishedAt}</p>
						</div>
					</div>

					<p className="max-w-[600px] font-inter prpiu text-gray-500 dark:text-gray-400">{post.content.substring(0, 90)}</p>

					<Link
						href={`/articles/${post.slug}`}
						className="mt-4 flex items-center justify-center dark:bg-indigo-600 bg-indigo-400 px-3 py-2 text-foreground rounded-md hover:bg-indigo-400/90 dark:hover:bg-indigo-600/50 transition-colors"
					>
						<span className="mr-1">Read More</span> <ArrowRight size={20} className="mt-[2px]" />
					</Link>
				</div>
			</section>
		</div>
	);
}
