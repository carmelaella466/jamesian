
import { Link, useLocation } from "react-router-dom"

export function Navbar() {

  const location = useLocation()

  const links = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" }
  ]

  return (
    <nav
      className="
        sticky
        top-0
        z-50
        w-full
        h-20

        bg-[#07111f]/95
        backdrop-blur-xl

        border-b
        border-slate-800

        shadow-[0_4px_30px_rgba(0,0,0,0.25)]
      "
    >

      <div
        className="
          h-full
          max-w-[1200px]
          mx-auto
          px-5
          sm:px-8
          lg:px-12

          flex
          items-center
          justify-between
        "
      >

        {/* Logo */}

        <Link
          to="/"
          className="
            group
            flex
            items-center
            gap-3

            text-xl
            sm:text-2xl
            font-black
            tracking-wide

            text-white

            transition-all
            duration-300
          "
        >

          <span
            className="
              relative
              flex
              items-center
              justify-center
              w-9
              h-9
              rounded-xl
              bg-cyan-400
              text-slate-950
              font-black
              text-sm

              shadow-[0_0_20px_rgba(34,211,238,0.25)]

              group-hover:rotate-6
              group-hover:scale-105

              transition-all
              duration-300
            "
          >
            JS
          </span>

          <span>
            Justine
            <span className="text-cyan-400">.</span>
          </span>

        </Link>


        {/* Navigation Links */}

        <div
          className="
            flex
            items-center
            gap-1
            sm:gap-2
          "
        >

          {links.map((link) => {

            const isActive = location.pathname === link.path

            return (

              <Link
                key={link.path}
                to={link.path}
                className={`
                  relative
                  px-3
                  sm:px-4
                  py-2

                  text-sm
                  sm:text-base
                  font-semibold

                  rounded-lg

                  transition-all
                  duration-300

                  ${
                    isActive
                      ? `
                        text-cyan-400
                        bg-cyan-400/10
                      `
                      : `
                        text-slate-400
                        hover:text-cyan-400
                        hover:bg-cyan-400/5
                      `
                  }
                `}
              >

                {link.name}

                {/* Active Indicator */}

                {isActive && (
                  <span
                    className="
                      absolute
                      left-1/2
                      -bottom-1
                      -translate-x-1/2

                      w-1.5
                      h-1.5

                      rounded-full

                      bg-cyan-400

                      shadow-[0_0_10px_rgba(34,211,238,0.8)]
                    "
                  />
                )}

              </Link>

            )

          })}

        </div>

      </div>

    </nav>
  )
}
