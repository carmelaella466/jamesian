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
        bg-white/95
        backdrop-blur-xl
        border-b
        border-sky-100
        shadow-[0_4px_20px_rgba(14,165,233,0.10)]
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
            text-slate-900
          "
        >

          <span
            className="
              flex
              items-center
              justify-center
              w-10
              h-10
              rounded-2xl
              bg-sky-500
              text-white
              text-sm
              font-black
              shadow-lg
              shadow-sky-500/20
              group-hover:rotate-6
              group-hover:scale-105
              transition-all
              duration-300
            "
          >
            JI
          </span>

          <span>
            James
            <span className="text-sky-500"> Ian</span>
          </span>

        </Link>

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
                  rounded-full
                  transition-all
                  duration-300

                  ${
                    isActive
                      ? `
                        text-white
                        bg-sky-500
                        shadow-md
                        shadow-sky-500/20
                      `
                      : `
                        text-slate-600
                        hover:text-sky-600
                        hover:bg-sky-50
                      `
                  }
                `}
              >

                {link.name}

              </Link>

            )

          })}

        </div>

      </div>

    </nav>
  )
}