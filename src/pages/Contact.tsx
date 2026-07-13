import { Mail, Github, Phone } from 'lucide-react'

const CONTACT_METHODS = [
  {
    icon: Mail,
    label: 'QQ邮箱',
    value: '327019212@qq.com',
    href: 'mailto:327019212@qq.com',
    color: 'from-blue-500/20 to-cyan-500/10',
  },
  {
    icon: Mail,
    label: 'Gmail',
    value: '327019212kk@gmail.com',
    href: 'mailto:327019212kk@gmail.com',
    color: 'from-red-500/20 to-rose-500/10',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/kovo',
    href: 'https://github.com',
    color: 'from-gray-500/20 to-slate-500/10',
  },
  {
    icon: Phone,
    label: '电话',
    value: '15767894778',
    href: 'tel:15767894778',
    color: 'from-green-500/20 to-emerald-500/10',
  },
]

export default function Contact() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center">
      <div className="max-w-2xl w-full mx-auto py-8 sm:py-12 px-4">
        {/* Section Title */}
        <h2
          className="text-3xl sm:text-4xl md:text-5xl font-serif italic mb-4 hero-content"
          style={{ color: 'var(--hero-color)' }}
        >
          联系我
        </h2>
        <p
          className="text-base sm:text-lg mb-10 hero-content font-[system-ui,sans-serif] max-w-xl mx-auto"
          style={{ color: 'var(--hero-color)', opacity: 0.7 }}
        >
          欢迎交流与合作，随时联系我！
        </p>

        {/* Contact Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
          {CONTACT_METHODS.map((method) => (
            <a
              key={method.label}
              href={method.href}
              target={method.href.startsWith('http') ? '_blank' : undefined}
              rel={
                method.href.startsWith('http')
                  ? 'noopener noreferrer'
                  : undefined
              }
              className="liquid-glass rounded-2xl p-6 hero-content group hover:scale-[1.03] transition-transform duration-300 flex flex-col items-center gap-3"
              style={{ color: 'var(--hero-color)' }}
            >
              {/* Icon */}
              <div
                className={`w-12 h-12 rounded-full bg-gradient-to-br ${method.color} flex items-center justify-center`}
              >
                <method.icon className="w-5 h-5" style={{ color: 'var(--hero-color)' }} />
              </div>
              <span className="text-sm font-medium font-[system-ui,sans-serif]">
                {method.label}
              </span>
              <span
                className="text-xs font-[system-ui,sans-serif]"
                style={{ color: 'var(--hero-color)', opacity: 0.6 }}
              >
                {method.value}
              </span>
            </a>
          ))}
        </div>

        {/* Contact Form */}
        <div
          className="liquid-glass rounded-2xl p-6 sm:p-8 mt-8 text-left hero-content max-w-md mx-auto"
          style={{ color: 'var(--hero-color)' }}
        >
          <h3 className="text-xl font-serif italic mb-5 text-center">
            发送消息
          </h3>
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault()
            }}
          >
            <input
              type="text"
              placeholder="你的名字"
              className="w-full bg-transparent border border-white/20 rounded-lg px-4 py-2.5 text-sm font-[system-ui,sans-serif] outline-none focus:border-white/50 transition-colors"
              style={{ color: 'var(--hero-color)' }}
            />
            <input
              type="email"
              placeholder="你的联系方式"
              className="w-full bg-transparent border border-white/20 rounded-lg px-4 py-2.5 text-sm font-[system-ui,sans-serif] outline-none focus:border-white/50 transition-colors"
              style={{ color: 'var(--hero-color)' }}
            />
            <textarea
              placeholder="你的留言"
              rows={4}
              className="w-full bg-transparent border border-white/20 rounded-lg px-4 py-2.5 text-sm font-[system-ui,sans-serif] outline-none focus:border-white/50 transition-colors resize-none"
              style={{ color: 'var(--hero-color)' }}
            />
            <button
              type="submit"
              className="w-full py-3 bg-white text-black rounded-full text-sm font-medium font-[system-ui,sans-serif] hover:bg-white/90 transition-colors"
            >
              发送消息
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
