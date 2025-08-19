import { ButtonPrimary } from '@/components'
import Link from 'next/link'
import React from 'react'

type Props = {}

const page = (props: Props) => {
  return (
    <>
      <section className='w-full h-[100dvh] lg:flex pt-[116px] lg:pt-0'>

        {/* login left side image */}
        <div className='hidden lg:block'>
          <img src="/login_bg.png" alt="login page image" className='h-full' />
        </div>

        {/* login right side */}
        <div className='flex justify-center items-center m-auto'>
          <div className='lg:w-[373px] '>
            <div>
              <img src="/logo.png" alt="logo" className='m-auto lg:m-0' />
            </div>

            <div className='px-7'>
              <p className='sm:w-[303px] lg:w-full text-center lg:text-start m-auto lg:m-0 font-secondary lg:font-primary font-normal text-[14px] text-[#505F64]'>Enter Your Procedure Pro email and password to login to your account</p>

              <form className='mt-12 lg:mt-[42px] flex flex-col gap-6'>

                {/* email part */}
                <div className='relative'>
                  <p className='font-semibold leading-[20px] text-[14px] text-[#111827]'>Email Address <span className='text-[#EF4444]'>*</span></p>
                  <input
                    type="email"
                    placeholder='john@example.com'
                    className='mt-1 border bg-white border-[#DBDBDB] px-[13px] py-2 rounded-lg w-full text-[#505F64] font-normal text-[16px] outline-none' />
                </div>

                {/* password part */}
                <div className='relative'>
                  <p className='top-[-24px] font-semibold leading-[20px] text-[14px] text-[#111827]'>Password <span className='text-[#EF4444]'>*</span></p>
                  <input
                    type="password"
                    placeholder='********'
                    className='mt-1 border bg-white border-[#DBDBDB] px-[13px] py-2 rounded-lg w-full text-[#505F64] font-normal text-[16px] outline-none' />
                </div>

                <div>
                  <ButtonPrimary type='submit' icon="login" className='w-full py-2 font-semibold text-[16px] leading-[24px] rounded-lg lg:rounded-[2px] mb-4' />

                  <Link href="/forgotPassword" className='flex justify-center font-semibold text-[14px] text-[#1E90FF] w-fit m-auto'>
                    Forget Password
                  </Link>
                </div>

              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default page