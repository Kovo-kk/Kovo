const PROJECTS = [
  {
    title: '校园二手交易平台',
    subtitle: 'Campus Second-Hand',
    description:
      '全栈校园二手交易平台，学生可以在校园社区内买卖、浏览二手商品。采用现代化技术栈构建，提供直观流畅的用户体验。',
    tech: ['React', 'Node.js', 'MongoDB', 'Express'],
    link: '#',
    color: 'from-emerald-500/20 to-teal-500/10',
  },
  {
    title: '响应式网页设计',
    subtitle: 'Web Design',
    description:
      '一系列响应式网页设计作品，展示现代 CSS 技术、流式布局和交互式 UI 组件。注重可访问性和跨浏览器兼容性。',
    tech: ['HTML5', 'CSS3', 'Tailwind CSS', 'Figma'],
    link: '#',
    color: 'from-violet-500/20 to-purple-500/10',
  },
  {
    title: '天气预报爬虫',
    subtitle: 'Weather Crawler',
    description:
      '基于 Python 的天气数据爬虫，从多个数据源获取实时预报数据，进行处理和可视化展示。支持定时自动调度和交互式数据看板。',
    tech: ['Python', 'Scrapy', 'Pandas', 'ECharts'],
    link: '#',
    color: 'from-amber-500/20 to-orange-500/10',
  },
] as const

export default function Projects() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center overflow-y-auto">
      <div className="max-w-5xl w-full mx-auto py-8 sm:py-12">
        {/* Section Title */}
        <h2
          className="text-3xl sm:text-4xl md:text-5xl font-serif italic mb-4 hero-content"
          style={{ color: 'var(--hero-color)' }}
        >
          项目作品
        </h2>
        <p
          className="text-base sm:text-lg mb-8 sm:mb-12 hero-content font-[system-ui,sans-serif] max-w-xl mx-auto"
          style={{ color: 'var(--hero-color)', opacity: 0.7 }}
        >
          以下是我做过的一些项目
        </p>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 px-4 sm:px-0">
          {PROJECTS.map((project) => (
            <div
              key={project.title}
              className={`liquid-glass rounded-2xl p-6 text-left hero-content group hover:scale-[1.02] transition-transform duration-300`}
              style={{ color: 'var(--hero-color)' }}
            >
              {/* Gradient accent bar */}
              <div
                className={`h-1.5 rounded-full bg-gradient-to-r ${project.color} mb-5`}
              />

              <h3 className="text-xl sm:text-2xl font-serif italic mb-1">
                {project.title}
              </h3>
              <p
                className="text-xs sm:text-sm mb-4 font-[system-ui,sans-serif]"
                style={{ color: 'var(--hero-color)', opacity: 0.6 }}
              >
                {project.subtitle}
              </p>
              <p
                className="text-sm leading-relaxed mb-5 font-[system-ui,sans-serif]"
                style={{ color: 'var(--hero-color)', opacity: 0.8 }}
              >
                {project.description}
              </p>

              {/* Tech Tags */}
              <div className="flex flex-wrap gap-2 mb-5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-3 py-1 rounded-full font-[system-ui,sans-serif]"
                    style={{
                      color: 'var(--hero-color)',
                      opacity: 0.9,
                      background: 'rgba(255,255,255,0.08)',
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Link */}
              <a
                href={project.link}
                className="inline-block text-sm font-medium font-[system-ui,sans-serif] hover:underline underline-offset-4"
                style={{ color: 'var(--hero-color)' }}
                onClick={(e) => {
                  if (project.link === '#') e.preventDefault()
                }}
              >
                查看详情 →
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
