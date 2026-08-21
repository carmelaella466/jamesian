import { SubmitButton } from "@/assets/submitbutton"

export function ContactSection() {

  const input = `
    w-full
    px-5
    py-3.5
    rounded-2xl
    border
    border-slate-200
    bg-white
    text-slate-800
    placeholder:text-slate-400
    outline-none
    shadow-sm
    focus:border-orange-400
    focus:ring-2
    focus:ring-orange-400/20
    transition-all
    duration-300
  `

  return (
    <section
      className="
        relative
        min-h-[calc(100vh-80px)]
        overflow-hidden
        bg-[#f7f4ef]
        px-5
        py-14
        pb-24
        sm:px-8
        lg:px-16
        xl:px-24
      "
    >

      {/* Background Decorations */}

      <div
        className="
          absolute
          -top-40
          -right-40
          w-[450px]
          h-[450px]
          rounded-full
          bg-orange-200/40
          blur-3xl
        "
      />

      <div
        className="
          absolute
          -bottom-40
          -left-40
          w-[450px]
          h-[450px]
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
          max-w-[1150px]
          mx-auto
        "
      >

        {/* Heading */}

        <div
          className="
            mb-12
            text-center
          "
        >

          <p
            className="
              text-sm
              uppercase
              tracking-[0.3em]
              font-bold
              text-orange-500
            "
          >
            Contact Me
          </p>

          <h1
            className="
              mt-4
              text-4xl
              sm:text-5xl
              lg:text-6xl
              font-black
              text-slate-900
            "
          >
            Let's Start a
            <span className="text-orange-500"> Conversation.</span>
          </h1>

          <p
            className="
              mt-5
              max-w-[650px]
              mx-auto
              text-slate-600
              leading-7
            "
          >
            Have a question, project idea, or opportunity?
            Send me a message and I will be happy to hear from you.
          </p>

        </div>


        {/* Contact Layout */}

        <div
          className="
            grid
            grid-cols-1
            lg:grid-cols-[45%_55%]
            gap-8
            items-stretch
          "
        >

          {/* LEFT INFORMATION */}

          <div
            className="
              relative
              overflow-hidden
              rounded-[2rem]
              bg-slate-900
              px-7
              py-10
              sm:px-10
              lg:px-12
              shadow-[0_20px_60px_rgba(0,0,0,0.12)]
            "
          >

            {/* Decorative Circle */}

            <div
              className="
                absolute
                -top-20
                -right-20
                w-52
                h-52
                rounded-full
                bg-orange-500
                opacity-20
              "
            />

            <div
              className="
                absolute
                -bottom-24
                -left-24
                w-64
                h-64
                rounded-full
                bg-orange-400
                opacity-10
              "
            />


            <div className="relative z-10">

              <p
                className="
                  text-xs
                  uppercase
                  tracking-[0.25em]
                  font-bold
                  text-orange-400
                "
              >
                Get In Touch
              </p>

              <h2
                className="
                  mt-5
                  text-4xl
                  sm:text-5xl
                  font-black
                  leading-tight
                  text-white
                "
              >
                Let's
                <span className="block text-orange-400">
                  Connect.
                </span>
              </h2>

              <p
                className="
                  mt-6
                  text-sm
                  sm:text-base
                  leading-7
                  text-slate-400
                "
              >
                I'm Mark Degamo, a BSIT student interested
                in web development and modern technology.
                I enjoy learning new skills and building
                useful digital projects.
              </p>


              {/* Information Cards */}

              <div className="mt-10 space-y-4">

                <div
                  className="
                    rounded-2xl
                    bg-white/5
                    border
                    border-white/10
                    p-5
                    hover:bg-white/10
                    transition-all
                    duration-300
                  "
                >
                  <p
                    className="
                      text-[10px]
                      uppercase
                      tracking-[0.2em]
                      text-orange-400
                      font-bold
                    "
                  >
                    Name
                  </p>

                  <p className="mt-2 text-white font-bold">
                    Mark Degamo
                  </p>
                </div>


                <div
                  className="
                    rounded-2xl
                    bg-white/5
                    border
                    border-white/10
                    p-5
                    hover:bg-white/10
                    transition-all
                    duration-300
                  "
                >
                  <p
                    className="
                      text-[10px]
                      uppercase
                      tracking-[0.2em]
                      text-orange-400
                      font-bold
                    "
                  >
                    Course
                  </p>

                  <p className="mt-2 text-white font-bold">
                    BSIT
                  </p>
                </div>


                <div
                  className="
                    rounded-2xl
                    bg-white/5
                    border
                    border-white/10
                    p-5
                    hover:bg-white/10
                    transition-all
                    duration-300
                  "
                >
                  <p
                    className="
                      text-[10px]
                      uppercase
                      tracking-[0.2em]
                      text-orange-400
                      font-bold
                    "
                  >
                    School
                  </p>

                  <p className="mt-2 text-white font-bold">
                    Cordova Public College
                  </p>
                </div>


                <div
                  className="
                    rounded-2xl
                    bg-white/5
                    border
                    border-white/10
                    p-5
                    hover:bg-white/10
                    transition-all
                    duration-300
                  "
                >
                  <p
                    className="
                      text-[10px]
                      uppercase
                      tracking-[0.2em]
                      text-orange-400
                      font-bold
                    "
                  >
                    Focus
                  </p>

                  <p className="mt-2 text-white font-bold">
                    Web Development
                  </p>
                </div>

              </div>

            </div>

          </div>


          {/* RIGHT FORM */}

          <div
            className="
              rounded-[2rem]
              bg-white
              border
              border-slate-200
              px-7
              py-10
              sm:px-10
              lg:px-12
              shadow-[0_20px_60px_rgba(0,0,0,0.08)]
            "
          >

            <div>

              <p
                className="
                  text-2xl
                  sm:text-3xl
                  font-black
                  text-slate-900
                "
              >
                Send a Message
              </p>

              <p
                className="
                  mt-2
                  text-sm
                  sm:text-base
                  text-slate-500
                "
              >
                Fill out the form below and I'll get back
                to you as soon as possible.
              </p>

            </div>


            {/* Form */}

            <form
              className="
                mt-8
                flex
                flex-col
                gap-5
              "
            >

              {/* Name */}

              <div
                className="
                  grid
                  grid-cols-1
                  sm:grid-cols-2
                  gap-5
                "
              >

                <div>

                  <label
                    className="
                      block
                      mb-2
                      text-sm
                      font-bold
                      text-slate-700
                    "
                  >
                    First Name
                  </label>

                  <input
                    type="text"
                    placeholder="Your first name"
                    className={input}
                  />

                </div>


                <div>

                  <label
                    className="
                      block
                      mb-2
                      text-sm
                      font-bold
                      text-slate-700
                    "
                  >
                    Last Name
                  </label>

                  <input
                    type="text"
                    placeholder="Your last name"
                    className={input}
                  />

                </div>

              </div>


              {/* Email */}

              <div>

                <label
                  className="
                    block
                    mb-2
                    text-sm
                    font-bold
                    text-slate-700
                  "
                >
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="you@example.com"
                  className={input}
                />

              </div>


              {/* Subject */}

              <div>

                <label
                  className="
                    block
                    mb-2
                    text-sm
                    font-bold
                    text-slate-700
                  "
                >
                  Subject
                </label>

                <input
                  type="text"
                  placeholder="What would you like to discuss?"
                  className={input}
                />

              </div>


              {/* Message */}

              <div>

                <label
                  className="
                    block
                    mb-2
                    text-sm
                    font-bold
                    text-slate-700
                  "
                >
                  Message
                </label>

                <textarea
                  rows={6}
                  placeholder="Write your message here..."
                  className={`${input} resize-none`}
                />

              </div>


              {/* Submit Button */}

              <div className="pt-2">

                <SubmitButton
                  buttontext="Send Message"
                />

              </div>

            </form>

          </div>

        </div>

      </div>

    </section>
  )
}