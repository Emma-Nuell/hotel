import { Link } from "react-router-dom";
import Button from "../../components/ui/Button";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-cream">
      <div className="text-center">
        <p className="font-heading text-8xl text-emerald-deep/15 leading-none">404</p>
        <h1 className="font-heading text-2xl text-charcoal mt-2">Page Not Found</h1>
        <p className="text-warm-gray text-sm mt-2 max-w-sm mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link to="/" className="inline-block mt-6">
          <Button variant="secondary">Go Home</Button>
        </Link>
      </div>
    </div>
  );
}
