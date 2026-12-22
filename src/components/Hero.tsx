'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import IosComingSoonModal from './IosComingSoonModal'

const WEB_APP_URL = 'https://app.mindsai.in/login'
const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.live.mindsai.app&hl=en_IN'

const Hero = () => {
  const [showModal, setShowModal] = useState(false)

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className='hero-section sm:py-16 py-8 px-4 overflow-hidden'
    >
      <div className='container mx-auto max-w-7xl flex flex-col sm:flex-row justify-between gap-12 items-center'>
        {/* Left Section - Text Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className='hero-content sm:w-1/2 w-full'
        >
          <h1 className='text-5xl sm:text-7xl font-normal text-black leading-14 sm:leading-20 sm:mt-10 mt-0 sm:mb-10 mb-4'>
            Your Personal<br />
            <span className='text-gray-800'>Psychology Informed Companion</span>
          </h1>
          <p className='sm:text-2xl text-xl text-black font-extralight leading-9 '>
            A 24/7 AI therapy platform delivering real <br />time conversations, CBT-based guidances <br />
            with a human like experience, designed for <br />
            global scalability and equipped with a crisis <br />
            mode for smart escalation to human <br />
            support in high-risk situations.

          </p>
        </motion.div>

        {/* Right Section - Logo and Buttons */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className='hero-image-section flex flex-col items-center justify-center  sm:w-1/2 w-full'
        >
          {/* Logo */}
          <div className='flex justify-center hero-image-wrapper'>
            <Image
              src="/hhero.png"
              alt="MIND'S AI Logo"
              width={700}
              height={400}
              className="hero-image h-[420px] w-full object-cover"
            />
          </div>

          {/* Call-to-Action Buttons */}
          <div className='flex flex-col gap-4 w-full max-w-sm'>
            <a
              href={WEB_APP_URL}
              target='_blank'
              rel='noopener noreferrer'
              className='block w-full bg-[#84B357] text-white py-3 px-4 rounded-2xl font-mon font-thin text-center hover:bg-[#709944] transition-colors text-2xl leading-none'
              style={{
                boxShadow: '4px 4px 13px 0px #1A4041',

              }}
            >
              CHAT WITH YOUR MIND&apos;S AI
            </a>
            <div className='flex flex-row flex-wrap items-center justify-center gap-4'>
              <button
                type='button'
                onClick={() => setShowModal(true)}
                className='inline-block cursor-pointer bg-transparent border-none p-0 hover:scale-105 active:scale-95 transition-transform'
              >
                <Image
                  src='/appstore.png'
                  alt='Download on the App Store'
                  width={180}
                  height={60}
                  className='h-auto'
                />
              </button>
              <a
                href={PLAY_STORE_URL}
                target='_blank'
                rel='noopener noreferrer'
                className='inline-block hover:scale-105 active:scale-95 transition-transform'
              >
                <Image
                  src='/googleplay.png'
                  alt='Get it on Google Play'
                  width={180}
                  height={60}
                  className='h-auto'
                />
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      <IosComingSoonModal
        open={showModal}
        onClose={() => setShowModal(false)}
        playStoreUrl={PLAY_STORE_URL}
      />
    </motion.div>
  )
}

export default Hero