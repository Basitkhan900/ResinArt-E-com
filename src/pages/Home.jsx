import React from 'react'
import { motion } from 'framer-motion'
import Header1 from '../components/Header1'
import ProductSec from '../components/ProductSec'
import AboutSec from '../components/AboutSec'
import Header2 from '../components/Header2'
import Footer from '../components/Layouts/Footer'
const fadeUp = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }

const Home = () => {
  return (
    <div>
        <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.6 }}>
          <Header1 />
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeUp} transition={{ duration: 0.6, delay: 0.1 }}>
          <ProductSec />
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeUp} transition={{ duration: 0.6, delay: 0.2 }}>
          <AboutSec/>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeUp} transition={{ duration: 0.6, delay: 0.25 }}>
          <Header2/>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={fadeUp} transition={{ duration: 0.5, delay: 0.3 }}>
          <Footer/>
        </motion.div>
    </div>
  )
}

export default Home