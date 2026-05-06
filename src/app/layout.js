import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "PropFirmCompare | Find Your Edge",
  description: "The ultimate prop firm comparison and tracking tool.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-[#0A0A0A] text-[var(--color-brand-white)] antialiased relative">
        {/* The Navbar is locked in globally */}
        <Navbar />
        {/* All other pages render below it */}
        {children}
      </body>
    </html>
  );
}