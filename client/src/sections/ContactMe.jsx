import React, { useState, useRef, useEffect } from "react";
import { Reveal } from "../animated/Reveal";
import { motion, MotionConfig } from "framer-motion";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { useForm } from "react-hook-form";
import emailjs from "@emailjs/browser";
import "./Contact.css";

const ContactMe = () => {
  const [isHover, setIsHover] = useState(false);
  const [isLargeScreen, setIsLargeScreen] = useState(true);
  const form = useRef();
  const contactRef = useRef(null);
  const [contactPosition, setContactPosition] = useState({ x: 0, y: 0 });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm();

  useEffect(() => {
    const updateScreenSize = () => {
      setIsLargeScreen(window.innerWidth >= 640);
    };
    updateScreenSize();
    window.addEventListener("resize", updateScreenSize);
    return () => window.removeEventListener("resize", updateScreenSize);
  }, []);

  const handleContactMove = (e) => {
    if (!isLargeScreen) return;
    const { clientX, clientY } = e;
    const { width, height, left, top } =
      contactRef.current.getBoundingClientRect();
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    setContactPosition({ x, y });
  };

  const handleContactLeave = () => {
    setContactPosition({ x: 0, y: 0 });
  };

  const sendEmail = (data) => {
    emailjs
      .send(
        "service_v8s2nff", // Your EmailJS Service ID
        "template_jajwb08", // Your EmailJS Template ID
        {
          from_name: data.Name,
          from_email: data.Email,
          message: data.Message,
        },
        "nprc5zF0wXjnHBw57" // Your EmailJS Public Key
      )
      .then(
        (result) => {
          console.log("SUCCESS!", result.text);
          alert("Message sent successfully!");
          reset();
        },
        (error) => {
          console.log("FAILED...", error.text);
          alert("Failed to send the message, please try again.");
        }
      );
  };

  const onSubmit = async (data) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    sendEmail(data);
  };

  return (
    <section className="bg-white">
      <motion.div className="flex flex-col sm:flex-row justify-between items-start p-6 sm:p-12 font-poppins">
        <motion.div className="flex-1 mt-8 sm:m-[90px] max-w-full sm:max-w-5xl">
          <div className="leading-tight mb-6">
            <motion.h2 className="text-3xl sm:text-5xl font-bold mb-4 sm:mb-6">
              Have an awesome idea?
            </motion.h2>
            <motion.h2 className="text-3xl sm:text-5xl font-bold mb-4 sm:mb-6">
              Let's bring it to life.
            </motion.h2>
          </div>

          <motion.p className="mb-6 sm:mb-10 text-base sm:text-lg text-gray-500">
            I am looking forward to creating some memorable experiences for your
            startups, agencies, and design studios.
          </motion.p>

          <motion.form
            ref={form}
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6 sm:space-y-10"
          >
            <motion.div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-10">
              <motion.div className="flex-1">
                <motion.input
                  {...register("Name", {
                    required: "Name is required",
                    minLength: {
                      value: 2,
                      message: "Name must be at least 2 characters",
                    },
                  })}
                  type="text"
                  name="Name"
                  placeholder="Your name"
                  className="w-full border-b border-gray-400 bg-transparent focus:outline-none focus:border-black text-sm sm:text-base"
                />
                {errors.Name && (
                  <p className="text-red-600 text-xs mt-1">
                    {errors.Name.message}
                  </p>
                )}
              </motion.div>

              <motion.div className="flex-1">
                <motion.input
                  {...register("Email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Invalid email address",
                    },
                  })}
                  type="email"
                  name="Email"
                  placeholder="Your email"
                  className="w-full border-b border-gray-400 bg-transparent focus:outline-none focus:border-black text-sm sm:text-base"
                />
                {errors.Email && (
                  <p className="text-red-600 text-xs mt-1">
                    {errors.Email.message}
                  </p>
                )}
              </motion.div>
            </motion.div>

            <motion.div>
              <motion.textarea
                {...register("Message", {
                  required: "Message is required",
                  minLength: {
                    value: 10,
                    message: "Message must be at least 10 characters",
                  },
                })}
                name="Message"
                placeholder="Your message"
                className="w-full border-b border-gray-400 bg-transparent h-24 resize-none focus:outline-none focus:border-black text-sm sm:text-base"
              />
              {errors.Message && (
                <p className="text-red-600 text-xs mt-1">
                  {errors.Message.message}
                </p>
              )}
            </motion.div>

            <div className="relative w-fit">
              <motion.div
                ref={contactRef}
                className="buttonContainer"
                onMouseEnter={() => isLargeScreen && setIsHover(true)}
                onMouseLeave={() => {
                  if (isLargeScreen) {
                    setIsHover(false);
                    handleContactLeave();
                  }
                }}
                onMouseMove={handleContactMove}
                animate={
                  isLargeScreen
                    ? { x: contactPosition.x, y: contactPosition.y }
                    : { x: 0, y: 0 }
                }
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                <motion.div
                  className="circle"
                  animate={{ scale: isLargeScreen && isHover ? 100 : 1 }}
                  transition={{ ease: "easeIn", duration: 0.2 }}
                />
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="title z-10"
                  style={{ color: isHover ? "#fff" : "black" }}
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </motion.button>
                <motion.div
                  className="iconContainer"
                  animate={{
                    x: isHover && isLargeScreen ? 8 : -24,
                    y: 0,
                  }}
                >
                  <ArrowRightIcon className="icon" />
                </motion.div>
              </motion.div>
            </div>
          </motion.form>
        </motion.div>

        {/* Right-side section */}
        <motion.div className="relative sm:top-[7rem] sm:-left-[15vw] mt-8 sm:mt-0">
          <motion.div className="mb-8 sm:mb-10">
            <motion.h3 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">
              Contact Details
              <hr className="border-1 border-[#333333] rounded-lg mt-0 w-[30%] sm:w-[10vw]" />
            </motion.h3>
            <Reveal>
              <motion.p
                whileHover={{ x: 10 }}
                className="text-base sm:text-xl mb-3 pr-10"
              >
                ansh49022@gmail.com
              </motion.p>
            </Reveal>
            <Reveal>
              <motion.p
                whileHover={{ x: 10 }}
                className="text-base sm:text-xl mb-3 pr-10"
              >
                +91 98978 02608
              </motion.p>
            </Reveal>
          </motion.div>

          {/* Social Links */}
          <motion.div className="mb-6 sm:mb-8">
            <motion.h3 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">
              My Digital Spaces
              <hr className="border-1 border-[#333333] rounded-lg mt-0 w-[30%] sm:w-[10vw]" />
            </motion.h3>
            <motion.ul className="mb-6 sm:mb-8">
              <MotionConfig>
                <Reveal>
                  <motion.li
                    whileHover={{ x: 9 }}
                    className="text-base sm:text-xl mb-4 pr-10"
                  >
                    <a
                      href="https://github.com/ANSHverma10"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub
                    </a>
                  </motion.li>
                </Reveal>
                <Reveal>
                  <motion.li
                    whileHover={{ x: 9 }}
                    className="text-base sm:text-xl mb-4 pr-10"
                  >
                    <a
                      href="https://www.linkedin.com/in/ansh-verma-7a0257258/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      LinkedIn
                    </a>
                  </motion.li>
                </Reveal>
                <Reveal>
                  <motion.li
                    whileHover={{ x: 9 }}
                    className="text-base sm:text-xl mb-4 pr-10"
                  >
                    <a
                      href="https://www.instagram.com/_ansh__verma_/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Instagram
                    </a>
                  </motion.li>
                </Reveal>
              </MotionConfig>
            </motion.ul>
          </motion.div>

          {/* Location */}
          <motion.div>
            <motion.h3 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">
              Location
              <hr className="border-1 border-[#333333] rounded-lg mt-0 w-[30%] sm:w-[10vw]" />
            </motion.h3>
            <motion.p className="text-base sm:text-xl mb-3">
              Uttar Pradesh, India
            </motion.p>
          </motion.div>
        </motion.div>
      </motion.div>
      <motion.footer className="grid grid-cols-1 sm:grid-cols-3 items-center sm:items-end px-4 sm:px-6 py-6 sm:py-8">
        <motion.p className="col-span-1 text-center sm:text-left text-sm sm:text-base">
          &copy; <span className="font-bold">2024 Ansh Verma.</span>
        </motion.p>
        <motion.p className="col-span-2 text-center sm:text-left text-sm sm:text-lg font-semibold mt-4 sm:mt-0">
          Designed and built by Ansh Verma
        </motion.p>
      </motion.footer>
    </section>
  );
};

export default ContactMe;
