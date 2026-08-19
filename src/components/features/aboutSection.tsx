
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
          -top-40
          -right-40
          w-[500px]
          h-[500px]
          rounded-full
          bg-cyan-400/10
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
            flex
            flex-col
            sm:flex-row
            sm:items-end
            sm:justify-between
            gap-6
            mb-12
          "
        >

          <div>

            <p
              className="
                text-sm
                uppercase
                tracking-[0.3em]
                font-semibold
                text-cyan-400
              "
            >
              Get to know me
            </p>

            <h1
              className="
                mt-3
                text-5xl
                sm:text-6xl
                lg:text-7xl
                font-black
                leading-none
                text-white
              "
            >
              About

              <span className="text-cyan-400">
                {" "}Me
              </span>
            </h1>

          </div>

          <div
            className="
              hidden
              sm:block
              w-40
              h-1
              rounded-full
              bg-gradient-to-r
              from-cyan-400
              to-blue-600
              mb-3
            "
          />

        </div>


        {/* Introduction Cards */}

        <div
          className="
            grid
            grid-cols-1
            lg:grid-cols-[1.5fr_0.8fr]
            gap-6
          "
        >

          {/* Introduction */}

          <div
            className="
              rounded-[2rem]
              bg-slate-900
              border
              border-slate-800
              p-7
              sm:p-9
              shadow-[0_20px_50px_rgba(0,0,0,0.25)]
              hover:-translate-y-1
              hover:border-cyan-400/30
              transition-all
              duration-300
            "
          >

            <div
              className="
                flex
                items-center
                gap-4
                mb-7
              "
            >

              <div
                className="
                  w-12
                  h-12
                  flex
                  items-center
                  justify-center
                  rounded-2xl
                  bg-cyan-400/10
                  border
                  border-cyan-400/20
                  text-cyan-400
                  font-bold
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
                    text-cyan-400
                    font-semibold
                  "
                >
                  Introduction
                </p>

                <h2
                  className="
                    text-2xl
                    sm:text-3xl
                    font-bold
                    text-white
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
                text-slate-300
              "
            >
              Hello! My name is{" "}

              <b className="text-cyan-400">
                Justine Sumalinog
              </b>

              . I am a{" "}

              <b className="text-white">
                BSIT student
              </b>

              {" "}at{" "}

              <b className="text-cyan-400">
                Cordova Public College
              </b>.
            </p>


            <p
              className="
                mt-5
                text-base
                sm:text-lg
                leading-8
                text-slate-400
              "
            >
              I am passionate about technology and web
              development. I enjoy creating websites,
              experimenting with new ideas, and improving
              my skills through projects and continuous
              learning.
            </p>

          </div>


          {/* Focus Card */}

          <div
            className="
              relative
              overflow-hidden
              rounded-[2rem]
              bg-gradient-to-br
              from-cyan-500
              to-blue-600
              p-7
              sm:p-9
              text-white
              shadow-[0_20px_50px_rgba(34,211,238,0.12)]
              hover:-translate-y-1
              transition-all
              duration-300
            "
          >

            <div
              className="
                absolute
                -right-16
                -top-16
                w-40
                h-40
                rounded-full
                bg-white/10
              "
            />

            <div
              className="
                relative
                z-10
              "
            >

              <div
                className="
                  flex
                  items-center
                  gap-4
                  mb-7
                "
              >

                <div
                  className="
                    w-12
                    h-12
                    flex
                    items-center
                    justify-center
                    rounded-2xl
                    bg-white/10
                    border
                    border-white/20
                    font-bold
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
                      text-cyan-100
                      font-semibold
                    "
                  >
                    Focus
                  </p>

                  <h2
                    className="
                      text-2xl
                      sm:text-3xl
                      font-bold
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
                  text-cyan-50
                "
              >
                I focus on front-end web development,
                responsive layouts, and user-friendly
                interfaces. I enjoy turning ideas into
                clean and functional websites.
              </p>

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
                  text-cyan-400
                  font-semibold
                "
              >
                Technologies
              </p>

              <h2
                className="
                  mt-1
                  text-3xl
                  sm:text-4xl
                  font-bold
                  text-white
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
                from-cyan-400/40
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
                  bg-slate-900
                  border
                  border-slate-800
                  px-4
                  py-3
                  text-center
                  font-semibold
                  text-slate-300
                  shadow-sm
                  hover:bg-cyan-400
                  hover:text-slate-950
                  hover:border-cyan-400
                  hover:-translate-y-1
                  hover:shadow-[0_15px_30px_rgba(34,211,238,0.15)]
                  transition-all
                  duration-300
                "
              >
                {s.skills}
              </div>

            ))}

          </div>

        </div>


        {/* Goal Section */}

        <div
          className="
            relative
            mt-14
            overflow-hidden
            rounded-[2rem]
            bg-slate-900
            border
            border-slate-800
            p-7
            sm:p-10
            shadow-[0_20px_50px_rgba(0,0,0,0.25)]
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
              bg-cyan-400/10
              blur-3xl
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
              bg-blue-600/10
              blur-3xl
            "
          />

          <div
            className="
              relative
              z-10
            "
          >

            <p
              className="
                text-xs
                sm:text-sm
                uppercase
                tracking-[0.2em]
                text-cyan-400
                font-semibold
              "
            >
              Looking Ahead
            </p>

            <h2
              className="
                mt-2
                text-3xl
                sm:text-4xl
                font-bold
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
                text-slate-400
              "
            >
              My goal is to become a skilled web developer
              who can create modern, responsive, and
              accessible digital experiences. I want to
              continue learning new technologies, improve
              my problem-solving abilities, and build
              projects that are both useful and meaningful.
            </p>

          </div>

        </div>

      </main>

    </section>
  )
}
