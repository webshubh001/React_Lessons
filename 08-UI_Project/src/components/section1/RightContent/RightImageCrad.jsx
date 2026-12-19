import React from 'react'
import { ArrowRight } from "lucide-react";

const RightImageCrad = (props) => {
  return (
    <div className="absolute inset-0 bg-linear-to-b from-transparent to-black/60 p-10 flex flex-col justify-between">

      <h1 className="bg-white h-10 w-10 shrink-0 rounded-full font-semibold flex justify-center items-center">
        {props.data.id}
      </h1>

      {/* Scrollable content */}
      <div className="overflow-y-auto min-h-0">

        <p className="text-[10px] text-white mb-3 leading-normal">
          {props.data.description}
        </p>

        <div className="flex flex-row justify-evenly items-center gap-2">

          <button className="text-white font-semibold px-6 py-3 border-2 rounded-full">
            {props.data.title}
          </button>

          <button>
            <ArrowRight className="border-2 border-white px-2 h-12 w-12 rounded-full" size={30} color="white" />
          </button>

        </div>
      </div>
    </div>
  )
}

export default RightImageCrad