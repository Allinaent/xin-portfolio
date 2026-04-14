import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '张三 | 全栈开发者作品集',
  description: '专注于 React、Next.js 和 Node.js 的全栈开发者，热爱创造优秀的用户体验',
  keywords: ['全栈开发者', 'React', 'Next.js', 'TypeScript', '前端开发', '作品集'],
  authors: [{ name: '张三' }],
  openGraph: {
    title: '张三 | 全栈开发者作品集',
    description: '专注于 React、Next.js 和 Node.js 的全栈开发者',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
