import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "PropFirmCompare | Futures Prop Firm Reviews & Data",
  description: "Stop trading blind. Find the exact firm built for your strategy.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body 
        suppressHydrationWarning 
        className="bg-[#0A0A0A] text-white antialiased relative overflow-x-hidden"
      >
        {/* Your new animated orange Navbar */}
        <Navbar />
        
        {/* The rest of your page content */}
        {children}
      </body>
    </html>
  );
}