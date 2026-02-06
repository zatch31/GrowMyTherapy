import "./globals.css";

export const metadata = {
  title: "Lilac Template",
  description: "Therapy Website",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
