import { ProfileSideNav } from "@/components/layout/users/ProfileSideNav";

interface UserLayoutProps {
	children: React.ReactNode;
	params: Promise<{
		username: string;
	}>;
}

export default async function UserLayout({ children, params }: UserLayoutProps) {
	const { username } = await params;
	const currentUser = "sarahsmith";
	const isOwnProfile = currentUser === username;

	return (
		<div className="container mx-auto px-4 py-8">
			<div className="grid lg:grid-cols-12 gap-8">
				{/* Sidebar */}
				<aside className="lg:col-span-3">
					<div className="sticky top-24">
						<ProfileSideNav username={username} isOwnProfile={isOwnProfile} />
					</div>
				</aside>

				{/* Main Content */}
				<main className="lg:col-span-9">
					<div className="bg-white dark:bg-gray-900/50 rounded-xl shadow-sm">{children}</div>
				</main>
			</div>
		</div>
	);
}
