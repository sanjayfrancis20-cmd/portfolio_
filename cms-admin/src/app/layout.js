import { Inter } from "next/font/google";
import "./globals.css";
import StoreProvider from "../store/StoreProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Admin Panel | Content Management System",
  description: "Secure Content Management Panel for developer portfolio layouts",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      </head>
      <body className={`${inter.className} antialiased min-h-screen bg-background text-white`}>
        <StoreProvider>
          {children}
        </StoreProvider>
      </body>
    </html>
  );
}

