import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/portfolio')({
  component: PortfolioPage,
})

function PortfolioPage() {
  return (
    <main className="min-h-screen bg-[#111111] text-white flex flex-col items-center justify-center px-6 py-24 text-center">
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
        Our Work & Portfolio
      </h1>

      <p className="text-gray-400 max-w-lg text-lg mb-10 leading-relaxed">
        Check out our latest drone filming, commercial shoots, and recent
        projects over on Instagram.
      </p>

      {/* Large Instagram Link */}
      <a
        href="https://instagram.com"
        target="_blank"
        rel="noopener noreferrer"
        className="w-full max-w-md py-5 px-8 rounded-xl bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 text-white text-xl font-semibold shadow-lg hover:opacity-90 transition mb-8"
      >
        Follow @aaronsvisualsuk on Instagram →
      </a>

      {/* Nice Text Linking to Your Site */}
      <p className="text-gray-300 text-base max-w-md">
        Want to see what we offer or book a shoot?{' '}
        <Link
          to="/services"
          className="text-white underline underline-offset-4 font-semibold hover:text-gray-300"
        >
          Explore our services on Aarons Visuals
        </Link>
        .
      </p>
    </main>
  )
}
