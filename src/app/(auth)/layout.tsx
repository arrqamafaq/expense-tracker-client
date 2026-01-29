export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-4 py-10">
      <p className="mb-6 text-lg font-semibold">Expense Tracker</p>
      <div className="w-full max-w-sm rounded-xl border border-line bg-surface p-6">
        {children}
      </div>
    </main>
  );
}
