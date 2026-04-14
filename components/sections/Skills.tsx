'use client'

import { motion } from 'framer-motion'
import { 
  Code2, 
  Globe, 
  FileType, 
  Palette, 
  Server, 
  Database, 
  Share2, 
  Cloud, 
  Container, 
  GitBranch, 
  Figma, 
  Layers 
} from 'lucide-react'
import { skills } from '@/lib/data'
import { cn } from '@/lib/utils'

const iconMap: { [key: string]: React.ComponentType<{ className?: string }> } = {
  Code2,
  Globe,
  FileType,
  Palette,
  Server,
  Database,
  Share2,
  Cloud,
  Container,
  GitBranch,
  Figma,
  Layers,
}

const categoryLabels = {
  frontend: '前端开发',
  backend: '后端开发',
  tools: '工具 & 平台',
  design: '设计工具',
}

const categoryColors = {
  frontend: 'bg-blue-50 text-blue-700 border-blue-200',
  backend: 'bg-green-50 text-green-700 border-green-200',
  tools: 'bg-orange-50 text-orange-700 border-orange-200',
  design: 'bg-purple-50 text-purple-700 border-purple-200',
}

export default function Skills() {
  const groupedSkills = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = []
    }
    acc[skill.category].push(skill)
    return acc
  }, {} as Record<string, typeof skills>)

  return (
    <section id="skills" className="py-20 sm:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-4">
            技能栈
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            技术能力
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            掌握多种现代技术栈，能够根据项目需求选择最合适的技术方案
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {Object.entries(groupedSkills).map(([category, categorySkills], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
              className={cn(
                'p-6 sm:p-8 rounded-2xl border-2',
                categoryColors[category as keyof typeof categoryColors]
              )}
            >
              <h3 className="text-xl font-bold mb-6">
                {categoryLabels[category as keyof typeof categoryLabels]}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {categorySkills.map((skill, index) => {
                  const IconComponent = iconMap[skill.icon]
                  return (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="flex flex-col items-center gap-2 p-4 rounded-xl bg-white/50 hover:bg-white transition-colors"
                    >
                      {IconComponent && <IconComponent className="w-8 h-8" />}
                      <span className="font-medium text-sm">{skill.name}</span>
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex flex-wrap justify-center gap-8 p-8 bg-slate-50 rounded-2xl">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600 mb-1">5+</div>
              <div className="text-sm text-slate-600">年开发经验</div>
            </div>
            <div className="w-px bg-slate-200 hidden sm:block" />
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600 mb-1">50+</div>
              <div className="text-sm text-slate-600">完成项目</div>
            </div>
            <div className="w-px bg-slate-200 hidden sm:block" />
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600 mb-1">20+</div>
              <div className="text-sm text-slate-600">满意客户</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
