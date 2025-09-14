export interface Post {
	// Required fields
	id: string;
	title: string;
	slug: string;
	content: string;
	createdAt: Date;

	// Optional metadata
	excerpt?: string;
	featuredImage?: {
		url: string;
		alt: string;
		caption?: string;
	};
	authorId: string;

	// SEO and visibility
	isPublished: boolean;
	publishedAt: Date;
	updatedAt?: Date;
	metaDescription?: string;
	keywords?: string[];

	// Categorization
	topicId: string;
	tagIds?: string[]; // Array of Tag objects instead of strings

	// Analytics and engagement
	viewCount?: number;
	likeCount?: number;
	readingTime?: number; // in minutes

	// Comments and interaction
	commentCount?: number;
	commentsEnabled?: boolean;

	// Additional features
	status: "draft" | "published" | "archived" | "scheduled";
	scheduledPublishDate?: Date;
	locale?: string;
	translations?: {
		[key: string]: {
			title: string;
			content: string;
			excerpt?: string;
		};
	};

	// Related content
	series?: {
		id: string;
		name: string;
		order: number;
	};
	relatedPosts?: string[]; // Array of post IDs
}

export type PostSummary = {
	id: string;
	title: string;
	slug: string;
	excerpt?: string;
	featuredImage?: {
		url: string;
		alt: string;
	};
	authorId: string;
	isPublished: boolean;
	publishedAt: string;
	topicId: string;
	tagIds?: string[]; // Only essential tag fields

	// Analytics and engagement
	viewCount?: number;
	likeCount?: number;
	readingTime?: number; // in minutes

	// Comments and interaction
	commentCount?: number;
};

// export interface Author {
// 	id: string;
// 	username: string;
// 	fullName: string;
// 	email: string;
// 	avatar?: string;
// 	bio?: string;
// 	socialLinks?: {
// 		twitter?: string;
// 		github?: string;
// 		linkedin?: string;
// 		website?: string;
// 	};
// 	role?: "admin" | "author" | "editor";
// 	expertise?: string[];
// }

export interface Topic {
	id: string;
	title: string;
	slug: string;
	description?: string;
	featuredImage?: {
		url: string;
		alt: string;
	};
	parentTopic?: string; // ID of parent category for hierarchical organization
	order?: number; // For custom sorting
	color?: string; // For UI customization
	postCount?: number; // Number of posts in this category
	metadata?: {
		seoTitle?: string;
		seoDescription?: string;
		keywords?: string[];
	};
	isActive: boolean;
	createdAt: Date;
	updatedAt?: Date;
}

export interface Tag {
	id: string;
	name: string;
	slug: string;
	description?: string;
	color?: string;
	icon?: string;
	postCount?: number;
	isActive: boolean;
	createdAt: Date;
	updatedAt?: Date;
}

export interface Author {
	// Core user data
	id: string;
	email: string;
	username: string;
	fullName: string;
	avatar?: string;

	// Authentication & Security
	passwordHash?: string;
	emailVerified: boolean;
	twoFactorEnabled: boolean;
	lastLogin?: Date;
	lastPasswordChange?: Date;
	registeredAt: Date;

	expertise?: string[];

	// Profile information
	bio?: string;
	location?: string;
	website?: string;
	socialLinks?: {
		twitter?: string;
		github?: string;
		linkedin?: string;
		instagram?: string;
	};

	// Preferences & Settings
	preferences: {
		theme: "light" | "dark" | "system";
		emailNotifications: {
			newsletter: boolean;
			comments: boolean;
			mentions: boolean;
			marketing: boolean;
		};
		language: string;
		timezone?: string;
	};

	// Role & Permissions
	role: "author" | "editor" | "admin";
	permissions?: string[];
	isActive: boolean;
	isBanned: boolean;
	banReason?: string;

	// Content & Engagement
	bookmarks?: string[]; // Array of post IDs
	followingAuthors?: string[]; // Array of author IDs
	followingTopics?: string[]; // Array of topic IDs
	readingHistory?: {
		postId: string;
		readAt: Date;
		progress?: number;
	}[];

	// Analytics & Metrics
	totalPosts?: number;
	totalComments?: number;
	totalLikes?: number;
	reputation?: number;

	// Subscription & Payment (if applicable)
	subscription?: {
		plan: "free" | "premium" | "pro";
		startDate: Date;
		endDate?: Date;
		status: "active" | "canceled" | "expired";
		autoRenew: boolean;
	};

	// System fields
	updatedAt?: Date;
	deletedAt?: Date;
}
