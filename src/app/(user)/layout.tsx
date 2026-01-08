import NavBar from "@/components/custom/navBar";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="w-full h-screen flex">
      <NavBar />
      <main className="flex-1 px-4 py-6">{children}</main>
    </div>
  );
}
