import { Hero } from "@/components/layout/home/Hero";
import { LatestPosts } from "@/components/layout/home/LatestPosts";

export default function Home() {
	//	const t = useTranslations();
	return (
		<main className="relative w-full py-12 md:py-24 space-y-6 md:space-y-12">
			<Hero />
			<LatestPosts />
		</main>
	);
}
