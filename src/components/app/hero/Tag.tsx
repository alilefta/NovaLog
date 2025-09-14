import Link from "next/link";

interface TagProps {
	className?: string;
	title: string;
	href: string;
}

export function Tag({ href, title, className }: TagProps) {
	return (
		<Link href={href} className={`dark:bg-teal-800 dark:text-slate-50 bg-teal-100 text-teal-900 font-semibold text-sm rounded-xl py-1 px-3 text-md ${className}`}>
			{title}
		</Link>
	);
}
