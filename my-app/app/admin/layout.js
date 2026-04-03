export default function AdminLayout({ children }) {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <main>{children}</main>
    </div>
  );
}
