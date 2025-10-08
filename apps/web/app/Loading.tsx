"use client";
import React from "react";
import { Triangle } from "react-loader-spinner";

const LoadingScreen = () => {
  return (
    <div className="bg-white w-full h-full flex items-center justify-center">
      <div>
        <Triangle
          visible={true}
          height="120"
          width="120"
          color="#800020"
          ariaLabel="triangle-loading"
          wrapperClass=""
        />
      </div>
    </div>
  );
};

export default LoadingScreen;
