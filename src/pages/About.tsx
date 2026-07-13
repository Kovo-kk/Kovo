const SKILLS = {
  前端: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js', 'HTML5/CSS3'],
  后端: ['Node.js', 'Express', 'Python', 'MongoDB', 'REST APIs'],
  工具: ['Git', 'VS Code', 'Figma', 'Docker', 'Linux'],
}

export default function About() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center overflow-y-auto">
      <div className="max-w-3xl w-full mx-auto py-8 sm:py-12 px-4">
        {/* Section Title */}
        <h2
          className="text-3xl sm:text-4xl md:text-5xl font-serif italic mb-6 hero-content"
          style={{ color: 'var(--hero-color)' }}
        >
          关于我
        </h2>

        {/* Bio */}
        <p
          className="text-base sm:text-lg leading-relaxed mb-6 hero-content font-[system-ui,sans-serif] max-w-2xl mx-auto"
          style={{ color: 'var(--hero-color)', opacity: 0.8 }}
        >
          我是 Kovo，一名全栈开发者，热衷于构建简洁实用的 Web 应用。
          喜欢将复杂问题转化为简单优雅的解决方案。
          不写代码的时候，你可能会看到我在探索新技术或参与开源项目。
        </p>
        <p
          className="text-base sm:text-lg leading-relaxed mb-10 hero-content font-[system-ui,sans-serif] max-w-2xl mx-auto"
          style={{ color: 'var(--hero-color)', opacity: 0.7 }}
        >
          目前专注于全栈 Web 开发 —— 从精心打造响应式前端界面，
          到设计可扩展的后端架构。始终渴望学习，乐于迎接新挑战。
        </p>

        {/* Skills */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-2xl mx-auto">
          {Object.entries(SKILLS).map(([category, skills]) => (
            <div
              key={category}
              className="liquid-glass rounded-2xl p-5 hero-content"
              style={{ color: 'var(--hero-color)' }}
            >
              <h3 className="text-lg font-serif italic mb-4">{category}</h3>
              <div className="flex flex-wrap justify-center gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs px-3 py-1.5 rounded-full font-[system-ui,sans-serif]"
                    style={{
                      color: 'var(--hero-color)',
                      opacity: 0.9,
                      background: 'rgba(255,255,255,0.08)',
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
