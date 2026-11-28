import React from "react";

export const Footer = () => {
  return (
    <div className="absolute bottom-6 left-0 w-full">
      <div className="px-6 max-w-screen-2xl items-end m-auto flex w-full md:justify-between uppercase font-climate-crisis md:text-xl">
        <p>Based in bangkok & lampang</p>
        <div className="text-end lg:text-start">
          <p>Full stack developer</p>
          <p className="mt-2 font-montserrat text-sm font-medium normal-case tracking-normal text-teal-300">
            Arise by INFINITAS, Bangkok
          </p>
        </div>
      </div>
    </div>
  );
};
