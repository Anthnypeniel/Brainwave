import { curve, heroBackground, robot } from "../assets";
import Section from "./Section";
import Button from "./button";
import { BackgroundCircles, BottomLine, Gradient } from "./design/Hero";
import { heroIcons } from "../constant";
import { ScrollParallax } from "react-just-parallax";
import { useRef } from "react";
import Generating from "./generating";
import Notification from "./notification";
import CompanyLogos from "./companyLogos";

const Hero = () => {
  const parallaxRef = useRef();

  return (
    <Section
      className="pt-[12rem] -mt-[5.25rem] "
      crosses
      crossesOffset="lg:translate-y-[5.25rem]  "
      customPaddings
      id="hero"
    >
      <div ref={parallaxRef} className="container relative ">
        <div className="relative z-1 max-w-[62rem] mx-auto text-center mb-[4rem] md:mb-20 lg:mb-[6rem] ">
          <h1 className="h1 mb-6  ">
            Explore The Possibilities of AI Chatting with {` `}
            <span className="relative inline-block ">
              Brainwave{" "}
              <img
                className="absolute top-full left-0 w-full xl:-mt-2 "
                width={624}
                height={28}
                src={curve}
                alt="Curve"
              />
            </span>
          </h1>

          <p className="body-1 mx-auto mb-6 text-n-2 lg:mb-8 max-w-3xl ">
            Unleash the power of AI within Brainwave. Upgrade Your Productivity
            with Brainwave, the open Ai chat app.
          </p>
          <Button href="/pricing" white>
            Get started
          </Button>
        </div>
      </div>

      <div className="relative max-w-[23rem] mx-auto md:max-w-5xl xl:mb-24 ">
        <div className="relative z-1 p-0.5 rounded-2xl bg-conic-gradient ">
          <div className="relative bg-n-8 rounded-[1rem] ">
            <div className="h-[1.4em] bg-n-10 rounded-t-[0.9rem] " />

            <div className=" aspect-[33/40] rounded-b-[0.9rem] overflow-hidden md:aspect-[688/490] lg:aspect-[1024/490] ">
              <img
                src={robot}
                className="w-full scale-[1.7] translate-y-[8%] md:scale-[1.2] md:-translate-y-[10%] "
                width={1024}
                height={490}
                alt="AI"
              />

              <Generating
                className={`absolute left-4 rigth-4 bottom-5 md:left-1/2 md:right-auto md:bottom-8 md:w-[31rem] md:-translate-x-1/2 `}
              />

              <ScrollParallax isAbsolutelyPositioned>
                <ul className="hidden absolute -left-[5.5rem] bottom-[7.5rem] px-1 py-1 bg-n-9/40 backdrop-blur border border-n-1/10 rounded-2xl xl:flex ">
                  {heroIcons.map((icon, i) => (
                    <li key={i} className="P-5 ">
                      <img src={icon} width={24} height={25} alt="icon" />
                    </li>
                  ))}
                </ul>
              </ScrollParallax>

              <ScrollParallax isAbsolutelyPositioned>
                <Notification
                  className="absolute hidden -right-[5.5rem] bottom-[11rem] w-[18rem] xl:flex  "
                  title="code generation"
                />
              </ScrollParallax>
            </div>
          </div>

          <Gradient />
        </div>
        <div className="absolute -top-[54%] left-1/2 w-[234%] -translate-x-1/2 md:-top-[46%] md:w-[138%] lg:-top-[104%] ">
          <img
            width={1440}
            height={1800}
            alt="hero"
            src={heroBackground}
            className="w-full"
          />
        </div>
        <BackgroundCircles />
        <CompanyLogos className="hidden relative z-10 mt-20 lg:block " />
      </div>

      <BottomLine />
    </Section>
  );
};

export default Hero;
