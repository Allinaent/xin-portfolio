# React 作品集页面部分设计与开发详细提示

## 项目概述

创建一个现代化、响应式的 React 作品集页面部分，用于展示开发者项目，面向潜在雇主和客户。该作品集应具备专业美观的视觉效果、流畅的用户交互和优秀的性能表现。

---

## 一、技术栈选择建议

### 核心框架
- **Next.js 14+ (推荐)** - 提供服务端渲染(SSR)、静态站点生成(SSG)、图像优化和内置路由
- **备选方案**: Vite + React 或 Gatsby

### UI 组件库
- **Tailwind CSS + shadcn/ui (推荐)** - 高度可定制、性能优秀
- **Material-UI (MUI)** - 企业级组件库，适合快速开发
- **Chakra UI** - 无障碍友好，易于定制主题

### 必备依赖库
```json
{
  "framer-motion": "^11.0.0",      
  "lucide-react": "^0.344.0",      
  "next-themes": "^0.2.1",         
  "clsx": "^2.1.0",               
  "tailwind-merge": "^2.2.1"       
}
```

---

## 二、页面结构设计

### 1. Header 区域 (`/components/PortfolioHeader.tsx`)

**布局结构:**
- 左侧: 姓名 + 职业头衔（大标题样式）
- 右侧: 简洁的导航链接（项目、关于、联系）
- 移动端: 汉堡菜单 + 全屏导航抽屉

**设计规范:**
- 高度: 80px（桌面端），64px（移动端）
- 背景: 毛玻璃效果 (backdrop-blur-md)
- 滚动时: 添加阴影和背景不透明度
- 动画: 元素渐入效果（framer-motion）

**内容示例:**
```
姓名: 张开发 / John Developer
职业: 全栈开发工程师 / Full Stack Developer
简介: 一行简短有力的个人定位描述
```

---

### 2. 作品展示核心区域 (`/components/PortfolioGrid.tsx`)

#### 2.1 过滤栏设计
**位置:** 作品集网格上方，居中对齐
**过滤类型:**
- 全部作品
- 按技术栈分类: React / Vue / Node.js / Python / Mobile
- 按项目类型: Web应用 / 移动端 / 开源项目 / 设计作品

**交互设计:**
- 选中状态: 底部下划线高亮或背景填充
- 悬停效果: 轻微缩放 + 颜色变化
- 切换动画: 平滑过渡效果

#### 2.2 网格布局 (Grid Layout)
**响应式断点:**
```
- 移动端 (< 640px): 1 列
- 平板端 (640px - 1024px): 2 列
- 桌面端 (> 1024px): 3 列
- 大屏 (> 1280px): 4 列 (可选)
```

**间距规范:**
- 列间距: 24px
- 行间距: 32px
- 容器内边距: 左右各 20px（移动端），40px（桌面端）

---

### 3. 项目卡片组件 (`/components/ProjectCard.tsx`)

#### 卡片结构
```
┌─────────────────────────┐
│  ┌───────────────────┐  │
│  │                   │  │
│  │   项目缩略图      │  │  ← 16:9 比例，hover 时轻微放大
│  │   (380x214px)     │  │
│  └───────────────────┘  │
│                         │
│  ○ 技术标签徽章        │  ← 最多显示 3 个
│  ─────────────────────  │
│                         │
│  📌 项目标题            │  ← 最大 2 行
│                         │
│  📝 简短描述            │  ← 最大 3 行，120 字以内
│                         │
│  ─────────────────────  │
│  🔗 查看详情            │  ← 悬停时右箭头动画
└─────────────────────────┘
```

#### 交互动画
- 悬停时: 卡片上浮 8px + 阴影增强
- 图片: 缩放 1.05 倍 + 亮度 1.05
- 入场: 交错淡入动画 (stagger children)

---

### 4. 项目详情模态框 (`/components/ProjectModal.tsx`)

#### 模态框设计
- 尺寸: 桌面端 90% 宽度，最大 1200px；移动端 95% 宽度
- 背景: 深色半透明遮罩 (bg-black/80)
- 关闭方式: X 按钮、ESC 键、点击遮罩区域
- 动画: 从中心缩放弹出效果

#### 模态框内容结构
```
┌─────────────────────────────────┐
│  [← →]   项目标题          [✕]  │  ← 顶部导航栏
├─────────────────────────────────┤
│  ┌───────────────────────────┐  │
│  │                           │  │
│  │     项目轮播图 / 视频     │  │  ← 16:9 比例
│  │                           │  │
│  └───────────────────────────┘  │
│                                 │
│  🔖 项目概述                    │
│  完整的项目描述文字（200字左右） │
│                                 │
│  🛠️ 技术栈                      │
│  [React] [TypeScript] [Node.js]  │
│                                 │
│  ✨ 核心功能                    │
│  • 功能点一详细说明             │
│  • 功能点二详细说明             │
│  • 功能点三详细说明             │
│                                 │
│  ─────────────────────────────  │
│  [🔗 在线演示]  [📂 源代码]     │  ← 底部操作按钮
└─────────────────────────────────┘
```

---

### 5. Footer 区域 (`/components/PortfolioFooter.tsx`)

**布局设计:**
- 左侧: 版权信息 + 简短标语
- 右侧: 社交媒体图标链接

**必备链接:**
- GitHub
- LinkedIn
- 邮箱 (mailto:)
- 个人博客
- Twitter/X

**设计规范:**
- 高度: 80-100px
- 分隔线: 顶部细边框
- 背景: 与页面主体一致或略深

---

## 三、数据源结构

### 项目数据类型定义 (`/types/project.ts`)
```typescript
interface Project {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  category: ('web' | 'mobile' | 'opensource' | 'design')[];
  techStack: string[];
  thumbnail: string;
  images: string[];
  features: string[];
  demoUrl?: string;
  sourceUrl?: string;
  date: string;
  featured: boolean;
}
```

### 示例数据
```typescript
const projects: Project[] = [
  {
    id: '1',
    title: '电商平台管理系统',
    description: '基于 Next.js 构建的全栈电商后台管理系统，支持商品管理、订单处理和数据分析。',
    fullDescription: '这是一个完整的电商后台解决方案...',
    category: ['web'],
    techStack: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL'],
    thumbnail: '/images/projects/ecommerce-thumb.jpg',
    images: ['/images/projects/ecommerce-1.jpg', '/images/projects/ecommerce-2.jpg'],
    features: [
      'JWT 用户认证与权限管理',
      '实时订单通知系统',
      '销售数据可视化图表',
      '商品批量导入导出'
    ],
    demoUrl: 'https://demo.example.com',
    sourceUrl: 'https://github.com/username/ecommerce',
    date: '2024-01',
    featured: true
  }
];
```

---

## 四、交互功能实现要点

### 1. 过滤功能
```typescript
// 使用状态管理过滤
const [activeFilter, setActiveFilter] = useState<string>('all');

const filteredProjects = useMemo(() => {
  if (activeFilter === 'all') return projects;
  return projects.filter(p => p.category.includes(activeFilter));
}, [activeFilter, projects]);
```

### 2. 模态框画廊
- 支持键盘左右键切换图片
- 图片懒加载
- 加载时显示骨架屏/Skeleton

### 3. 响应式处理
```tsx
// 使用 useMediaQuery 或 Tailwind 断点
const isMobile = useMediaQuery('(max-width: 768px)');
```

---

## 五、无障碍 (Accessibility) 标准

### 必须实现
1. **语义化 HTML**: 使用 `<article>`, `<section>`, `<nav>` 等标签
2. **键盘导航**: 所有交互元素支持 Tab 导航
3. **ARIA 标签**: 
   - 模态框: `role="dialog"`, `aria-modal="true"`
   - 图片: 有意义的 `alt` 文本
4. **颜色对比度**: 文本与背景对比度 ≥ 4.5:1
5. **焦点状态**: 明显的焦点轮廓样式

---

## 六、性能优化策略

### 1. 图像优化
- 使用 Next.js `next/image` 自动优化
- 缩略图: WebP 格式，质量 80%
- 懒加载: 视口外图片延迟加载
- 占位符: blur-up 效果或纯色占位

### 2. 代码优化
- 组件动态导入: `dynamic(() => import('./ProjectModal'))`
- 列表使用 `key` 属性
- 使用 `useMemo` 和 `useCallback` 避免不必要重渲染

### 3. 动画性能
- 使用 CSS transform 和 opacity 属性（GPU 加速）
- 避免布局抖动 (Layout Thrashing)

---

## 七、SEO 最佳实践

### 元数据配置
```tsx
export const metadata = {
  title: '张开发 - 全栈开发工程师作品集',
  description: '展示我的 Web 开发项目，包括 React、Node.js、TypeScript 等技术栈的应用案例',
  openGraph: {
    title: '张开发 - 个人作品集',
    description: '全栈开发工程师项目展示',
    images: ['/og-image.jpg'],
  }
};
```

### 结构化数据
- 添加 JSON-LD 结构化数据（Portfolio 类型）
- 每个项目使用 ItemList 标记

---

## 八、动画与微交互

### 页面入场动画
- Header: 从顶部滑入
- 过滤栏: 淡入 + 轻微上移
- 项目卡片: 交错淡入 (stagger 0.1s)

### 悬停效果
- 按钮: 背景色渐变 + 轻微缩放
- 链接: 下划线滑入效果
- 卡片: 阴影扩散 + 上浮

---

## 九、色彩与排版规范

### 配色方案 (建议)
**浅色主题:**
- 主色: #2563eb (蓝色) - 专业、信任感
- 强调色: #7c3aed (紫色) - 点缀
- 背景: #ffffff / #f8fafc
- 文本: #1e293b (深灰) / #64748b (浅灰)

**深色主题:**
- 主色: #3b82f6
- 强调色: #8b5cf6
- 背景: #0f172a / #1e293b
- 文本: #f1f5f9 / #94a3b8

### 排版层级
```
- 页面标题: text-4xl md:text-5xl font-bold
- 项目标题: text-xl font-semibold
- 正文: text-base leading-relaxed
- 辅助文字: text-sm text-muted-foreground
```
**字体推荐**: Inter (无衬线，现代感)

---

## 十、测试清单

### 功能测试
- [ ] 所有过滤按钮正常工作
- [ ] 点击卡片正确打开模态框
- [ ] 模态框图片轮播正常
- [ ] 所有外部链接可跳转
- [ ] 表单提交（如有）正常

### 响应式测试
- [ ] iPhone 14 Pro (393px)
- [ ] iPad Air (820px)
- [ ] 笔记本 (1440px)
- [ ] 桌面 4K (2560px)

### 无障碍测试
- [ ] 键盘 Tab 遍历所有元素
- [ ] 颜色对比度检测通过
- [ ] 屏幕阅读器测试

### 性能测试
- [ ] Lighthouse 分数 ≥ 90
- [ ] 图片全部优化
- [ ] 无控制台报错

---

## 十一、文件结构建议

```
src/
├── app/
│   └── portfolio/
│       └── page.tsx
├── components/
│   ├── portfolio/
│   │   ├── PortfolioHeader.tsx
│   │   ├── PortfolioGrid.tsx
│   │   ├── ProjectCard.tsx
│   │   ├── ProjectModal.tsx
│   │   ├── ProjectFilter.tsx
│   │   └── PortfolioFooter.tsx
│   └── ui/
│       ├── button.tsx
│       ├── dialog.tsx
│       └── badge.tsx
├── data/
│   └── projects.ts
├── types/
│   └── project.ts
└── lib/
    └── utils.ts
```

---

## 最终交付标准

1. 代码风格统一，符合 ESLint 规范
2. 组件化程度高，可复用性强
3. 交互流畅无卡顿
4. 响应式设计完美适配
5. 注释清晰，便于维护
