export default async function CategoryPage({ params }: { params: Promise<{ categorySlug: string }> }) {
	const { categorySlug } = await params;
	return <h1>{categorySlug}</h1>;
}
