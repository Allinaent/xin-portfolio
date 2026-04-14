import { PortfolioHeader } from "@/components/portfolio/PortfolioHeader";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";
import { PortfolioFooter } from "@/components/portfolio/PortfolioFooter";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <div className="min-h-screen">
      <PortfolioHeader />
      
      <main className="pt-20">
        <section className="py-20 md:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              你好，我是
              <span className="text-gradient"> 全栈开发者</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-10">
              热衷于创造优雅的用户体验和高性能的 Web 应用。
              专注于 React、Next.js、TypeScript 和现代前端技术栈。
            </p>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary-600 text-white rounded-full font-medium hover:bg-primary-700 transition-colors shadow-lg shadow-primary-600/30 hover:shadow-primary-600/50"
            >
              浏览作品集
            </a>
          </div>
        </section>

        <PortfolioGrid projects={projects} />
      </main>

      <PortfolioFooter />
    </div>
  );
}
