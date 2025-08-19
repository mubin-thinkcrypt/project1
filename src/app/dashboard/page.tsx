import Container from '@/components/reusables/Container'
import DashboardCountBox from '@/components/reusables/DashboardCountBox'
import React from 'react'

type Props = {}

const page = (props: Props) => {
  return (
    <>
      <Container>
        <h1 className='font-bold text-[30px] text-[#232323] leading-[34px] py-8'>Dashboard</h1>

        <div className='w-full flex items-center gap-3'>
          <DashboardCountBox boxCount={128} boxInfo="Total Employees" />
          <DashboardCountBox boxCount={54} boxInfo="Total SOPs" />
          <DashboardCountBox boxCount={22} boxInfo="Training Modules" />
          <DashboardCountBox boxCount={3} boxInfo="Active Hazards (Last 24h)" />
        </div>
      </Container>
    </>
  )
}

export default page