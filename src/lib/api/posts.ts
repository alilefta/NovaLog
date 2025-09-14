import { Post, PostSummary } from "@/types/types";
import path from "path";
import fs from "fs";
import matter from "gray-matter";
import { z } from "zod";

// 1. Define the path to your content directory
const postsDirectory = path.join(process.cwd(), "src", "content", "articles");

const PostFrontmatterSchema = z.object({
	id: z.string(),
	title: z.string(),
	publishedAt: z.string().transform((str) => new Date(str)), // Convert string to Date
	authorId: z.string(),
	topicId: z.string(),
	isPublished: z.boolean(), // Zod knows this must be a true/false value
	excerpt: z.string().optional(),
	// ... add other fields you expect in your frontmatter
});

export function getAllPosts(): Post[] {
	const fileNames = fs.readdirSync(postsDirectory);
	const allPosts = fileNames.map((fileName) => {
		// Read the file
		const fullPath = path.join(postsDirectory, fileName);
		const fileContents = fs.readFileSync(fullPath, "utf8");

		// Parse frontmatter and content
		const { data: frontmatter, content } = matter(fileContents);

		// VALIDATE the frontmatter using the Zod schema
		const validatedFrontmatter = PostFrontmatterSchema.parse(frontmatter);

		// Get the slug from the filename
		const slug = fileName.replace(/\.mdx$/, "");

		const post: Post = {
			...validatedFrontmatter,
			slug,
			content,
			status: "published", // Default value; adjust as needed,
			createdAt: new Date(),
		};

		return post;
	});

	return allPosts.sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());
}

export async function getSortedPostSummaries(): Promise<PostSummary[]> {
	const allPosts = getAllPosts(); // Get all posts

	// Filter for only published posts and then map to the summary shape
	return allPosts
		.filter((post) => post.isPublished)
		.map((post) => ({
			id: post.id,
			title: post.title,
			slug: post.slug,
			excerpt: post.excerpt,
			authorId: post.authorId,
			isPublished: post.isPublished,
			publishedAt: post.publishedAt.toISOString(), // Convert Date back to string if needed by PostSummary
			topicId: post.topicId,
			// ... other summary fields
		}));
}

// 4. A helper function to get all possible slugs for `generateStaticParams`
export async function getAllPostSlugs() {
	const allPosts = getAllPosts();
	return allPosts.map((post) => ({
		slug: post.slug,
	}));
}

export async function getPostData(slug: string): Promise<Post | undefined> {
	const allPosts = getAllPosts();
	return allPosts.find((p) => p.slug === slug);
}
