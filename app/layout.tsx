
import Header from "@/components/header";
import "./globals.css";

export const metadata = {
  title: "My App",
  description: "Next.js app",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
   return (
    <html lang="en">
      <body>
        <Header />   {/* Only here → appears once */}
        <main className="pt-6">{children}</main>
      </body>
    </html>
  );
}
