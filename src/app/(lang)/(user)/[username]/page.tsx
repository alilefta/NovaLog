import { getAuthorByUsername } from "@/lib/api/authors";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import Link from "next/link";

interface UserPageParams {
	params: Promise<{
		username: string;
	}>;
}

export default async function UserPage({ params }: UserPageParams) {
	const { username } = await params;
	const cleanUsername = username.startsWith("@") ? username.substring(1) : username;

	const [profileUser] = await Promise.all([getAuthorByUsername(cleanUsername)]);

	if (!profileUser) {
		notFound();
	}

	const isOwnProfile = "sarahsmith" === cleanUsername;

	return (
		<div className="p-6 space-y-8 font-inter">
			{/* Header Section */}
			<div className="flex items-start justify-between">
				<div className="flex items-start gap-6">
					{/* Avatar */}
					<div className="relative">
						<Image src={profileUser.avatar ?? "/avatars/default.png"} alt={profileUser.fullName} width={120} height={120} className="rounded-full ring-4 ring-white dark:ring-gray-900" />
						{profileUser.isActive && (
							<span
								className="absolute bottom-1 right-1 size-4 bg-green-500 rounded-full 
                                ring-2 ring-white dark:ring-gray-900"
							/>
						)}
					</div>

					{/* User Info */}
					<div className="space-y-2">
						<h1 className="text-2xl font-bold">{profileUser.fullName}</h1>
						<p className="text-gray-500 dark:text-gray-400">@{profileUser.username}</p>
						{profileUser.bio && <p className="max-w-2xl text-gray-600 dark:text-gray-200 mt-4 text-lg tracking-tight">{profileUser.bio}</p>}
					</div>
				</div>

				{/* Action Buttons */}
				<div className="flex gap-3">
					{isOwnProfile ? (
						<Button variant="outline" asChild>
							<Link href={`/${cleanUsername}/edit-profile`}>Edit Profile</Link>
						</Button>
					) : (
						<Button>Follow</Button>
					)}
				</div>
			</div>

			{/* Stats & Info Grid */}
			<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
				{/* User Stats */}
				<div className="space-y-4 p-4 rounded-lg bg-gray-50 dark:bg-gray-800/50">
					<h3 className="font-semibold text-gray-900 dark:text-gray-100">Stats</h3>
					<div className="grid grid-cols-2 gap-4">
						<div>
							<p className="text-sm text-gray-500 dark:text-gray-400">Posts</p>
							<p className="text-2xl font-semibold">{profileUser.totalPosts ?? 0}</p>
						</div>
						<div>
							<p className="text-sm text-gray-500 dark:text-gray-400">Following</p>
							<p className="text-2xl font-semibold">{profileUser.followingAuthors?.length ?? 0}</p>
						</div>
					</div>
				</div>

				{/* Location & Website */}
				{(profileUser.location || profileUser.website) && (
					<div className="space-y-4 p-4 rounded-lg bg-gray-50 dark:bg-gray-800/50">
						<h3 className="font-semibold text-gray-900 dark:text-gray-100">Info</h3>
						<div className="space-y-2">
							{profileUser.location && <p className="text-sm text-gray-600 dark:text-gray-300">📍 {profileUser.location}</p>}
							{profileUser.website && (
								<Link href={profileUser.website} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline">
									🌐 {new URL(profileUser.website).hostname}
								</Link>
							)}
						</div>
					</div>
				)}

				{/* Member Since */}
				<div className="space-y-4 p-4 rounded-lg bg-gray-50 dark:bg-gray-800/50">
					<h3 className="font-semibold text-gray-900 dark:text-gray-100">Member</h3>
					<p className="text-sm text-gray-600 dark:text-gray-300">Joined {format(profileUser.registeredAt, "MMMM yyyy")}</p>
				</div>
			</div>

			{/* Expertise Tags */}
			{profileUser.expertise && profileUser.expertise.length > 0 && (
				<div className="pt-4">
					<h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3">Expertise</h3>
					<div className="flex flex-wrap gap-2">
						{profileUser.expertise.map((skill) => (
							<span
								key={skill}
								className="px-3 py-1 text-sm rounded-full bg-primary/10 
                                    text-primary dark:bg-primary/20"
							>
								{skill}
							</span>
						))}
					</div>
				</div>
			)}
		</div>
	);
}
