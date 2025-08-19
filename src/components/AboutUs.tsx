import ContactForm from "./ContactForm";

const primaryBlue = "#1B5036"; // Vibrant Blue from reference

export const AboutUs = () => {
  return (
    <>
      {/* Info of rhydigm */}
      {/* <div className="text-left max-w-3xl mx-auto px-4 flex flex-col items-center"> */}
      {/* <div
          ref={containerRef}
          className={"flex flex-col min-h-[50vh] justify-center"}
        >
          <motion.span
            style={{
              fontSize: "clamp(6rem, 14vw, 18rem)",
              x: xRhydigm,
              opacity: opacity,
            }}
          >
            RHYDIGM
          </motion.span>
          <motion.span
            style={{
              fontSize: "clamp(6rem, 14vw, 18rem)",
              alignSelf: "flex-end",
              fontWeight: 600,
              x: xStudios,
              opacity: opacity,
            }}
          >
            STUDIOS.
          </motion.span>
        </div> */}
      {/* <p className="mt-8 text-lg md:text-xl text-gray-400 max-w-2xl text-center mx-auto">
          <span
            style={{ fontSize: "clamp(3rem, 6vw, 6rem)", lineHeight: "1rem" }}
          >
            "
          </span>{" "}
          WE IDEATE AND CREATE ADS, CONTENT AND FILMS THAT ONLINE AUDIENCES WANT
          TO SHARE. CO-FOUNDED BY A YOUTUBER AND A FILM DIRECTOR, CULTURALLY
          RELEVANT AND ENGAGING STORYTELLING UNDERPINNED BY GOOD CRAFT IS IN OUR
          DNA.
        </p> */}
      {/* </div> */}

      {/* Contact Detaisl */}
      <section
        id="contact-us"
        className="flex flex-wrap flex-row items-start "
        style={{ rowGap: "2rem" }}
      >
        <div
          className="contact-information"
          style={{ gap: ".75rem", flex: 1, alignItems: "center" }}
        >
          {/* Text color will inherit from body (textDark) */}
          <p
            style={{
              fontSize: "3rem",
              fontWeight: 700,
              color: primaryBlue,
              fontFamily: "Roboto",
            }}
          >
            contact
          </p>

          {/* Founder Information */}
          <div
            className="flex flex-col items-center w-fit mt-2 mb-3"
            style={{
              padding: "0.5rem 1rem",
              opacity: 0.9,
            }}
          >
            <p
              style={{
                color: primaryBlue,
                fontSize: "1.3rem",
                fontWeight: 600,
                marginBottom: "0.1rem",
                fontFamily: "Roboto",
              }}
            >
              Hesham Fizal
            </p>
            <p
              style={{
                color: primaryBlue,
                fontSize: "0.9rem",
                opacity: 0.8,
                marginBottom: "0.2rem",
                fontFamily: "Roboto",
              }}
            >
              Founder & Director
            </p>
          </div>

          <div
            className="flex flex-row items-center w-fit p-[.5rem]"
            style={{
              columnGap: " 1.5rem",
              border: `1px solid ${primaryBlue}`,
              borderRadius: "2rem",
              padding: "4px 2rem",
              width: "400px",
              maxWidth: "100%",
              gap: "1.2rem",
            }}
          >
            <svg
              className="w-[2rem] h-[2rem] flex-shrink-0"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <path
                fill="#1B5036"
                d="M4 20q-.825 0-1.412-.587T2 18V6q0-.825.588-1.412T4 4h16q.825 0 1.413.588T22 6v12q0 .825-.587 1.413T20 20zm8-7l8-5V6l-8 5l-8-5v2z"
              />
            </svg>
            <a
              style={{ fontSize: "1.4rem", color: primaryBlue }}
              href="mailto:heshamfizal@gmail.com"
              className="truncate"
            >
              heshamfizal@gmail.com
            </a>
          </div>

          {/* Phone Buttons */}
          <div
            style={{ maxWidth: "100%" }}
            className="flex flex-col gap-[10px]"
          >
            {/* India Number */}
            <div
              className="flex flex-row items-center w-fit p-[.5rem]"
              style={{
                border: `1px solid ${primaryBlue}`,
                borderRadius: "2rem",
                padding: "4px 2rem",
                width: "400px",
                maxWidth: "100%",
                gap: "1.2rem",
              }}
            >
              <svg
                className="w-[2rem] h-[2rem] flex-shrink-0"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <path
                  fill="#1B5036"
                  d="M19.95 21q-3.125 0-6.175-1.362t-5.55-3.863t-3.862-5.55T3 4.05q0-.45.3-.75t.75-.3H8.1q.35 0 .625.238t.325.562l.65 3.5q.05.4-.025.675T9.4 8.45L6.975 10.9q.5.925 1.187 1.787t1.513 1.663q.775.775 1.625 1.438T13.1 17l2.35-2.35q.225-.225.588-.337t.712-.063l3.45.7q.35.1.575.363T21 15.9v4.05q0 .45-.3.75t-.75.3"
                />
              </svg>
              <a
                style={{
                  fontSize: "1.4rem",
                  color: primaryBlue,
                  fontWeight: 600,
                  lineHeight: 1.2,
                }}
                href="tel:+917558970117"
              >
                +91 7558970117
              </a>
            </div>
            {/* UAE Number */}
            <div
              className="flex flex-row items-center w-fit p-[.5rem]"
              style={{
                border: `1px solid ${primaryBlue}`,
                borderRadius: "2rem",
                padding: "4px 2rem",
                width: "400px",
                maxWidth: "100%",
                gap: "1.2rem",
              }}
            >
              <svg
                className="w-[2rem] h-[2rem] flex-shrink-0"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <path
                  fill="#1B5036"
                  d="M19.95 21q-3.125 0-6.175-1.362t-5.55-3.863t-3.862-5.55T3 4.05q0-.45.3-.75t.75-.3H8.1q.35 0 .625.238t.325.562l.65 3.5q.05.4-.025.675T9.4 8.45L6.975 10.9q.5.925 1.187 1.787t1.513 1.663q.775.775 1.625 1.438T13.1 17l2.35-2.35q.225-.225.588-.337t.712-.063l3.45.7q.35.1.575.363T21 15.9v4.05q0 .45-.3.75t-.75.3"
                />
              </svg>
              <a
                style={{
                  fontSize: "1.4rem",
                  color: primaryBlue,
                  fontWeight: 600,
                  lineHeight: 1.2,
                }}
                href="tel:+971505804828"
              >
                +971 505804828
              </a>
            </div>
          </div>
          <div
            className="flex flex-row mt-[1.5rem]"
            style={{ columnGap: "1rem" }}
          >
            <div className="w-[4rem] h-[4rem] flex justify-center items-center">
              <a href="https://www.youtube.com/@rhydigm">
                <svg
                  className="w-[2rem] h-[2rem]"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                >
                  <path
                    fill="#1B5036"
                    d="M6.443 4.381C7.84 4.25 9.637 4.25 11.96 4.25h.082c2.322 0 4.119 0 5.516.131c1.407.133 2.517.406 3.409 1.03c.928.65 1.377 1.511 1.587 2.607c.197 1.024.197 2.321.197 3.907v.15c0 1.586 0 2.883-.197 3.907c-.21 1.096-.659 1.957-1.587 2.607c-.892.624-2.002.897-3.41 1.03c-1.396.131-3.193.131-5.515.131h-.082c-2.322 0-4.119 0-5.516-.131c-1.407-.133-2.517-.406-3.409-1.03c-.928-.65-1.377-1.511-1.587-2.607c-.197-1.024-.197-2.321-.197-3.907v-.15c0-1.586 0-2.883.197-3.907c.21-1.096.659-1.957 1.587-2.607c.892-.624 2.002-.897 3.41-1.03m5.115 4.564a1.166 1.166 0 0 0-1.608.313c-.13.191-.2.418-.2.65v4.184a1.16 1.16 0 0 0 1.8.968l3.175-2.074a1.155 1.155 0 0 0 .008-1.931z"
                  />
                </svg>
              </a>
            </div>
            <div className="w-[4rem] h-[4rem] flex justify-center items-center">
              <a href="https://www.instagram.com/rhydigm?igsh=OWk5bWJzMzhiNnJp">
                <svg
                  className="w-[2rem] h-[2rem]"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                >
                  <g
                    fill="none"
                    stroke="#1B5036"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="1.5"
                    color="#1B5036"
                  >
                    <path d="M2.5 12c0-4.478 0-6.718 1.391-8.109S7.521 2.5 12 2.5c4.478 0 6.718 0 8.109 1.391S21.5 7.521 21.5 12c0 4.478 0 6.718-1.391 8.109S16.479 21.5 12 21.5c-4.478 0-6.718 0-8.109-1.391S2.5 16.479 2.5 12" />
                    <path d="M16.5 12a4.5 4.5 0 1 1-9 0a4.5 4.5 0 0 1 9 0m1.008-5.5h-.01" />
                  </g>
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="form-width">
          <ContactForm />
        </div>
      </section>
    </>
  );
};
