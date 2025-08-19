import React from 'react'

type countProps = {
  boxCount: number
  boxInfo: string
}

const DashboardCountBox = ({ boxCount, boxInfo }: countProps) => {
  return (
    <>
      <ul className='p-6 rounded-xl shadow-lg border border-[#DBDBDB] w-full bg-[#ffffff]'>
        <li className='font-primary font-bold text-[30px] leading-[36px] text-[#232323]'>{boxCount}</li>
        <li className='font-primary font-normal text-[14px] leading-[24px] text-[#505F64]'>{boxInfo}</li>
      </ul>
    </>
  )
}

export default DashboardCountBox