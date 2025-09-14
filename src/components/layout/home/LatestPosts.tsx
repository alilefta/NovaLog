import { getSortedPostData } from "@/lib/api/posts";
import { PostCard } from "../../app/shared/PostCard";
import { Button } from "@/components/ui/button";

export async function LatestPosts() {
	const posts = await getSortedPostData();
	return (
		<section className="container mx-auto px-6 md:px-12 space-y-6 ">
			<h2 className="text-2xl font-poppins text-center">Latest Posts</h2>
			<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-12 justify-center">
				{posts.map((post) => (
					<PostCard post={post} key={post.id} />
				))}
			</div>
			<div className="w-full flex items-center justify-center">{posts.length > 6 ? <Button>Load More</Button> : ""}</div>
		</section>
	);
}
