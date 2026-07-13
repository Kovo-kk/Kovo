import { useState, useCallback, useRef } from 'react'
import { Link, useLocation, Outlet, useNavigate } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

/* ── Constants ── */

const VIDEOS = [
  {
    url: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_081127_0992a171-d3c6-4978-8213-0ec5df8b6d63.mp4',
    label: 'Golden Hour',
  },
  {
    url: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_092026_dd05b805-ea0f-40b2-8c52-332b88502592.mp4',
    label: 'Still Water',
  },
  {
    url: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_081042_df7202bf-bd80-4b2b-bbc6-1f09ba2870e9.mp4',
    label: 'Deep Woods',
  },
  {
    url: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_080959_4cac5234-3573-464e-a5b7-76b94b8a7d61.mp4',
    label: 'Quiet Dawn',
  },
] as const

const NAV_LINKS = [
  { label: '首页', path: '/' },
  { label: '项目', path: '/projects' },
  { label: '关于', path: '/about' },
  { label: '联系', path: '/contact' },
] as const

const PNG_OVERLAY =
  'https://soft-zoom-63098134.figma.site/_assets/v11/0b4a435b2df2747593c43d7a1c9b4578f7d8d90c.png'

const CROSSFADE_MS = 1000
const MENU_ANIM_MS = 300

type MenuAnimState = 'closed' | 'opening' | 'open' | 'closing'

/* ── Component ── */

export default function Layout() {
  const [activeVideo, setActiveVideo] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [menuAnimState, setMenuAnimState] = useState<MenuAnimState>('closed')

  const transitioningRef = useRef(false)
  const cooldownRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const menuTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const location = useLocation()
  const navigate = useNavigate()

  /* ── Video switching with cooldown ── */
  const switchVideo = useCallback(
    (index: number) => {
      if (index === activeVideo || transitioningRef.current) return
      transitioningRef.current = true
      setIsTransitioning(true)
      setActiveVideo(index)
      if (cooldownRef.current) clearTimeout(cooldownRef.current)
      cooldownRef.current = setTimeout(() => {
        transitioningRef.current = false
        setIsTransitioning(false)
      }, CROSSFADE_MS)
    },
    [activeVideo],
  )

  /* ── Mobile menu toggle ── */
  const toggleMobileMenu = useCallback(() => {
    if (menuTimerRef.current) return
    if (menuAnimState === 'closed') {
      setMenuAnimState('opening')
      menuTimerRef.current = setTimeout(() => {
        setMenuAnimState('open')
        menuTimerRef.current = null
      }, MENU_ANIM_MS)
    } else if (menuAnimState === 'open') {
      setMenuAnimState('closing')
      menuTimerRef.current = setTimeout(() => {
        setMenuAnimState('closed')
        menuTimerRef.current = null
      }, MENU_ANIM_MS)
    }
  }, [menuAnimState])

  const closeMobileMenu = useCallback(() => {
    if (menuAnimState === 'open') {
      toggleMobileMenu()
    }
  }, [menuAnimState, toggleMobileMenu])

  /* ── Navigate and close menu ── */
  const navigateTo = useCallback(
    (path: string) => {
      closeMobileMenu()
      navigate(path)
    },
    [closeMobileMenu, navigate],
  )

  /* ── Dark mode when Deep Woods (index 2) is active ── */
  const isDarkMode = activeVideo === 2
  const darkColor = '#182C41'

  /* ── Hamburger icon visibility ── */
  const showMenuIcon = menuAnimState === 'closed' || menuAnimState === 'closing'
  const showXIcon = menuAnimState === 'open' || menuAnimState === 'opening'
  const menuIsAnimatingOut = menuAnimState === 'opening' || menuAnimState === 'closing'

  const menuIconAnimClass =
    menuAnimState === 'opening'
      ? 'hamburger-icon-out'
      : menuAnimState === 'closing'
        ? 'hamburger-icon-in'
        : ''

  const xIconAnimClass =
    menuAnimState === 'opening'
      ? 'hamburger-icon-in'
      : menuAnimState === 'closing'
        ? 'hamburger-icon-out'
        : ''

  const linkShouldAnimate = menuAnimState === 'opening' || menuAnimState === 'open'

  return (
    <section
      className="relative w-full h-screen overflow-hidden bg-black"
      style={{ '--hero-color': isDarkMode ? darkColor : '#ffffff' } as React.CSSProperties}
    >
      {/* ════════════════════════════════════════════
          VIDEO LAYERS (z-0)
          ════════════════════════════════════════════ */}
      {VIDEOS.map((video, index) => (
        <video
          key={video.label}
          className={`absolute inset-0 w-full h-full object-cover video-layer ${
            index === activeVideo ? 'opacity-100' : 'opacity-0'
          }`}
          autoPlay
          muted
          loop
          playsInline
          src={video.url}
        />
      ))}

      {/* ════════════════════════════════════════════
          PNG OVERLAY (z-1)
          ════════════════════════════════════════════ */}
      <img
        src={PNG_OVERLAY}
        alt=""
        className="absolute inset-0 w-full h-full object-cover z-[1] animate-train-bob pointer-events-none select-none"
      />

      {/* ════════════════════════════════════════════
          MOBILE MENU OVERLAY (z-50)
          ════════════════════════════════════════════ */}
      {(menuAnimState === 'opening' || menuAnimState === 'open') && (
        <div className="fixed inset-0 z-50 mobile-menu-backdrop bg-black/60 backdrop-blur-sm">
          <div className="flex flex-col items-center justify-center h-full gap-6 px-4">
            {NAV_LINKS.map((link, i) => (
              <button
                key={link.label}
                onClick={() => navigateTo(link.path)}
                className={`text-white text-3xl menu-link-enter font-[system-ui,sans-serif] ${
                  linkShouldAnimate ? 'menu-link-enter-active' : ''
                } ${
                  location.pathname === link.path ? 'opacity-100' : 'opacity-70'
                }`}
                style={{ animationDelay: `${100 + i * 50}ms` }}
              >
                {link.label}
              </button>
            ))}
            <button
              className={`px-8 py-3 bg-white text-black rounded-full font-[system-ui,sans-serif] text-lg font-medium menu-btn-enter ${
                linkShouldAnimate ? 'menu-btn-enter-active' : ''
              }`}
              onClick={() => navigateTo('/projects')}
            >
              查看项目
            </button>
          </div>
        </div>
      )}

      {/* ════════════════════════════════════════════
          CONTENT LAYER (z-2)
          ════════════════════════════════════════════ */}
      <div className="relative z-[2] flex flex-col h-full px-4 sm:px-8 lg:px-12">
        {/* ── Navigation ── */}
        <nav className="flex items-center justify-between pt-6 sm:pt-8 flex-shrink-0">
          {/* Logo */}
          <Link
            to="/"
            className="text-white italic text-xl sm:text-2xl hover:opacity-80 transition-opacity"
          >
            Kovo
          </Link>

          {/* Desktop nav pill */}
          <div className="hidden md:flex items-center gap-1 liquid-glass rounded-full px-2 py-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                to={link.path}
                className={`text-white/90 hover:text-white text-sm px-3 py-1.5 rounded-full transition-colors font-[system-ui,sans-serif] ${
                  location.pathname === link.path
                    ? 'bg-white/15 text-white'
                    : ''
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/projects"
              className="ml-2 px-5 py-1.5 bg-white text-black rounded-full text-sm font-medium font-[system-ui,sans-serif] hover:bg-white/90 transition-colors"
            >
              查看项目
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden liquid-glass rounded-full w-10 h-10 flex items-center justify-center"
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
          >
            <div className="relative w-5 h-5">
              {/* Menu icon */}
              <Menu
                className={`absolute inset-0 text-white w-5 h-5 ${
                  menuIsAnimatingOut ? menuIconAnimClass : ''
                } ${
                  !menuIsAnimatingOut && !showMenuIcon
                    ? 'opacity-0 scale-75 rotate-90'
                    : !menuIsAnimatingOut
                      ? ''
                      : ''
                }`}
              />
              {/* X icon */}
              <X
                className={`absolute inset-0 text-white w-5 h-5 ${
                  menuIsAnimatingOut ? xIconAnimClass : ''
                } ${
                  !menuIsAnimatingOut && !showXIcon
                    ? 'opacity-0 -rotate-90 scale-75'
                    : !menuIsAnimatingOut
                      ? ''
                      : ''
                }`}
              />
            </div>
          </button>
        </nav>

        {/* ── Page Content ── */}
        <Outlet context={{ activeVideo, switchVideo, isTransitioning, isDarkMode }} />

        {/* ── Bottom Bar ── */}
        <div className="flex-shrink-0 pb-6 sm:pb-8 flex flex-wrap items-center justify-center gap-x-2 sm:gap-x-3 text-white/70 text-xs sm:text-sm font-[system-ui,sans-serif]">
          <span>React</span>
          <span className="hidden sm:inline text-white/30">·</span>
          <span>TypeScript</span>
          <span className="hidden sm:inline text-white/30">·</span>
          <span>Node.js</span>
          <span className="hidden sm:inline text-white/30">·</span>
          <span>全栈开发者</span>
        </div>
      </div>
    </section>
  )
}
