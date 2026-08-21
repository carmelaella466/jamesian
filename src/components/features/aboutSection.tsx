export function AboutSection() {

  const skills = [
    { skills: "HTML & CSS" },
    { skills: "JavaScript" },
    { skills: "React" },
    { skills: "Tailwind CSS" },
    { skills: "UI/UX Design" },
    { skills: "Responsive Design" },
  ]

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
          w-[500px]
          h-[500px]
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
          w-[500px]
          h-[500px]
          rounded-full
          bg-amber-200/40
          blur-3xl
        "
      />


      {/* Main Container */}

      <main
        className="
          relative
          z-10
          max-w-[1150px]
          mx-auto
        "
      >

        {/* Header */}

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
            Get to Know Me
          </p>

          <h1
            className="
              mt-3
              text-5xl
              sm:text-6xl
              lg:text-7xl
              font-black
              text-slate-900
            "
          >
            About
            <span className="text-orange-500"> Me</span>
          </h1>

          <p
            className="
              mt-5
              max-w-2xl
              mx-auto
              text-slate-600
              leading-7
            "
          >
            A little introduction about who I am,
            what I do, and what I want to achieve.
          </p>

        </div>


        {/* Introduction */}

        <div
          className="
            grid
            grid-cols-1
            lg:grid-cols-[1.3fr_0.7fr]
            gap-7
          "
        >

          {/* Who I Am */}

          <div
            className="
              rounded-[2rem]
              bg-white
              border
              border-slate-200
              p-7
              sm:p-10
              shadow-[0_20px_50px_rgba(0,0,0,0.07)]
              hover:-translate-y-1
              transition-all
              duration-300
            "
          >

            <div className="flex items-center gap-4 mb-7">

              <div
                className="
                  w-12
                  h-12
                  flex
                  items-center
                  justify-center
                  rounded-2xl
                  bg-orange-500
                  text-white
                  font-black
                  shadow-md
                "
              >
                01
              </div>

              <div>

                <p
                  className="
                    text-xs
                    uppercase
                    tracking-widest
                    text-orange-500
                    font-bold
                  "
                >
                  Introduction
                </p>

                <h2
                  className="
                    text-2xl
                    sm:text-3xl
                    font-black
                    text-slate-900
                  "
                >
                  Who I Am
                </h2>

              </div>

            </div>


            <p
              className="
                text-base
                sm:text-lg
                leading-8
                text-slate-700
              "
            >
              Hello! My name is{" "}

              <b className="text-orange-500">
                Mark Degamo
              </b>

              . I am a{" "}

              <b className="text-slate-900">
                BSIT student
              </b>

              {" "}at{" "}

              <b className="text-orange-500">
                Cordova Public College
              </b>.
            </p>


            <p
              className="
                mt-5
                text-base
                sm:text-lg
                leading-8
                text-slate-500
              "
            >
              I am interested in technology and web development.
              I enjoy creating websites, learning new tools,
              experimenting with ideas, and improving my skills
              through different projects.
            </p>

          </div>


          {/* My Focus */}

          <div
            className="
              relative
              overflow-hidden
              rounded-[2rem]
              bg-slate-900
              p-7
              sm:p-10
              text-white
              shadow-[0_20px_50px_rgba(0,0,0,0.12)]
            "
          >

            <div
              className="
                absolute
                -right-20
                -top-20
                w-48
                h-48
                rounded-full
                bg-orange-500/20
              "
            />

            <div className="relative z-10">

              <div className="flex items-center gap-4 mb-7">

                <div
                  className="
                    w-12
                    h-12
                    flex
                    items-center
                    justify-center
                    rounded-2xl
                    bg-orange-500
                    text-white
                    font-black
                  "
                >
                  02
                </div>

                <div>

                  <p
                    className="
                      text-xs
                      uppercase
                      tracking-widest
                      text-orange-400
                      font-bold
                    "
                  >
                    My Focus
                  </p>

                  <h2
                    className="
                      text-2xl
                      sm:text-3xl
                      font-black
                    "
                  >
                    What I Do
                  </h2>

                </div>

              </div>


              <p
                className="
                  text-base
                  sm:text-lg
                  leading-8
                  text-slate-300
                "
              >
                I focus on front-end development,
                responsive layouts, and simple user
                interfaces. I enjoy turning ideas into
                clean and functional websites.
              </p>


              <div
                className="
                  mt-8
                  inline-flex
                  px-4
                  py-2
                  rounded-full
                  bg-orange-500/10
                  border
                  border-orange-500/20
                  text-orange-400
                  text-sm
                  font-bold
                "
              >
                Learn • Build • Improve
              </div>

            </div>

          </div>

        </div>


        {/* Skills */}

        <div className="mt-14">

          <div
            className="
              flex
              items-center
              gap-5
            "
          >

            <div>

              <p
                className="
                  text-xs
                  sm:text-sm
                  uppercase
                  tracking-[0.2em]
                  text-orange-500
                  font-bold
                "
              >
                Technologies
              </p>

              <h2
                className="
                  mt-1
                  text-3xl
                  sm:text-4xl
                  font-black
                  text-slate-900
                "
              >
                My Skills
              </h2>

            </div>

            <div
              className="
                flex-1
                h-px
                bg-gradient-to-r
                from-orange-400/50
                to-transparent
              "
            />

          </div>


          <div
            className="
              mt-7
              grid
              grid-cols-2
              sm:grid-cols-3
              lg:grid-cols-6
              gap-4
            "
          >

            {skills.map((s, index) => (

              <div
                key={index}
                className="
                  min-h-16
                  flex
                  items-center
                  justify-center
                  rounded-2xl
                  bg-white
                  border
                  border-slate-200
                  px-4
                  py-3
                  text-center
                  font-semibold
                  text-slate-700
                  shadow-sm
                  hover:bg-orange-500
                  hover:text-white
                  hover:border-orange-500
                  hover:-translate-y-1
                  hover:shadow-lg
                  transition-all
                  duration-300
                "
              >
                {s.skills}
              </div>

            ))}

          </div>

        </div>


        {/* Goal */}

        <div
          className="
            relative
            mt-14
            overflow-hidden
            rounded-[2rem]
            bg-orange-500
            p-7
            sm:p-10
            shadow-[0_20px_50px_rgba(249,115,22,0.18)]
          "
        >

          <div
            className="
              absolute
              -right-24
              -top-24
              w-56
              h-56
              rounded-full
              bg-white/10
            "
          />

          <div
            className="
              absolute
              -left-20
              -bottom-20
              w-40
              h-40
              rounded-full
              bg-slate-900/10
            "
          />

          <div className="relative z-10">

            <p
              className="
                text-xs
                sm:text-sm
                uppercase
                tracking-[0.2em]
                text-orange-100
                font-bold
              "
            >
              Looking Ahead
            </p>

            <h2
              className="
                mt-2
                text-3xl
                sm:text-4xl
                font-black
                text-white
              "
            >
              My Goal
            </h2>

            <p
              className="
                mt-5
                max-w-4xl
                text-base
                sm:text-lg
                leading-8
                text-orange-50
              "
            >
              My goal is to become a skilled web developer
              who can create modern, responsive, and useful
              digital experiences. I want to keep learning,
              improve my problem-solving skills, and build
              projects that can help people.
            </p>

          </div>

        </div>

      </main>

    </section>
  )
}