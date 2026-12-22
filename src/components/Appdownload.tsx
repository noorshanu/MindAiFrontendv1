'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import IosComingSoonModal from './IosComingSoonModal'

const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.live.mindsai.app&hl=en_IN'

const Appdownload = () => {
  const [showModal, setShowModal] = useState(false)

  const handleAppClick = (e: React.MouseEvent) => {
    e.preventDefault()
    setShowModal(true)
  }

  const closeModal = () => {
    setShowModal(false)
  }

  return (
    <section className='relative py-16 px-4 overflow-hidden'>
      {/* Background */}
      <div className='absolute  right-0 sm:top-16   sm:bottom-0 bottom-2'>
        <Image
          src="/bgbg.png"
          alt="Background"
      width={700}
      height={600}
          className='sm:w-[700px] w-full sm:h-[670px] h-[470px]'
        />
      </div>

      <div className='container mx-auto max-w-7xl relative z-10'>
        <div className='flex flex-col lg:flex-row items-center gap-12'>
          {/* Left Side - Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className='w-full lg:w-1/2'
          >
            <h2 className='text-4xl md:text-[80px] font-bold mb-8 sm:leading-21 leading-10'>
              Download  <span className='font-extralight'>the</span> <br /> <span className='text-black'>MIND&apos;S</span>{' '}
              <span className='text-[#84B357]'>AI</span>  <br /> <span className='text-black font-extralight'>app</span>
            </h2>
            
            <p className='text-gray-700 text-base md:text-lg leading-7 mb-8 font-light max-w-xl'>
              Mind&apos;s AI is an AI-driven mental wellness platform designed to understand human emotions, 
              relationships, and inner conflicts. Acting as a calm, unbiased third voice, it helps people 
              navigate stress, misunderstandings, and emotional challenges with clarity and balance. By 
              combining psychological intelligence, guided conversations, and personalized support, Mind&apos;s 
              AI makes mental well-being accessible, stigma-free, and human centered. Not just artificial 
              intelligence emotional intelligence, redefined.
            </p>

            {/* App Store Badges */}
            <div className='flex flex-row gap-4'>
              <motion.button
                onClick={handleAppClick}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className='inline-block cursor-pointer bg-transparent border-none p-0'
              >
                <Image
                  src="/appstore.png"
                  alt="Download on the App Store"
                  width={180}
                  height={60}
                  className='h-auto'
                />
              </motion.button>
              
              <motion.a
                href={PLAY_STORE_URL}
                target='_blank'
                rel='noopener noreferrer'
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className='inline-block cursor-pointer bg-transparent border-none p-0'
              >
                <Image
                  src="/googleplay.png"
                  alt="Get it on Google Play"
                  width={180}
                  height={60}
                  className='h-auto'
                />
              </motion.a>
            </div>
          </motion.div>

          {/* Right Side - Phone Mockups */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className='w-full lg:w-1/2 relative'
          >
            <div className='relative flex items-center justify-center'>
              <Image
                src="/mobdown.png"
                alt="Mobile App Preview"
                width={600}
                height={800}
                className='w-full ]'
              />
            </div>
          </motion.div>
        </div>
      </div>

      <IosComingSoonModal open={showModal} onClose={closeModal} playStoreUrl={PLAY_STORE_URL} />
    </section>
  )
}

export default Appdownload