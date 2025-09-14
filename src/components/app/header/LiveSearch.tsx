"use client";

import useDebounce from "@/components/customHooks/useDebounce";
import { dictionary } from "@/lib/dictionary";
import { Command, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem, CommandShortcut } from "@/components/ui/command";
import { cn } from "@/lib/utils";
import { Hash, Loader2, Search, User } from "lucide-react";
import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";

type SearchResult = {
	id: string;
	title: string;
	type: "article" | "topic" | "author";
};

export function LiveSearch({ className }: { className?: string }) {
	const router = useRouter();
	const [query, setQuery] = useState("");
	const [isSearching, setIsSearching] = useState(false);
	const [results, setResults] = useState<SearchResult[]>([]);
	const debouncedSearchTerm = useDebounce(query, 300);

	const handleSearch = useCallback(async (term: string) => {
		if (!term) {
			setResults([]);
			return;
		}

		setIsSearching(true);
		try {
			// Simulated API call - replace with actual search endpoint
			const searchResults: SearchResult[] = [
				{ id: "1", title: "Getting Started with Next.js", type: "article" },
				{ id: "2", title: "React Hooks Explained", type: "article" },
				{ id: "3", title: "TypeScript Tips & Tricks", type: "article" },
				{ id: "4", title: "Web Development", type: "topic" },
				{ id: "5", title: "John Doe", type: "author" },
			];
			setResults(searchResults);
		} catch (error) {
			console.error("Search failed:", error);
		} finally {
			setIsSearching(false);
		}
	}, []);

	useEffect(() => {
		handleSearch(debouncedSearchTerm);
	}, [debouncedSearchTerm, handleSearch]);

	const handleSelect = (item: SearchResult) => {
		switch (item.type) {
			case "article":
				router.push(`/articles/${item.id}`);
				break;
			case "topic":
				router.push(`/topics/${item.id}`);
				break;
			case "author":
				router.push(`/users/${item.id}`);
				break;
		}
		setQuery("");
	};

	return (
		<Command className={cn("relative rounded-lg border overflow-visible bg-background", className)}>
			<div className="flex items-center border-b px-3">
				<CommandInput
					className="flex h-10 w-full bg-transparent py-3 text-sm outline-none 
                        placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50"
					placeholder={dictionary.search}
					value={query}
					onValueChange={setQuery}
				/>
				{query.length === 0 && (
					<kbd className="bg-muted text-muted-foreground pointer-events-none inline-flex h-5 items-center gap-1 rounded border px-1.5 font-mono text-[10px] font-medium opacity-100 select-none">
						<span className="text-xs">⌘</span>J
					</kbd>
				)}
			</div>
			{results.length > 0 && (
				<div className="absolute top-full z-50 w-full mt-2 rounded-lg border bg-popover text-popover-foreground shadow-lg">
					<CommandList>
						<CommandGroup heading="Results">
							{results.map((item) => (
								<CommandItem key={item.id} value={item.title} onSelect={() => handleSelect(item)} className="flex items-center gap-2 px-4 py-2 text-sm cursor-pointer">
									{item.type === "article" && <Search className="h-4 w-4 opacity-50" />}
									{item.type === "topic" && <Hash className="h-4 w-4 opacity-50" />}
									{item.type === "author" && <User className="h-4 w-4 opacity-50" />}
									<span>{item.title}</span>
									<CommandShortcut>{item.type}</CommandShortcut>
								</CommandItem>
							))}
						</CommandGroup>
					</CommandList>
				</div>
			)}
		</Command>
	);
}
