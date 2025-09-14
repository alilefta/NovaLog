import "server-only";
import { Topic } from "@/types/types";

export const sampleTopics: Topic[] = [
	{
		id: "cat_1",
		title: "Web Development",
		slug: "web-development",
		description: "Articles about modern web development techniques and technologies",
		color: "#3b82f6",
		isActive: true,
		createdAt: new Date("2024-01-01"),
		postCount: 3,
	},
	{
		id: "cat_2",
		title: "Artificial Intelligence",
		slug: "artificial-intelligence",
		description: "Exploring AI applications in software development",
		color: "#8b5cf6",
		isActive: true,
		createdAt: new Date("2024-01-01"),
		postCount: 1,
	},
	{
		id: "cat_3",
		title: "TypeScript",
		slug: "typescript",
		description: "Deep dives into TypeScript features and best practices",
		color: "#3178c6",
		isActive: true,
		createdAt: new Date("2024-01-01"),
		postCount: 1,
	},
	{
		id: "cat_4",
		title: "CSS & Design",
		slug: "css-design",
		description: "Modern CSS techniques and design principles",
		color: "#06b6d4",
		isActive: true,
		createdAt: new Date("2024-01-01"),
		postCount: 1,
	},
];

export async function getAllTopics(limit?: number) {
	if (limit) {
		return sampleTopics.slice(0, limit);
	}
	return sampleTopics;
}

export async function getTopicBySlug(slug: string) {
	return sampleTopics.find((c) => c.slug === slug);
}

export async function getTopicById(id: string) {
	return sampleTopics.find((p) => p.id === id);
}
