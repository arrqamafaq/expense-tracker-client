import AuthGuard from "@/components/custom/authGuard";
import NavBar from "@/components/custom/navBar";

export default function UserLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AuthGuard>
      <div className="min-h-dvh md:flex">
        <NavBar />
        <main className="mx-auto w-full max-w-6xl min-w-0 flex-1 px-4 pt-6 pb-28 md:px-8 md:py-8">
          {children}
        </main>
      </div>
    </AuthGuard>
  );
}
