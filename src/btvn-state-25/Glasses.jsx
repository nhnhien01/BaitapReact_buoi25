import React, { useState } from "react";
// dataGlasses là alias
import dataGlasses from "../data/dataGlasses.json";

const Glasses = () => {
  const [glass, setGlass] = useState(null);

  return (
    <div>
      {/* header */}
      <div className="bg-black  flex justify-center p-4">
        <h2 className="text-white text-2xl font-bold">
          TRY GLASSES APP ONLINE
        </h2>
      </div>

      <div className='bg-[url("/glassesImage/background.jpg")] bg-cover bg-center'>
        <div className="bg-black/50 min-h-screen">

            {/* 2 MODEL */}
        <div className="flex justify-center gap-24 pt-10">
             {/* MODEL KHÔNG ĐEO KÍNH */}
            <img className="w-72" src="/glassesImage/model.jpg" alt="" />

            {/* MODEL ĐEO KÍNH */}
            <div className="relative w-72">
            <img src="/glassesImage/model.jpg" alt="" />

            {glass && (
            <>
            <img
              src={glass.url}
              alt={glass.name}
              className="
                absolute
                top-[90px]
                left-1/2
                -translate-x-1/2
                w-[165px]
                opacity-90
                mix-blend-multiply
              "
            />

            <div className="absolute bottom-0 bg-orange-300/30 w-full p-4">
              <h3 className="font-bold text-sm text-blue-800">
                {glass.name}
              </h3>
              <p className="text-xs text-white font-bold">
                {glass.desc}
              </p>
            </div>
          </>
        )}
      </div>
    </div>

    {/* danh sách kính */}
    <div className="bg-white w-max flex justify-center p-10 gap-4 mx-auto mt-10 rounded">
      {dataGlasses.map((item) => (
        <img
          key={item.id}
          className="w-20 cursor-pointer hover:scale-110 transition"
          src={item.url}
          alt={item.name}
          onClick={() => setGlass(item)}
        />
      ))}
    </div>

  </div>
</div>

    </div>
  );
};

export default Glasses;
