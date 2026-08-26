import { Link } from '@/i18n/navigation'

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center gap-4 px-4 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.12em] text-text-secondary">404</p>
      <h1 className="font-brand text-3xl font-bold text-text-primary">Page not found</h1>
      <p className="text-text-secondary">The page you&apos;re looking for doesn&apos;t exist or was moved.</p>
      <Link
        href="/"
        className="mt-2 inline-flex items-center gap-2 rounded-full bg-brand-primary-x-dark px-5 py-3 font-semibold text-white transition hover:opacity-90"
      >
        Back home
      </Link>
    </section>
  )
}
