import { brainwave } from "../assets/";
import { navigation } from "../constant";
import { useLocation } from "react-router-dom";
import Button from "./button";
import MenuSvg from "../assets/svg/MenuSvg";
import { HamburgerMenu } from "./design/Header";
import { useState } from "react";
import { disablePageScroll, enablePageScroll } from "scroll-lock";

const Header = () => {
  const [openNavigation, setOpenNavigation] = useState(false);

  const toggleNavigation = () => {
    if (openNavigation) {
      setOpenNavigation(false);
      enablePageScroll;
    } else {
      setOpenNavigation(true);
      disablePageScroll;
    }
  };

  const handleClick = () => {
    if (!openNavigation) return;

    enablePageScroll();
    setOpenNavigation(false);
  };

  const pathname = useLocation;

  return (
    <div
      className={`fixed top-0 left-0 w-full z-50  border-b border-n-6 lg:bg-n-8/90 lg:backdrop-blur-sm ${
        openNavigation ? "bg-n-8" : "bg-n-8/90 backdrop-blur-sm"
      } `}
    >
      <div className="flex items-center px-5 lg:px-7.5 xl:px-10 max-lg:py-4 ">
        <a className="block w-[12rem] xl:mr-8 " href="#hero">
          <img src={brainwave} width={190} height={40} alt="brainwave" />
        </a>

        <nav
          className={` ${
            openNavigation ? "flex" : "hidden"
          }  fixed bottom-0 top-[5rem] lg:mx-auto lg:bg-transparent left-0 right-0 bg-n-8 lg:static lg:flex `}
        >
          <div className="relative z-2 flex flex-col items-center justify-center m-auto lg:flex-row">
            {navigation.map((item) => (
              <a
                className={`
                    block relative font-code text-2xl uppercase text-n-1 transition-colors hover:text-color-1 ${
                      item.onlyMobile ? "lg:hidden" : ""
                    } px-6 py-6 md:py-8 lg:-mr-0.25 lg:text-xs lg:font-semi-bold ${
                  item.url === pathname.hash
                    ? "z-2 lg:text-n-1 "
                    : "lg:text-n-1/50"
                } lg:leading-5 lg:hover:text-n-1 xl:px-12
                    `}
                key={item.id}
                onClick={handleClick}
                href={item.url}
              >
                {item.title}
              </a>
            ))}
          </div>
          <HamburgerMenu />
        </nav>

        <a
          className="button hidden mr-8 text-n-1/50 transition-colors lg:block hover:text-n-1  "
          href="#signup"
        >
          New account
        </a>

        <a className=" hidden lg:flex " href="#login">
          <Button className="">Signin</Button>
        </a>
        <a className="ml-auto lg:hidden" px="px-3">
          <Button onClick={toggleNavigation}>
            <MenuSvg openNavigation={openNavigation} />
          </Button>
        </a>
      </div>
    </div>
  );
};

export default Header;
