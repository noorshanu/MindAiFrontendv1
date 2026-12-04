'use client'

import React from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import Link from 'next/link'

const AboutUs = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className='aboutus-section py-16 px-4 sm:mt-16 mt-0 overflow-hidden'
        >
            <div className='container mx-auto max-w-7xl'>
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className='aboutus-title text-4xl sm:text-5xl font-semibold text-center mb-10'
                >
                    About<span className='text-black bg-[#84B357] font-thin pl-3 pr-5 py-2 rounded-2xl ml-2'> Us</span>
                </motion.h2>


                <div className='flex flex-col sm:flex-row items-center justify-between gap-4'>

                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className='aboutus-image w-full sm:w-1/2'
                    >
                        <Image src="/mia.png" alt="About Us" width={500} height={500} />
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                        className='aboutus-text w-full sm:w-1/2'
                    >
                        <h3 className='text-4xl sm:text-5xl font-semibold mb-4'>
                            Meet Mind’s AI
                        </h3>
                        <p className='text-[#709944] text-2xl font-normal mb-6'>
                            Your mind. Your vibe. Your growth.
                        </p>
                        <p className='text-gray-700 text-xl font-thin leading-7 mb-4'>
                            Your mind can get messy. Your emotions can get complicated. And sometimes, you just need a little help figuring things out.
                        </p>
                        <p className='text-gray-700 text-xl font-thin leading-7 mb-6'>
                            Mind’s AI is your AI-powered mental wellness and self-growth companion, bringing conversations, self-reflection, immersive VR experiences, and habit-building tools together in one place.
                        </p>
                        <h4 className='text-2xl font-semibold mb-3'>What you can explore:</h4>
                        <ul className='list-disc pl-6 space-y-2 text-gray-700 text-lg font-light leading-7 mb-8'>
                            <li>
                                <span className='font-semibold'>Chat with Mind’s AI:</span> Four unique personas to match your mood and needs.
                            </li>
                            <li>
                                <span className='font-semibold'>VR Integration:</span> Experience immersive conversations with realistic AI avatars.
                            </li>
                            <li>
                                <span className='font-semibold'>Perspective Shift:</span> See situations from a different point of view.
                            </li>
                            <li>
                                <span className='font-semibold'>Daily Challenges:</span> Build better habits, maintain streaks, and earn rewards.
                            </li>
                            <li>
                                <span className='font-semibold'>Fast Relief:</span> Quick grounding techniques for stressful moments.
                            </li>
                            <li>
                                <span className='font-semibold'>Practice Manifestation:</span> Set intentions and work towards your goals.
                            </li>
                            <li>
                                <span className='font-semibold'>Practice Positive Psychology:</span> Practise more constructive, confident communication.
                            </li>
                            <li>
                                <span className='font-semibold'>Journal:</span> Reflect on your experiences and explore your emotional growth.
                            </li>
                        </ul>
                        <div>
                            <Link href="/about-us"
                                className='w-full bg-[#84B357] text-white py-2 px-4 rounded-2xl font-mon font-thin text-center hover:bg-[#709944] transition-colors text-xl leading-none '
                                style={{
                                    boxShadow: '4px 4px 13px 0px #1A4041',

                                }}>
                                Learn More
                            </Link>
                        </div>
                    </motion.div>



                </div>
            </div>
        </motion.div>
    )
}

export default AboutUs