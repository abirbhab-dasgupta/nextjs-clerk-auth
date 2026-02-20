import { Courier_Prime, Bebas_Neue } from 'next/font/google';
import Link from 'next/link';

const bebas = Bebas_Neue({
  weight: '400',
  subsets: ['latin']
});

const courier = Courier_Prime({
  weight: ['400', '700'],
  subsets: ['latin']
});

export default function Home() {
  return (
    <div className="w-screen h-screen overflow-hidden bg-white">
      {/* Background accent stripes - neo-brutalist pattern */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 border-8 border-black transform translate-x-32 -translate-y-32" />
        <div className="absolute bottom-0 left-0 w-72 h-72 border-8 border-yellow-300 transform -translate-x-24 translate-y-24" />
      </div>

      {/* Main content */}
      <div className="relative w-full h-full flex items-center justify-center px-4">
        <div className="text-center max-w-2xl">
          {/* Hero Title */}
          <div className="mb-8">
            <h1
              className={`${bebas.className} text-8xl md:text-9xl font-bold tracking-tighter leading-none mb-4 text-black`}
              style={{ textShadow: '4px 4px 0px rgba(0,0,0,0.1)' }}
            >
              clerk
              <span className="text-yellow-300">Auth</span>
            </h1>
            <div className="h-2 w-32 bg-black mx-auto transform -rotate-3" />
          </div>

          {/* Subtitle */}
          <p className={`${courier.className} text-lg md:text-xl font-mono tracking-wide text-black mb-12 uppercase letter-spacing`}>
            nextjs with clerk authentication
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col md:flex-row gap-6 justify-center">
            {/* Sign In Button */}
            <Link href="/sign-in">
              <button
                className="px-8 py-6 bg-black text-white text-lg md:text-xl font-bold border-4 border-black uppercase tracking-wider hover:translate-x-1 hover:translate-y-1 transition-transform duration-150 active:translate-x-2 active:translate-y-2"
                style={{ boxShadow: '-6px 6px 0px rgba(0,0,0,0.3)' }}
                aria-label="Sign in to clerkAuth"
              >
                Sign In
              </button>
            </Link>

            {/* Sign Up Button */}
            <Link href="/sign-up">
              <button
                className="px-8 py-6 bg-white text-black text-lg md:text-xl font-bold border-4 border-black uppercase tracking-wider hover:translate-x-1 hover:translate-y-1 transition-transform duration-150 active:translate-x-2 active:translate-y-2"
                style={{ boxShadow: '6px 6px 0px #FBBF24' }}
                aria-label="Sign up for clerkAuth"
              >
                Sign Up
              </button>
            </Link>
          </div>

          {/* Decorative elements */}
          <div className="mt-16 flex justify-center gap-4">
            <div className="w-4 h-4 bg-yellow-300 border-2 border-black transform rotate-45" />
            <div className="w-4 h-4 bg-black border-2 border-black" />
            <div className="w-4 h-4 bg-yellow-300 border-2 border-black transform rotate-45" />
          </div>
        </div>
      </div>

      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-black" />
    </div>
  );
}
