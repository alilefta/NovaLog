import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "../globals.css";
import { Header } from "@/components/layout/Header";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
// import { NextIntlClientProvider } from "next-intl";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

const poppins = Poppins({
	subsets: ["latin"],
	weight: ["400", "700"],
	variable: "--font-poppins",
});

export const metadata: Metadata = {
	title: "NovaLog | Blog Your Way",
	description: "Blog Platform for Creatives",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" suppressHydrationWarning>
			<body className={`${inter.variable} ${poppins.variable} antialiased`}>
				{/* <NextIntlClientProvider>{children}</NextIntlClientProvider> */}
				<ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
					<Header />
					{children}
				</ThemeProvider>
				{/* <Footer /> */}
			</body>
		</html>
	);
}
