import "./globals.css";
import Header from "./components/header";

export const metadata = {
  title: "Destina – Portfolio",
  description: "Personal Lookbook Portfolio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="antialiased">
        <Header />
        {children}
      </body>
    </html>
  );
}
