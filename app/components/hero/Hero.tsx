export default function Hero({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="w-full md:h-screen flex justify-center items-center">
      <section className="flex justify-center items-center flex-col-reverse gap-8 md:flex-row px-6 py-4 max-w-7xl">
        {children}
      </section>
    </main>
  );
}
