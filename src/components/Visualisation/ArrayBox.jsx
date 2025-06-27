import React from 'react';

const ArrayBox = ({ value, index, prefix = 'box' }) => {
  return (
    <div className="flex flex-col items-center w-20 font-[Poppins]">
      <div className="mb-2 text-white font-semibold text-sm">
        i={index}
      </div>

      <div
        id={`${prefix}-${index}`}
        className="w-[72px] h-[72px] rounded-[20%] flex items-center justify-center text-white font-bold text-2xl border border-[#746EE533] bg-[#212237] transition-all duration-300"
      >
        {value}
      </div>
    </div>
  );
};

export default ArrayBox;
