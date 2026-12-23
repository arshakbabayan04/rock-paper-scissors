
import { Link } from 'react-router-dom'

const Menu = () => {
  return (
    <section className="flex min-h-screen w-full items-center justify-center px-4">
      <div className="w-[90%] sm:w-[60%] lg:w-[40%] rounded-3xl border border-white/10 bg-white/[0.04] p-8 shadow-2xl backdrop-blur-xl">
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-medium tracking-[0.35em] text-cyan-400">
            WELCOME TO
          </p>

          <h1 className="text-3xl font-black tracking-wider text-white">
            ROCK <span className="text-cyan-400">/</span> PAPER
            <br />
            SCISSORS
          </h1>

          <p className="mt-3 text-sm text-gray-500">
            CHOOSE YOUR BATTLE
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <Link
            to="/game"
            className="group flex items-center justify-between rounded-2xl border border-cyan-400/20 bg-cyan-400/10 px-7 py-5 text-white transition-all duration-300 hover:border-cyan-400/60 hover:bg-cyan-400/15 hover:shadow-[0_0_30px_rgba(34,211,238,0.12)]"
          >
            <span className="text-lg font-semibold tracking-[0.2em]">PLAY</span>
            <span className="text-xl text-cyan-400 transition-transform group-hover:translate-x-2">→</span>
          </Link>

          <Link
            to="/game-settings"
            className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-7 py-5 text-gray-400 transition-all duration-300 hover:border-white/30 hover:bg-white/[0.07] hover:text-white"
          >
            <span className="text-lg font-semibold tracking-[0.2em]">SETTINGS</span>
            <span className="text-xl transition-transform group-hover:rotate-45">⚙</span>
          </Link>
        </div>

      </div>
    </section>
  )
}

export default Menu
