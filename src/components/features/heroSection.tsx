import james from "@/components/images/james.jfif"
import instagram from "@/components/images/instagram.svg"
import facebook from "@/components/images/facebook.webp"
import tiktok from "@/components/images/tiktok.png"
import { Button } from "@/assets/button"

export function HomeSectiom() {

  const socialStyle = `
    flex
    items-center
    justify-center
    w-11
    h-11
    rounded-xl
    bg-white
    border
    border-sky-200
    text-sky-600
    shadow-md
    hover:bg-sky-400
    hover:text-white
    hover:border-sky-400
    hover:-translate-y-1
    transition-all
    duration-300
  `

  const buttonAbout = () => {
    window.location.href = "/about"
  }

  return (
    <section
      className="
      appear  
        relative
        min-h-[calc(100vh-80px)]
        overflow-hidden
        bg-gradient-to-br
        from-sky-50
        via-white
        to-sky-100
        px-6
        py-16
        sm:px-10
        lg:px-20
        xl:px-32
        flex
        items-center
      "
    >

      <div
        className="
          absolute
          -top-40
          -right-40
          w-[500px]
          h-[500px]
          rounded-full
          bg-sky-300/30
          blur-3xl
        "
      />

      <div
        className="
          absolute
          -bottom-40
          -left-40
          w-[500px]
          h-[500px]
          rounded-full
          bg-blue-300/20
          blur-3xl
        "
      />

      <div
        className="
          relative
          z-10
          w-full
          max-w-[1200px]
          mx-auto
          grid
          grid-cols-1
          lg:grid-cols-[55%_45%]
          items-center
          gap-12
        "
      >

        <div
          className="
            order-2
            lg:order-1
            text-center
            lg:text-left
          "
        >

          <div
            className="
              inline-flex
              items-center
              gap-3
              px-4
              py-2
              rounded-full
              bg-sky-100
              border
              border-sky-200
              text-sky-600
              text-sm
              font-semibold
            "
          >
            <span
              className="
                w-2
                h-2
                rounded-full
                bg-sky-500
              "
            />

            Welcome to my portfolio
          </div>

          <h1
            className="
              mt-7
              text-5xl
              sm:text-6xl
              lg:text-7xl
              font-black
              leading-tight
              tracking-tight
              text-slate-900
            "
          >
            Hello, I'm

            <span
              className="
                block
                mt-2
                text-sky-500
              "
            >
              James Ian
              <br />
              Escabas
            </span>
          </h1>

          <h2
            className="
              mt-6
              text-xl
              sm:text-2xl
              font-semibold
              text-slate-700
            "
          >
            BSIT Student & Aspiring Developer
          </h2>

          <p
            className="
              mt-6
              max-w-[650px]
              mx-auto
              lg:mx-0
              text-base
              sm:text-lg
              leading-8
              text-slate-600
            "
          >
            I am a BSIT student who enjoys learning about technology,
            building websites, and creating simple digital solutions.
            I continue to improve my skills by working on projects
            and exploring new ideas in web development.
          </p>

          <div
            className="
              mt-7
              flex
              flex-wrap
              justify-center
              lg:justify-start
              gap-3
            "
          >

            <span
              className="
                px-4
                py-2
                rounded-lg
                bg-sky-500
                text-white
                text-sm
                font-bold
                shadow-md
              "
            >
              React
            </span>

            <span
              className="
                px-4
                py-2
                rounded-lg
                bg-white
                border
                border-sky-200
                text-slate-700
                text-sm
                font-semibold
                shadow-sm
              "
            >
              TypeScript
            </span>

            <span
              className="
                px-4
                py-2
                rounded-lg
                bg-white
                border
                border-sky-200
                text-slate-700
                text-sm
                font-semibold
                shadow-sm
              "
            >
              Web Development
            </span>

          </div>

          <div
            className="
              mt-9
              flex
              flex-col
              sm:flex-row
              items-center
              lg:items-start
              gap-5
            "
          >

            <Button
              onClick={buttonAbout}
              color="
                px-7
                py-3
                rounded-xl
                bg-sky-500
                text-white
                font-bold
                shadow-lg
                hover:bg-sky-600
                hover:-translate-y-1
                transition-all
                duration-300
              "
              buttontext="Explore My Portfolio"
            />

            <div
              className="
                flex
                gap-3
              "
            >

              <a
                href="https://www.instagram.com/prosec.jian?igsi=aDVybDlyeDRjejlh"
                className={socialStyle}
                aria-label="Instagram"
              >
                <img
                  src={instagram}
                  className="w-5 h-5"
                  alt="Instagram"
                />
              </a>

              <a
                href="https://www.facebook.com/Jayms.me13
"
                className={socialStyle}
                aria-label="Facebook"
              >
                <img
                  src={facebook}
                  className="w-5 h-5"
                  alt="Facebook"
                />
              </a>

              <a
                href="https://www.tiktok.com/@jiann.me?_r=1&_d=f463m4249j5dh1&sec_uid=MS4wLjABAAAAogh-x2jiiWFe8v4F8lzWm8aO-Zx8e0A1Pbwg-E7yqBxLXAAPV7AP-DaU0Gwfcl10&share_author_id=7511330760969012242&sharer_language=en&source=h5_t&u_code=ekh800800iea76&timestamp=1787306531&user_id=7511330760969012242&sec_user_id=MS4wLjABAAAAogh-x2jiiWFe8v4F8lzWm8aO-Zx8e0A1Pbwg-E7yqBxLXAAPV7AP-DaU0Gwfcl10&item_author_type=1&utm_source=copy&utm_campaign=client_share&utm_medium=android&share_iid=7672254148909532929&share_link_id=601d04db-8f1d-4967-82f4-a585ca75892a&share_app_id=1180&ugbiz_name=ACCOUNT&ug_btm=b8727%2Cb7360&social_share_type=5&enable_checksum=1"
                className={socialStyle}
                aria-label="TikTok"
              >
                <img
                  src={tiktok}
                  className="w-5 h-5"
                  alt="TikTok"
                />
              </a>

            </div>

          </div>

          <div
            className="
              mt-10
              pt-6
              border-t
              border-sky-200
              flex
              flex-wrap
              justify-center
              lg:justify-start
              gap-x-8
              gap-y-3
              text-sm
              text-slate-500
            "
          >

            <span>
              BSIT Student
            </span>

            <span>
              Learning • Building • Growing
            </span>

          </div>

        </div>

        <div
          className="
            order-1
            lg:order-2
            flex
            justify-center
            lg:justify-end
          "
        >

          <div
            className="
              relative
              w-[260px]
              h-[320px]
              sm:w-[320px]
              sm:h-[390px]
              lg:w-[360px]
              lg:h-[450px]
            "
          >

            <div
              className="
                absolute
                inset-[-15px]
                rounded-[2rem]
                border-2
                border-sky-300
                shadow-[0_0_60px_rgba(56,189,248,0.20)]
              "
            />

            <div
              className="
                relative
                w-full
                h-full
                rounded-[2rem]
                overflow-hidden
                bg-sky-100
                border-8
                border-white
                shadow-[0_25px_60px_rgba(14,116,144,0.18)]
              "
            >

              <img
                src={james}
                alt="James Ian Escabas"
                className="
                  w-full
                  h-full
                  object-cover
                  hover:scale-105
                  transition-transform
                  duration-700
                "
              />

              <div
                className="
                  absolute
                  inset-0
                  bg-gradient-to-t
                  from-sky-900/30
                  via-transparent
                  to-transparent
                "
              />

            </div>

            <div
              className="
                absolute
                -bottom-7
                -left-8
                px-5
                py-4
                rounded-2xl
                bg-white
                border
                border-sky-200
                shadow-xl
              "
            >

              <p
                className="
                  text-xs
                  uppercase
                  tracking-widest
                  text-sky-500
                  font-bold
                "
              >
                Focus
              </p>

              <p
                className="
                  mt-1
                  text-sm
                  font-bold
                  text-slate-800
                "
              >
                Web Development
              </p>

            </div>

            <div
              className="
                absolute
                -top-8
                -right-8
                w-16
                h-16
                rounded-full
                bg-sky-400
                shadow-[0_0_35px_rgba(56,189,248,0.40)]
              "
            />

          </div>

        </div>

      </div>

    </section>
  )
}