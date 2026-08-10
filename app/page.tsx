import { SignInButton, SignUpButton, SignedIn, SignedOut, UserButton } from "@clerk/nextjs";

export default function Home() {
  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      <header className="w-full flex justify-between items-center py-4 border-b">
        <h1 className="text-xl font-bold">Kentsel Dönüşüm Portalı</h1>
        <div>
          <SignedOut>
            <div className="flex gap-4">
              <SignInButton mode="modal">
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">
                  Giriş Yap
                </button>
              </SignInButton>
              <SignUpButton mode="modal">
                <button className="px-4 py-2 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                  Kayıt Ol
                </button>
              </SignUpButton>
            </div>
          </SignedOut>
          <SignedIn>
            <UserButton />
          </SignedIn>
        </div>
      </header>

      <main className="flex flex-col gap-8 row-start-2 items-center text-center max-w-2xl">
        <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          Kentsel Dönüşüm Fırsatlarını Keşfedin
        </h2>
        <p className="text-lg text-gray-600">
          Güvenli, şeffaf ve hızlı kentsel dönüşüm ilan platformu. Gayrimenkulünüzü veya projenizi hemen ekleyin.
        </p>
      </main>

      <footer className="row-start-3 flex gap-6 flex-wrap items-center justify-center text-sm text-gray-500">
        © {new Date().getFullYear()} Kentsel Dönüşüm Portalı. Tüm hakları saklıdır.
      </footer>
    </div>
  );
}