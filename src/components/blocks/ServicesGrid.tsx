'use client'

import { motion } from 'framer-motion'
import { TrendingUp, Target, Globe, Users, BarChart, UserCheck } from 'lucide-react'

interface ServicesGridProps {
  data?: {
    title?: string
    services?: Array<{ title: string; description: string; icon: string }>
  }
}

export default function ServicesGrid({ data }: ServicesGridProps) {
  const title = data?.title || 'Our Services'
  
  const defaultServices = [
    {
      icon: TrendingUp,
      title: 'Strategic Advisory',
      description: 'Comprehensive business strategy development and market analysis to drive sustainable growth.'
    },
    {
      icon: Globe,
      title: 'Market Expansion',
      description: 'International market entry strategies and global distribution network development.'
    },
    {
      icon: Target,
      title: 'Sales Optimization',
      description: 'Sales process improvement and performance optimization to maximize revenue potential.'
    },
    {
      icon: Users,
      title: 'Channel Development',
      description: 'Building and managing effective distribution channels and partner relationships.'
    },
    {
      icon: BarChart,
      title: 'Performance Analytics',
      description: 'Data-driven insights and analytics to measure and improve business performance.'
    },
    {
      icon: UserCheck,
      title: 'Partnership Management',
      description: 'Strategic partnership development and relationship management for mutual growth.'
    }
  ]

  return (
    <section id="services" className="py-20 bg-white">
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
            We offer comprehensive solutions to accelerate your business growth and market expansion
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {defaultServices.map((service, index) => (
            <motion.div
              key={index}
              className="group p-8 rounded-xl bg-gray-50 hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-primary/20"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                <service.icon className="w-8 h-8 text-primary group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}