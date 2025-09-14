import { Tag } from "@/types/types";

export const sampleTags: Tag[] = [
	{
		id: "tag_1",
		name: "JavaScript",
		slug: "javascript",
		description: "JavaScript programming language and ecosystem",
		color: "#F7DF1E",
		icon: "⚡",
		postCount: 25,
		isActive: true,
		createdAt: new Date("2024-01-01"),
		updatedAt: new Date("2024-02-20"),
	},
	{
		id: "tag_2",
		name: "React",
		slug: "react",
		description: "React.js framework and related technologies",
		color: "#61DAFB",
		icon: "⚛️",
		postCount: 32,
		isActive: true,
		createdAt: new Date("2024-01-01"),
	},
	{
		id: "tag_3",
		name: "TypeScript",
		slug: "typescript",
		description: "TypeScript language and best practices",
		color: "#3178C6",
		icon: "📘",
		postCount: 18,
		isActive: true,
		createdAt: new Date("2024-01-01"),
	},
	{
		id: "tag_4",
		name: "Next.js",
		slug: "nextjs",
		description: "Next.js framework tutorials and tips",
		color: "#000000",
		icon: "▲",
		postCount: 15,
		isActive: true,
		createdAt: new Date("2024-01-01"),
	},
	{
		id: "tag_5",
		name: "Web Development",
		slug: "web-development",
		description: "General web development topics",
		color: "#FF6B6B",
		icon: "🌐",
		postCount: 45,
		isActive: true,
		createdAt: new Date("2024-01-01"),
	},
	{
		id: "tag_6",
		name: "UI/UX",
		slug: "ui-ux",
		description: "User Interface and User Experience design",
		color: "#845EC2",
		icon: "🎨",
		postCount: 12,
		isActive: true,
		createdAt: new Date("2024-01-01"),
	},
];

export async function getTagById(id: string): Promise<Tag | undefined> {
	return sampleTags.find((tag) => tag.id === id);
}

export async function getTags(count?: number): Promise<Tag[]> {
	return count ? sampleTags.slice(0, count) : sampleTags;
}

export async function getTagsByIds(ids: string[]): Promise<Tag[]> {
	return sampleTags.filter((tag) => ids.includes(tag.id));
}
