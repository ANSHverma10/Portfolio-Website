import React from "react";
import Navbar from "../components/NavBar";
import ContactMe from "../sections/ContactMe";
import tinderIcon from "../assets/images/BlogSectionAsset/tinder.png"; // Place a flame icon image here
import gif from "../assets/images/BlogSectionAsset/sweating.gif";
import mrBeanGIF from "../assets/images/BlogSectionAsset/mrBean.gif";
import horrorIMG from "../assets/images/BlogSectionAsset/horrorpic.png";

const Blog = () => {
  return (
    <>
      <Navbar />
      {/* fiirst para */}
      <div className=" font-spacegrotesk text-white font-grotesk px-6 md:px-24 py-16 text-center flex flex-col items-center gap-2">
        {/* Text Block */}
        <div className="relative max-w-3xl">
          <div className="flex items-start justify-center gap-2 mb-2">
            <img
              src={tinderIcon}
              alt="tinder"
              className="w-10 h-10 mt-1 -rotate-12"
            />
            <p className="text-lg md:text-xl leading-relaxed">
              You know that feeling when you’re about to try something totally
              new? Like a <br />
              <span className="font-[sniglet] font-black text-xl">
                first Tinder date
              </span>{" "}
              —
              <span className="font-[inter] font-bold italic text-lg">
                {" "}
                “you’ve got no clue how it’ll go”
              </span>
              , but you still show up hoping for a fun surprise.
              <span className="font-bold font-[caveat]">
                {" "}
                That’s how my journey into tech began.
              </span>
            </p>
          </div>
        </div>

        {/* Meme/GIF */}
        <img src={gif} alt="reaction" className="w-56 md:w-72 rounded-md" />
      </div>
      {/* second para */}
      <div className="text-white font-spacegrotesk px-6 md:px-20 py-12 relative space-y-10 max-w-5xl mx-auto">
        {/* First line with image on right */}
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
          <div className="flex-1 text-center md:text-left">
            <p className="text-lg md:text-xl">
              When I enrolled in <strong>BCA</strong>, “I had no idea what I was
              stepping into. Honestly,
              {"\n"}
              <span className="italic font-caveat">
                math gives me nightmares
              </span>
              ”—
            </p>
          </div>
          <div className="w-full md:w-72 flex-shrink-0">
            <img
              src={mrBeanGIF}
              alt="Mr. Bean stressed"
              className="w-full rounded-md object-cover"
            />
          </div>
        </div>

        {/* Second line with image on left */}
        <div className="flex justify-center items-center md:items-center gap-6">
          <div className="font-spacegrotesk text-center text-lg md:text-xl">
            <p>
              so entering a world full of numbers felt like I signed up for my
              own{" "}
              <span className="font-[creepster]">Personal Horror Show.</span>
            </p>
            <p>Luckily, computers mostly speak in just </p>
          </div>
        </div>
          <div>
            <img src={horrorIMG} alt="BCA journey" className="w-20 h-20" />
          </div>
      </div>
      {/* <ContactMe /> */}
    </>
  );
};

export default Blog;
