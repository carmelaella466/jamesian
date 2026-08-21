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
        bg-[#f7f4ef]/95
        backdrop-blur-xl
        border-b
        border-slate-200
        shadow-[0_4px_20px_rgba(0,0,0,0.08)]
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
              bg-orange-500
              text-white
              text-sm
              font-black
              shadow-lg
              group-hover:rotate-6
              group-hover:scale-105
              transition-all
              duration-300
            "
          >
            MD
          </span>

          <span>
            Mark
            <span className="text-orange-500">.</span>
          </span>

        </Link>


        {/* Navigation */}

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
                        bg-orange-500
                        shadow-md
                      `
                      : `
                        text-slate-600
                        hover:text-orange-500
                        hover:bg-orange-100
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