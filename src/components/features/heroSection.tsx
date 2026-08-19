
import justine from "@/components/images/justine.jfif"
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
    bg-slate-800
    border
    border-slate-700
    shadow-lg
    hover:bg-cyan-500
    hover:border-cyan-400
    hover:-translate-y-1
    transition-all
    duration-300
  `

  const buttonAbt = () => {
    window.location.href = "/about"
  }

  return (
    <section
      className="
        relative
        min-h-[calc(100vh-80px)]
        overflow-hidden
        bg-[#07111f]
        px-5
        py-16
        sm:px-8
        lg:px-16
        xl:px-24
      "
    >

      {/* Background Effects */}

      <div
        className="
          absolute
          -top-40
          -right-40
          w-[500px]
          h-[500px]
          rounded-full
          bg-cyan-500/10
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
          bg-blue-600/10
          blur-3xl
        "
      />

      <div
        className="
          absolute
          top-1/2
          left-1/2
          w-[300px]
          h-[300px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-cyan-400/5
          blur-3xl
        "
      />

      {/* Main Container */}

      <div
        className="
          relative
          z-10
          max-w-[1200px]
          min-h-[650px]
          mx-auto
          flex
          items-center
        "
      >

        <div
          className="
            w-full
            grid
            grid-cols-1
            lg:grid-cols-[55%_45%]
            gap-16
            lg:gap-10
            items-center
          "
        >

          {/* CONTENT */}

          <div
            className="
              order-2
              lg:order-1
              text-center
              lg:text-left
            "
          >

            {/* Small Label */}

            <div
              className="
                inline-flex
                items-center
                gap-3
                px-4
                py-2
                rounded-full
                bg-cyan-400/10
                border
                border-cyan-400/20
                text-cyan-400
                text-sm
                font-semibold
              "
            >

              <span
                className="
                  w-2
                  h-2
                  rounded-full
                  bg-cyan-400
                  shadow-[0_0_12px_rgba(34,211,238,0.8)]
                "
              />

              Available for Opportunities

            </div>

            {/* Heading */}

            <h1
              className="
                mt-7
                text-5xl
                sm:text-6xl
                lg:text-7xl
                font-black
                leading-[0.95]
                tracking-tight
                text-white
              "
            >

              Hello, I'm

              <span
                className="
                  block
                  mt-3
                  text-cyan-400
                "
              >
                Justine Sumalinog
              </span>

            </h1>

            {/* Subtitle */}

            <h2
              className="
                mt-6
                text-xl
                sm:text-2xl
                font-semibold
                text-slate-300
              "
            >
              BSIT Student & Aspiring Web Developer
            </h2>

            {/* Description */}

            <p
              className="
                mt-6
                max-w-[620px]
                mx-auto
                lg:mx-0
                text-base
                sm:text-lg
                leading-8
                text-slate-400
              "
            >
              I enjoy building modern and responsive websites,
              exploring new technologies, and transforming ideas
              into simple and meaningful digital experiences.
            </p>

            {/* Information */}

            <div
              className="
                mt-6
                flex
                flex-wrap
                items-center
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
                  bg-cyan-400
                  text-slate-950
                  text-sm
                  font-bold
                "
              >
                BSIT Student
              </span>

              <span className="text-slate-600">
                /
              </span>

              <span
                className="
                  text-sm
                  font-medium
                  text-slate-400
                "
              >
                Front-End Development
              </span>

            </div>

            {/* Buttons & Social Links */}

            <div
              className="
                mt-9
                flex
                flex-col
                sm:flex-row
                items-center
                justify-center
                lg:justify-start
                gap-6
              "
            >

              <Button
                onClick={buttonAbt}
                color="
                  px-7
                  py-3
                  rounded-xl
                  bg-cyan-400
                  text-slate-950
                  font-bold
                  shadow-[0_10px_30px_rgba(34,211,238,0.2)]
                  hover:bg-cyan-300
                  hover:-translate-y-1
                  hover:shadow-[0_15px_35px_rgba(34,211,238,0.3)]
                  transition-all
                  duration-300
                "
                buttontext="Explore My Work"
              />

              <div
                className="
                  flex
                  gap-3
                "
              >

                <a
                  href="https://www.instagram.com/justinekensumalinog?igsh=MWQzMm42b2c4Yjg5MA=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className={socialStyle}
                >
                  <img
                    src={instagram}
                    className="w-5 h-5"
                    alt="Instagram"
                  />
                </a>

                <a
                  href="https://www.facebook.com/profile.php?id=61591651192341"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={socialStyle}
                >
                  <img
                    src={facebook}
                    className="w-5 h-5"
                    alt="Facebook"
                  />
                </a>

                <a
                  href="https://www.tiktok.com/@justinebieber.94?_r=1&_t=ZS-990H0pgdYnP"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={socialStyle}
                >
                  <img
                    src={tiktok}
                    className="w-5 h-5"
                    alt="TikTok"
                  />
                </a>

              </div>

            </div>

            {/* Bottom Information */}

            <div
              className="
                mt-10
                pt-6
                border-t
                border-slate-800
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
                Cordova Public College
              </span>

              <span>
                Building Digital Experiences
              </span>

            </div>

          </div>


          {/* IMAGE */}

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
                w-[270px]
                h-[340px]
                sm:w-[330px]
                sm:h-[420px]
                lg:w-[350px]
                lg:h-[440px]
              "
            >

              {/* Glow */}

              <div
                className="
                  absolute
                  inset-0
                  rounded-[2rem]
                  bg-cyan-400/20
                  blur-2xl
                  scale-105
                "
              />

              {/* Outer Frame */}

              <div
                className="
                  absolute
                  -top-4
                  -right-4
                  w-full
                  h-full
                  rounded-[2rem]
                  border-2
                  border-cyan-400/40
                "
              />

              {/* Image */}

              <div
                className="
                  relative
                  w-full
                  h-full
                  rounded-[2rem]
                  overflow-hidden
                  border
                  border-slate-700
                  bg-slate-900
                  shadow-[0_25px_70px_rgba(0,0,0,0.5)]
                "
              >

                <img
                  src={justine}
                  alt="Justine Sumalinog"
                  className="
                    w-full
                    h-full
                    object-cover
                    hover:scale-105
                    transition-transform
                    duration-700
                  "
                />

                {/* Image Overlay */}

                <div
                  className="
                    absolute
                    inset-0
                    bg-gradient-to-t
                    from-[#07111f]/70
                    via-transparent
                    to-transparent
                  "
                />

              </div>

              {/* Floating Status Card */}

              <div
                className="
                  absolute
                  -bottom-6
                  -left-8
                  sm:-left-12
                  px-5
                  py-4
                  rounded-2xl
                  bg-slate-900/95
                  border
                  border-slate-700
                  shadow-2xl
                  backdrop-blur
                "
              >

                <p
                  className="
                    text-xs
                    uppercase
                    tracking-widest
                    text-cyan-400
                    font-semibold
                  "
                >
                  Focus
                </p>

                <p
                  className="
                    mt-1
                    text-sm
                    font-bold
                    text-white
                  "
                >
                  Learn • Build • Create
                </p>

              </div>

              {/* Decorative Circle */}

              <div
                className="
                  absolute
                  -top-10
                  -left-10
                  w-16
                  h-16
                  rounded-full
                  border-[8px]
                  border-cyan-400/50
                "
              />

              {/* Decorative Dot */}

              <div
                className="
                  absolute
                  -bottom-8
                  -right-8
                  w-5
                  h-5
                  rounded-full
                  bg-cyan-400
                  shadow-[0_0_25px_rgba(34,211,238,0.8)]
                "
              />

            </div>

          </div>

        </div>

      </div>

    </section>
  )
}
