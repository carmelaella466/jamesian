export function Footer() {
  return (
    <footer
      className="
        fixed
        bottom-0
        left-0
        z-50
        w-full
        min-h-16

        bg-[#f7f4ef]/95
        backdrop-blur-xl

        border-t
        border-slate-200

        shadow-[0_-5px_20px_rgba(0,0,0,0.08)]

        px-5
        py-3
      "
    >

      <div
        className="
          max-w-[1200px]
          mx-auto
          min-h-10

          flex
          flex-col
          items-center
          justify-center

          text-center
          gap-1

          sm:flex-row
          sm:justify-between
          sm:gap-4
        "
      >

        {/* Copyright */}

        <p
          className="
           
            text-xs
            sm:text-sm
            font-medium
            text-blue-500
          "
        >
          © 2026{" "}

          <span
            className="
              text-gray-900
              font-bold
            "
          >
            James Ian
          </span>
        </p>


        {/* Information */}

        <p
          className="
            text-blue-500
            text-xs
            sm:text-sm
            font-medium
          "
        >
          BSIT

          <span
            className="
              text-orange-500
              mx-2
              font-bold
            "
          >
            •
          </span>

          Cordova Public College

          <span
            className="
              text-gray-900
              mx-2
              font-bold
            "
          >
            •
          </span>

          Web Developer
        </p>

      </div>

    </footer>
  )
}