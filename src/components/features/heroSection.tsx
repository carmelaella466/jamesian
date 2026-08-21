import mark from "@/components/images/mark.jpeg"
import instagram from "@/components/images/instagram.svg"
import facebook from "@/components/images/facebook.webp"
import tiktok from "@/components/images/tiktok.png"
import { Button } from "@/assets/button"

export function HomeSectiom() {

  const socialStyle = `
    flex
    items-center
    justify-center
    w-10
    h-10
    rounded-full
    bg-white
    border
    border-slate-200
    text-slate-700
    shadow-md
    hover:bg-orange-500
    hover:text-white
    hover:border-orange-500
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
        relative
        min-h-[calc(100vh-80px)]
        overflow-hidden
        bg-[#f7f4ef]
        px-5
        py-12
        sm:px-8
        lg:px-16
        xl:px-24
      "
    >

      {/* Decorative Background */}

      <div
        className="
          absolute
          -top-32
          -left-32
          w-[420px]
          h-[420px]
          rounded-full
          bg-orange-200/50
          blur-3xl
        "
      />

      <div
        className="
          absolute
          -bottom-40
          -right-32
          w-[500px]
          h-[500px]
          rounded-full
          bg-amber-200/40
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
            lg:grid-cols-[42%_58%]
            gap-12
            lg:gap-16
            items-center
          "
        >

          {/* IMAGE SIDE */}

          <div
            className="
              order-1
              flex
              justify-center
              lg:justify-start
            "
          >

            <div
              className="
                relative
                w-[260px]
                h-[330px]
                sm:w-[320px]
                sm:h-[400px]
                lg:w-[350px]
                lg:h-[440px]
              "
            >

              {/* Decorative Frame */}

              <div
                className="
                  absolute
                  top-5
                  left-5
                  w-full
                  h-full
                  rounded-[2.5rem]
                  border-2
                  border-orange-400
                "
              />

              {/* Image */}

              <div
                className="
                  relative
                  w-full
                  h-full
                  rounded-[2.5rem]
                  overflow-hidden
                  bg-slate-200
                  border-8
                  border-white
                  shadow-[0_25px_60px_rgba(0,0,0,0.15)]
                "
              >

                <img
                  src={mark}
                  alt="Mark Degamo"
                  className="
                    w-full
                    h-full
                    object-cover
                    hover:scale-105
                    transition-transform
                    duration-700
                  "
                />

              </div>

              {/* Floating Card */}

              <div
                className="
                  absolute
                  -bottom-6
                  -right-8
                  px-5
                  py-4
                  rounded-2xl
                  bg-white
                  border
                  border-slate-200
                  shadow-xl
                "
              >

                <p
                  className="
                    text-xs
                    uppercase
                    tracking-widest
                    text-orange-500
                    font-bold
                  "
                >
                  Currently
                </p>

                <p
                  className="
                    mt-1
                    text-sm
                    font-bold
                    text-slate-800
                  "
                >
                  Learning & Building
                </p>

              </div>

              {/* Small Circle */}

              <div
                className="
                  absolute
                  -top-8
                  -right-8
                  w-16
                  h-16
                  rounded-full
                  bg-orange-500
                  shadow-lg
                "
              />

            </div>

          </div>


          {/* CONTENT SIDE */}

          <div
            className="
              order-2
              text-center
              lg:text-left
            "
          >

            {/* Label */}

            <div
              className="
                inline-flex
                items-center
                gap-2
                px-4
                py-2
                rounded-full
                bg-orange-100
                text-orange-600
                text-sm
                font-bold
              "
            >

              <span
                className="
                  w-2
                  h-2
                  rounded-full
                  bg-orange-500
                "
              />

              Welcome to My Portfolio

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
                text-slate-900
              "
            >

              Hi, I'm

              <span
                className="
                  block
                  mt-3
                  text-orange-500
                "
              >
                Mark Degamo
              </span>

            </h1>


            {/* Subtitle */}

            <h2
              className="
                mt-6
                text-xl
                sm:text-2xl
                font-bold
                text-slate-700
              "
            >
              BSIT Student & Future Web Developer
            </h2>


            {/* Description */}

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
              I am passionate about technology, web development,
              and creating useful digital experiences. I enjoy
              learning new skills, building projects, and turning
              simple ideas into functional websites.
            </p>


            {/* Skills */}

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
                  rounded-full
                  bg-slate-900
                  text-white
                  text-sm
                  font-semibold
                "
              >
                BSIT Student
              </span>

              <span
                className="
                  px-4
                  py-2
                  rounded-full
                  bg-white
                  border
                  border-slate-300
                  text-slate-700
                  text-sm
                  font-semibold
                "
              >
                Web Development
              </span>

              <span
                className="
                  px-4
                  py-2
                  rounded-full
                  bg-white
                  border
                  border-slate-300
                  text-slate-700
                  text-sm
                  font-semibold
                "
              >
                UI Design
              </span>

            </div>


            {/* Buttons + Socials */}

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
                  rounded-full
                  bg-orange-500
                  text-white
                  font-bold
                  shadow-lg
                  hover:bg-orange-600
                  hover:-translate-y-1
                  transition-all
                  duration-300
                "
                buttontext="View My Profile"
              />

              <div className="flex gap-3">

                <a
                  href="https://www.instagram.com/supremo_dp/?hl=en"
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
                  href="https://www.facebook.com/mark.a.degamo"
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
                  href="https://www.tiktok.com/@bahugnwng?_r=1&_t=ZS-992ZHDWpAUD"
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


            {/* Bottom Information */}

            <div
              className="
                mt-10
                pt-6
                border-t
                border-slate-300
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
                Creating • Learning • Growing
              </span>

            </div>

          </div>

        </div>

      </div>

    </section>
  )
}

