import "./globals.css";

export const metadata = {
  title: "User CRUD App",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-100">
        <header className="bg-white shadow p-4">
          <h1 className="text-xl font-bold text-blue-600">
            User CRUD App
          </h1>
        </header>

        <main className="min-h-screen">{children}</main>

        <footer className="bg-gray-800 text-white text-center p-3 text-sm">
          JSONPlaceholder API • Data not persisted
        </footer>
      </body>
    </html>
  );
}
