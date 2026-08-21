import { SubmitButton } from "@/assets/submitbutton"

export function ContactSection() {

  const input = `
    w-full
    px-5
    py-3.5
    rounded-2xl
    border
    border-sky-200
    bg-white
    text-slate-800
    placeholder:text-slate-400
    outline-none
    shadow-sm
    focus:border-sky-400
    focus:ring-2
    focus:ring-sky-400/20
    transition-all
    duration-300
  `

  return (
    <section
      className="
      appears
        relative
        min-h-[calc(100vh-80px)]
        overflow-hidden
        bg-gradient-to-br
        from-sky-50
        via-white
        to-sky-100
        px-5
        py-14
        pb-24
        sm:px-8
        lg:px-16
        xl:px-24
      "
    >

      <div
        className="
          absolute
          -top-40
          -right-40
          w-[450px]
          h-[450px]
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
          w-[450px]
          h-[450px]
          rounded-full
          bg-blue-300/20
          blur-3xl
        "
      />

      <div
        className="
          relative
          z-10
          max-w-[1150px]
          mx-auto
        "
      >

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
              text-sky-500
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
            <span className="text-sky-500">
              {" "}Conversation.
            </span>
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

        <div
          className="
            grid
            grid-cols-1
            lg:grid-cols-[45%_55%]
            gap-8
            items-stretch
          "
        >

          <div
            className="
              relative
              overflow-hidden
              rounded-[2rem]
              bg-[#061a2e]
              px-7
              py-10
              sm:px-10
              lg:px-12
              shadow-[0_20px_60px_rgba(14,116,144,0.18)]
            "
          >

            <div
              className="
                absolute
                -top-20
                -right-20
                w-52
                h-52
                rounded-full
                bg-sky-400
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
                bg-blue-400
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
                  text-sky-400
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
                <span className="block text-sky-400">
                  Connect.
                </span>
              </h2>

              <p
                className="
                  mt-6
                  text-sm
                  sm:text-base
                  leading-7
                  text-slate-300
                "
              >
                I'm James Ian, a BSIT student interested
                in web development and modern technology.
                I enjoy learning new skills and building
                useful digital projects.
              </p>

              <div className="mt-10 space-y-4">

                <div
                  className="
                    rounded-2xl
                    bg-white/5
                    border
                    border-white/10
                    p-5
                    hover:bg-sky-400/10
                    hover:border-sky-400/30
                    transition-all
                    duration-300
                  "
                >

                  <p
                    className="
                      text-[10px]
                      uppercase
                      tracking-[0.2em]
                      text-sky-400
                      font-bold
                    "
                  >
                    Name
                  </p>

                  <p className="mt-2 text-white font-bold">
                    James Ian
                  </p>

                </div>

                <div
                  className="
                    rounded-2xl
                    bg-white/5
                    border
                    border-white/10
                    p-5
                    hover:bg-sky-400/10
                    hover:border-sky-400/30
                    transition-all
                    duration-300
                  "
                >

                  <p
                    className="
                      text-[10px]
                      uppercase
                      tracking-[0.2em]
                      text-sky-400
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
                    hover:bg-sky-400/10
                    hover:border-sky-400/30
                    transition-all
                    duration-300
                  "
                >

                  <p
                    className="
                      text-[10px]
                      uppercase
                      tracking-[0.2em]
                      text-sky-400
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
                    hover:bg-sky-400/10
                    hover:border-sky-400/30
                    transition-all
                    duration-300
                  "
                >

                  <p
                    className="
                      text-[10px]
                      uppercase
                      tracking-[0.2em]
                      text-sky-400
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

          <div
            className="
              rounded-[2rem]
              bg-white
              border
              border-sky-200
              px-7
              py-10
              sm:px-10
              lg:px-12
              shadow-[0_20px_60px_rgba(14,116,144,0.10)]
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

            <form
              className="
                mt-8
                flex
                flex-col
                gap-5
              "
            >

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