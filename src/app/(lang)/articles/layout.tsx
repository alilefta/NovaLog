import { ArticlesSideBar } from "@/components/layout/articles/ArticlesSideBar";
import { Footer } from "@/components/layout/Footer";

interface ArticlesLayoutProps {
	children: React.ReactNode;
}

export default function ArticlesLayout({ children }: ArticlesLayoutProps) {
	return (
		<div className="min-h-screen bg-gradient-to-b from-background to-background/95">
			<div className="container mx-auto">
				<div className="grid lg:grid-cols-12 gap-x-8 relative">
					{/* Sidebar */}
					<aside className="hidden lg:block lg:col-span-3 xl:col-span-2">
						<div className="sticky top-24 overflow-y-auto max-h-[calc(100vh-8rem)]">
							<ArticlesSideBar />
						</div>
					</aside>

					{/* Main Content */}
					<main className="lg:col-span-9 xl:col-span-8 min-h-screen pb-16">{children}</main>

					{/* Right Sidebar - Optional for larger screens */}
					<aside className="hidden xl:block xl:col-span-2">
						<div className="sticky top-24 space-y-8">{/* Add trending tags, newsletter signup, etc. */}</div>
					</aside>
				</div>
			</div>
			<Footer />
		</div>
	);
}
