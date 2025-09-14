import { MDXComponents } from "mdx/types";
import { MDXRemote, MDXRemoteProps } from "next-mdx-remote/rsc";
import Image, { ImageProps } from "next/image";
import { ArticleCodeSnippet } from "./components/layout/articles/ArticleCodeSnippet";

const components = {
	h1: ({ children }) => <h1 className="scroll-m-20 text-4xl font-bold tracking-tight mb-8 mt-12 first:mt-0">{children}</h1>,
	h2: ({ children }) => <h2 className="scroll-m-20 text-3xl font-semibold tracking-tight mt-10 mb-6">{children}</h2>,
	h3: ({ children }) => <h3 className="scroll-m-20 text-2xl font-semibold tracking-tight mt-8 mb-4">{children}</h3>,
	h4: ({ children }) => <h4 className="scroll-m-20 text-xl font-semibold tracking-tight mt-6 mb-3">{children}</h4>,
	p: ({ children }) => <p className="leading-7 [&:not(:first-child)]:mt-6 text-gray-600 dark:text-gray-300">{children}</p>,
	ul: ({ children }) => <ul className="my-6 ml-6 list-disc [&>li]:mt-2 text-gray-600 dark:text-gray-300">{children}</ul>,
	ol: ({ children }) => <ol className="my-6 ml-6 list-decimal [&>li]:mt-2 text-gray-600 dark:text-gray-300">{children}</ol>,
	li: ({ children }) => <li className="leading-7">{children}</li>,
	blockquote: ({ children }) => <blockquote className="mt-6 border-l-4 border-primary/60 pl-6 italic text-gray-700 dark:text-gray-300">{children}</blockquote>,
	a: ({ children, href }) => (
		<a
			href={href}
			className="font-medium text-primary underline underline-offset-4 hover:text-primary/80 transition-colors"
			target={href?.startsWith("http") ? "_blank" : undefined}
			rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
		>
			{children}
		</a>
	),
	img: (props) => (
		<div className="my-8 overflow-hidden rounded-lg border bg-gray-100 dark:bg-gray-800">
			<Image className="w-full object-cover transition-all hover:scale-105" width={1200} height={700} {...(props as ImageProps)} alt={props.alt || "Article image"} />
		</div>
	),
	hr: () => <hr className="my-8 border-gray-200 dark:border-gray-800" />,
	table: ({ children }) => (
		<div className="my-6 w-full overflow-y-auto">
			<table className="w-full border-collapse border border-gray-200 dark:border-gray-800">{children}</table>
		</div>
	),
	th: ({ children }) => <th className="border border-gray-200 dark:border-gray-800 px-4 py-2 text-left font-semibold bg-gray-50 dark:bg-gray-800">{children}</th>,
	td: ({ children }) => <td className="border border-gray-200 dark:border-gray-800 px-4 py-2">{children}</td>,
	code: ArticleCodeSnippet,
} satisfies MDXComponents;

export function useMDXComponents(): MDXComponents {
	return components;
}

export function CustomMDX(props: MDXRemoteProps) {
	return <MDXRemote {...props} components={{ ...components, ...(props.components || {}) }} />;
}
