'use client';

import { motion } from 'framer-motion';
import { Code2, Palette, Rocket, Users } from 'lucide-react';

const skills = [
  {
    icon: Code2,
    title: '前端开发',
    description: 'React, Next.js, TypeScript, Tailwind CSS',
    color: 'text-primary-500',
    bgColor: 'bg-primary-100 dark:bg-primary-900/30',
  },
  {
    icon: Palette,
    title: 'UI/UX 设计',
    description: 'Figma, Adobe XD, 设计系统',
    color: 'text-secondary-500',
    bgColor: 'bg-secondary-100 dark:bg-secondary-900/30',
  },
  {
    icon: Rocket,
    title: '后端开发',
    description: 'Node.js, Python, PostgreSQL, MongoDB',
    color: 'text-primary-500',
    bgColor: 'bg-primary-100 dark:bg-primary-900/30',
  },
  {
    icon: Users,
    title: '团队协作',
    description: 'Git, Agile, CI/CD, 项目管理',
    color: 'text-secondary-500',
    bgColor: 'bg-secondary-100 dark:bg-secondary-900/30',
  },
];

export function About() {
  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            关于我
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              一位热爱创造的开发者
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              我是一名全栈开发者，拥有多年的 Web 开发经验。我热衷于创建美观、高效且用户友好的应用程序。
            </p>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              在我的职业生涯中，我参与了多个大型项目的开发，从电商平台到企业级应用，积累了丰富的实战经验。
            </p>
            <p className="text-gray-600 dark:text-gray-400">
              我相信优秀的代码不仅要能运行，更要易于维护和扩展。我追求代码的优雅和用户体验的完美结合。
            </p>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-4 bg-white dark:bg-gray-900 rounded-xl shadow-sm hover:shadow-md transition-shadow"
              >
                <div className={`w-12 h-12 ${skill.bgColor} rounded-lg flex items-center justify-center mb-3`}>
                  <skill.icon className={skill.color} size={24} />
                </div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                  {skill.title}
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {skill.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
