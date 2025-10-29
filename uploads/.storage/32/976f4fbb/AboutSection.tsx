'use client'

import { motion } from 'framer-motion'
import { TrendingUp, Users, Globe, Award } from 'lucide-react'

interface AboutSectionProps {
  data?: {
    title?: string
    description?: any
    stats?: Array<{ number: string; label: string }>
  }
}

export default function AboutSection({ data }: AboutSectionProps) {
  const title = data?.title || 'About Alatea Group'
  const stats = data?.stats || [
    { number: '15+', label: 'Years Experience' },
    { number: '200+', label: 'Successful Projects' },
    { number: '50+', label: 'Global Partners' },
    { number: '95%', label: 'Client Satisfaction' },
  ]

  const defaultStats = [
    { icon: TrendingUp, number: '15+', label: 'Years Experience' },
    { icon: Users, number: '200+', label: 'Successful Projects' },
    { icon: Globe, number: '50+', label: 'Global Partners' },
    { icon: Award, number: '95%', label: 'Client Satisfaction' },
  ]

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">{title}</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We are a strategic growth partner specializing in distribution and sales advisory services. 
            Our team combines deep industry expertise with innovative strategies to help businesses 
            accelerate their growth and expand their market reach.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {defaultStats.map((stat, index) => (
            <motion.div
              key={index}
              className="text-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-8 h-8 text-primary" />
              </div>
              <div className="text-3xl font-bold text-primary mb-2">{stat.number}</div>
              <div className="text-gray-600">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold mb-6">Our Mission</h3>
            <p className="text-gray-600 mb-6">
              To empower businesses with strategic distribution solutions and expert sales advisory 
              that drive sustainable growth and market expansion. We believe in building long-term 
              partnerships that create mutual value and success.
            </p>
            <div className="space-y-4">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-primary rounded-full mr-4"></div>
                <span>Strategic market analysis and planning</span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-primary rounded-full mr-4"></div>
                <span>Distribution network optimization</span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-primary rounded-full mr-4"></div>
                <span>Sales performance enhancement</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="bg-gradient-to-br from-primary to-purple-600 rounded-lg p-8 text-white">
              <h4 className="text-2xl font-bold mb-4">Why Choose Us?</h4>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <Award className="w-5 h-5 mr-3" />
                  Proven track record of success
                </li>
                <li className="flex items-center">
                  <Users className="w-5 h-5 mr-3" />
                  Expert team with industry knowledge
                </li>
                <li className="flex items-center">
                  <Globe className="w-5 h-5 mr-3" />
                  Global network and partnerships
                </li>
                <li className="flex items-center">
                  <TrendingUp className="w-5 h-5 mr-3" />
                  Data-driven strategies
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}