import { Author } from "@/types/types";

export const sampleAuthors: Author[] = [
	{
		id: "user_1",
		email: "john.doe@example.com",
		username: "johndoe",
		fullName: "John Doe",
		avatar: "/avatars/john-doe.jpg",
		emailVerified: true,
		twoFactorEnabled: false,
		registeredAt: new Date("2023-12-01"),
		lastLogin: new Date("2024-02-20"),
		bio: "Senior software engineer passionate about web development and open source.",
		location: "San Francisco, CA",
		website: "https://johndoe.dev",
		socialLinks: {
			twitter: "johndoe",
			github: "johndoe",
			linkedin: "john-doe-dev",
		},
		preferences: {
			theme: "system",
			emailNotifications: {
				newsletter: true,
				comments: true,
				mentions: true,
				marketing: false,
			},
			language: "en-US",
			timezone: "America/Los_Angeles",
		},
		role: "author",
		isActive: true,
		isBanned: false,
		expertise: ["JavaScript", "React", "TypeScript"],
		totalPosts: 15,
		totalComments: 45,
		totalLikes: 230,
		reputation: 4.8,
		subscription: {
			plan: "pro",
			startDate: new Date("2024-01-01"),
			status: "active",
			autoRenew: true,
		},
	},
	{
		id: "user_2",
		email: "sarah.smith@example.com",
		username: "sarahsmith",
		fullName: "Sarah Smith",
		avatar: "/avatars/sarah-smith.jpg",
		emailVerified: true,
		twoFactorEnabled: true,
		registeredAt: new Date("2023-11-15"),
		lastLogin: new Date("2024-02-21"),
		bio: "Tech editor and AI enthusiast. Writing about the future of technology.",
		location: "London, UK",
		socialLinks: {
			twitter: "sarahsmith_tech",
			linkedin: "sarah-smith-tech",
		},
		preferences: {
			theme: "dark",
			emailNotifications: {
				newsletter: true,
				comments: true,
				mentions: true,
				marketing: true,
			},
			language: "en-GB",
			timezone: "Europe/London",
		},
		role: "editor",
		isActive: true,
		isBanned: false,
		expertise: ["AI", "Machine Learning", "Tech Writing"],
		totalPosts: 32,
		totalComments: 128,
		totalLikes: 450,
		reputation: 4.9,
		subscription: {
			plan: "pro",
			startDate: new Date("2023-11-15"),
			status: "active",
			autoRenew: true,
		},
	},
	{
		id: "user_3",
		email: "alex.chen@example.com",
		username: "alexchen",
		fullName: "Alex Chen",
		emailVerified: true,
		twoFactorEnabled: false,
		registeredAt: new Date("2024-01-15"),
		lastLogin: new Date("2024-02-19"),
		bio: "Tech enthusiast and regular reader. Learning in public.",
		location: "Toronto, Canada",
		preferences: {
			theme: "light",
			emailNotifications: {
				newsletter: true,
				comments: false,
				mentions: true,
				marketing: false,
			},
			language: "en-CA",
			timezone: "America/Toronto",
		},
		role: "author",
		isActive: true,
		isBanned: false,
		totalComments: 12,
		totalLikes: 45,
		subscription: {
			plan: "free",
			startDate: new Date("2024-01-15"),
			status: "active",
			autoRenew: true,
		},
	},
];

export async function getAuthorByUsername(username: string): Promise<Author | undefined> {
	return sampleAuthors.find((user) => user.username === username);
}

export async function getAuthorById(id: string): Promise<Author | undefined> {
	return sampleAuthors.find((author) => author.id === id);
}

export async function getAuthors(limit?: number): Promise<Author[]> {
	return limit ? sampleAuthors.slice(0, limit) : sampleAuthors;
}
