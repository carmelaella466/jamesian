
import { SubmitButton } from "@/assets/submitbutton"

export function ContactSection() {

  const input = `
    w-full
    px-5
    py-3.5
    rounded-xl
    border
    border-slate-700
    bg-slate-800/70
    text-white
    placeholder:text-slate-500
    outline-none
    focus:border-cyan-400
    focus:ring-2
    focus:ring-cyan-400/10
    focus:bg-slate-800
    transition-all
    duration-300
  `

  return (
    <section
      className="
        relative
        min-h-[calc(100vh-80px)]
        overflow-hidden
        bg-[#07111f]
        px-5
        py-16
        pb-24
        sm:px-8
        lg:px-16
        xl:px-24
      "
    >

      {/* Background Effects */}

      <div
        className="
          absolute
          -top-48
          -right-48
          w-[550px]
          h-[550px]
          rounded-full
          bg-cyan-400/10
          blur-3xl
        "
      />

      <div
        className="
          absolute
          -bottom-48
          -left-48
          w-[550px]
          h-[550px]
          rounded-full
          bg-blue-600/10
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
              font-semibold
              text-cyan-400
            "
          >
            Get In Touch
          </p>

          <h1
            className="
              mt-4
              text-4xl
              sm:text-5xl
              lg:text-6xl
              font-black
              text-white
            "
          >
            Let's Work
            <span className="text-cyan-400"> Together.</span>
          </h1>

          <p
            className="
              mt-5
              max-w-[650px]
              mx-auto
              text-slate-400
              leading-7
            "
          >
            Have a project idea, question, or opportunity?
            I'd love to hear from you. Send me a message
            and let's create something meaningful together.
          </p>

        </div>


        {/* Contact Card */}

        <div
          className="
            grid
            grid-cols-1
            lg:grid-cols-[38%_62%]
            overflow-hidden
            rounded-[2rem]
            border
            border-slate-800
            bg-slate-900/80
            shadow-[0_25px_80px_rgba(0,0,0,0.35)]
          "
        >

          {/* LEFT SIDE */}

          <div
            className="
              relative
              px-7
              py-12
              sm:px-10
              lg:px-12
              lg:py-14
              bg-gradient-to-br
              from-cyan-500
              to-blue-600
              text-white
              overflow-hidden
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
                bg-white/10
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
                bg-slate-950/10
              "
            />

            <div className="relative z-10">

              <p
                className="
                  text-xs
                  uppercase
                  tracking-[0.25em]
                  font-bold
                  text-cyan-100
                "
              >
                Contact Information
              </p>

              <h2
                className="
                  mt-5
                  text-4xl
                  sm:text-5xl
                  font-black
                  leading-tight
                "
              >
                Say
                <span className="block text-slate-950">
                  Hello!
                </span>
              </h2>

              <p
                className="
                  mt-6
                  text-sm
                  sm:text-base
                  leading-7
                  text-cyan-50
                "
              >
                I'm Justine Sumalinog, a BSIT student
                passionate about web development,
                technology, and creating useful digital
                experiences.
              </p>


              {/* Information */}

              <div className="mt-10 space-y-4">

                {/* Name */}

                <div
                  className="
                    rounded-xl
                    bg-white/10
                    border
                    border-white/20
                    p-4
                    backdrop-blur-sm
                  "
                >

                  <p
                    className="
                      text-[10px]
                      uppercase
                      tracking-[0.2em]
                      text-cyan-100
                      font-bold
                    "
                  >
                    Name
                  </p>

                  <p className="mt-1 font-bold">
                    Justine Sumalinog
                  </p>

                </div>


                {/* Course */}

                <div
                  className="
                    rounded-xl
                    bg-white/10
                    border
                    border-white/20
                    p-4
                    backdrop-blur-sm
                  "
                >

                  <p
                    className="
                      text-[10px]
                      uppercase
                      tracking-[0.2em]
                      text-cyan-100
                      font-bold
                    "
                  >
                    Course
                  </p>

                  <p className="mt-1 font-bold">
                    BSIT
                  </p>

                </div>


                {/* School */}

                <div
                  className="
                    rounded-xl
                    bg-white/10
                    border
                    border-white/20
                    p-4
                    backdrop-blur-sm
                  "
                >

                  <p
                    className="
                      text-[10px]
                      uppercase
                      tracking-[0.2em]
                      text-cyan-100
                      font-bold
                    "
                  >
                    School
                  </p>

                  <p className="mt-1 font-bold">
                    Cordova Public College
                  </p>

                </div>


                {/* Field */}

                <div
                  className="
                    rounded-xl
                    bg-white/10
                    border
                    border-white/20
                    p-4
                    backdrop-blur-sm
                  "
                >

                  <p
                    className="
                      text-[10px]
                      uppercase
                      tracking-[0.2em]
                      text-cyan-100
                      font-bold
                    "
                  >
                    Specialization
                  </p>

                  <p className="mt-1 font-bold">
                    Web Development
                  </p>

                </div>

              </div>

            </div>

          </div>


          {/* RIGHT SIDE FORM */}

          <div
            className="
              px-7
              py-12
              sm:px-10
              lg:px-14
              lg:py-14
              bg-slate-900
            "
          >

            <div>

              <p
                className="
                  text-2xl
                  sm:text-3xl
                  font-bold
                  text-white
                "
              >
                Send Me a Message
              </p>

              <p
                className="
                  mt-2
                  text-sm
                  sm:text-base
                  text-slate-500
                "
              >
                Complete the form and I'll get back to
                you as soon as possible.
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

              {/* Names */}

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
                      font-semibold
                      text-slate-300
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
                      font-semibold
                      text-slate-300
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
                    font-semibold
                    text-slate-300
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
                    font-semibold
                    text-slate-300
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
                    font-semibold
                    text-slate-300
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


              {/* Submit */}

              <div
                className="
                  flex
                  justify-start
                  pt-2
                "
              >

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

