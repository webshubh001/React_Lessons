import React from "react";
import RightImageCrad from "./RightImageCrad";
import RightImage from "./RightImage";

const RightCard = (props) => {
  return (
    <div className="h-full w-70 relative shrink-0 bg-amber-400 rounded-4xl overflow-hidden">
      <RightImage data={props.data} />
      <RightImageCrad data={props.data} />
    </div>
  );
};

export default RightCard;
