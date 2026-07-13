import { Link, useOutletContext } from 'react-router-dom'

const VIDEOS = [
  { label: '金色时刻' },
  { label: '静水' },
  { label: '深林' },
  { label: '宁静黎明' },
] as const

interface OutletContext {
  activeVideo: number
  switchVideo: (index: number) => void
  isTransitioning: boolean
  isDarkMode: boolean
}

export default function Home() {
  const { activeVideo, switchVideo, isTransitioning, isDarkMode } =
    useOutletContext<OutletContext>()

  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center">
      {/* Badge */}
      <div
        className="liquid-glass rounded-full px-5 py-2 mb-6 sm:mb-8 hero-content"
        style={{ color: 'var(--hero-color)' }}
      >
        <span className="text-sm sm:text-base font-[system-ui,sans-serif]">
          全栈开发者 · 创意编程
        </span>
      </div>

      {/* Heading */}
      <h1
        className="text-4xl sm:text-5xl md:text-7xl lg:text-[5.5rem] leading-[1.1] max-w-4xl font-serif italic mb-6 sm:mb-8 hero-content"
        style={{ color: 'var(--hero-color)' }}
      >
        你好，我是 Kovo
        <br />
        用代码构建精彩网页
      </h1>

      {/* Subtext */}
      <p
        className="text-base sm:text-lg leading-relaxed max-w-xl mb-8 sm:mb-10 hero-content font-[system-ui,sans-serif]"
        style={{ color: 'var(--hero-color)', opacity: isDarkMode ? 0.8 : 0.7 }}
      >
        热衷于打造简洁高效的 Web 应用。
        从全栈平台到数据驱动工具 —— 将创意转化为精美的数字体验。
      </p>

      {/* CTA Buttons */}
      <div className="flex items-center gap-4 mb-8 sm:mb-10 hero-content">
        <Link
          to="/projects"
          className="px-8 py-3 bg-white text-black rounded-full text-sm font-medium font-[system-ui,sans-serif] hover:bg-white/90 transition-colors"
        >
          查看项目
        </Link>
        <Link
          to="/about"
          className="px-8 py-3 liquid-glass rounded-full text-sm font-medium font-[system-ui,sans-serif] hover:bg-white/10 transition-colors"
          style={{ color: 'var(--hero-color)' }}
        >
          关于我
        </Link>
      </div>

      {/* Video Switcher */}
      <div
        className="flex items-center gap-4 sm:gap-6 hero-content"
        style={{ color: 'var(--hero-color)' }}
      >
        {VIDEOS.map((video, index) => (
          <button
            key={video.label}
            onClick={() => switchVideo(index)}
            disabled={isTransitioning}
            className={`text-xs sm:text-sm font-[system-ui,sans-serif] pb-1 border-b-2 transition-all duration-300 ${
              index === activeVideo
                ? 'border-current opacity-100'
                : 'border-transparent opacity-50 hover:opacity-80'
            }`}
            style={{ color: 'inherit' }}
          >
            {video.label}
          </button>
        ))}
      </div>
    </div>
  )
}
