import React from "react";
import HreoText from "./HreoText";
import Arrow from "./Arrow";

const LeftContent = () => {
  return (
    <div className="h-[80vh] w-1/3 flex flex-col justify-between">
      <HreoText/>
      <Arrow/>
      
    </div>
  );
};

export default LeftContent;
