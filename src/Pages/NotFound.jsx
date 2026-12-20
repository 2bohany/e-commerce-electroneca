import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function NotFound(props) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar {...props} />
      <main className="container-page flex flex-1 flex-col items-center justify-center py-24 text-center">
        <p className="text-7xl font-extrabold tracking-tight text-brand-600">404</p>
        <h1 className="mt-4 text-2xl font-bold text-ink-900">Page not found</h1>
        <p className="mt-2 max-w-sm text-ink-500">
          The page you’re looking for doesn’t exist or has been moved.
        </p>
        <div className="mt-8 flex gap-3">
          <Link to="/home" className="btn-brand">Go home</Link>
          <Link to="/shop" className="btn-line">Browse shop</Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default NotFound;
