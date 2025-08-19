import { useEffect } from 'react'

const SmoothScroll = () => {
  useEffect(() => {
    const initializeSmoothScroll = () => {
      let animationId = null
      let scrollTarget = window.scrollY
      let currentScroll = window.scrollY
      let isScrolling = false
      const ease = 0.12
      const scrollSpeed = 1.0

      const lerp = (start, end, factor) => {
        return start + (end - start) * factor
      }

      const updateScroll = () => {
        const diff = Math.abs(scrollTarget - currentScroll)
        
        if (diff > 0.5) {
          currentScroll = lerp(currentScroll, scrollTarget, ease)
          window.scrollTo(0, currentScroll)
          animationId = requestAnimationFrame(updateScroll)
          isScrolling = true
        } else {
          currentScroll = scrollTarget
          window.scrollTo(0, currentScroll)
          isScrolling = false
          if (animationId) {
            cancelAnimationFrame(animationId)
            animationId = null
          }
        }
      }

      const handleWheel = (e) => {
        e.preventDefault()
        
        const delta = e.deltaY * scrollSpeed
        scrollTarget += delta
        
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight
        scrollTarget = Math.max(0, Math.min(scrollTarget, maxScroll))
        
        if (!isScrolling && animationId === null) {
          updateScroll()
        }
      }

      const handleKeydown = (e) => {
        const keys = [32, 33, 34, 35, 36, 38, 40]
        if (keys.includes(e.keyCode)) {
          e.preventDefault()
          
          let delta = 0
          switch (e.keyCode) {
            case 32: // Space
            case 34: // Page Down
              delta = window.innerHeight * 0.8
              break
            case 33: // Page Up
              delta = -window.innerHeight * 0.8
              break
            case 35: // End
              scrollTarget = document.documentElement.scrollHeight - window.innerHeight
              updateScroll()
              return
            case 36: // Home
              scrollTarget = 0
              updateScroll()
              return
            case 38: // Arrow Up
              delta = -80
              break
            case 40: // Arrow Down
              delta = 80
              break
          }
          
          if (delta !== 0) {
            scrollTarget += delta
            const maxScroll = document.documentElement.scrollHeight - window.innerHeight
            scrollTarget = Math.max(0, Math.min(scrollTarget, maxScroll))
            
            if (!isScrolling && animationId === null) {
              updateScroll()
            }
          }
        }
      }

      const handleResize = () => {
        scrollTarget = window.scrollY
        currentScroll = scrollTarget
      }

      const handleScroll = () => {
        if (!isScrolling) {
          scrollTarget = window.scrollY
          currentScroll = scrollTarget
        }
      }

      const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
      const isTouch = 'ontouchstart' in window
      
      if (!isMobile && !isTouch && window.innerWidth > 768) {
        document.documentElement.style.scrollBehavior = 'auto'
        
        document.addEventListener('wheel', handleWheel, { passive: false })
        document.addEventListener('keydown', handleKeydown, { passive: false })
        window.addEventListener('resize', handleResize)
        window.addEventListener('scroll', handleScroll, { passive: true })
        
        return () => {
          if (animationId) {
            cancelAnimationFrame(animationId)
          }
          document.removeEventListener('wheel', handleWheel)
          document.removeEventListener('keydown', handleKeydown)
          window.removeEventListener('resize', handleResize)
          window.removeEventListener('scroll', handleScroll)
          document.documentElement.style.scrollBehavior = ''
        }
      } else {
        document.documentElement.style.scrollBehavior = 'smooth'
        return () => {
          document.documentElement.style.scrollBehavior = ''
        }
      }
    }

    const cleanup = initializeSmoothScroll()
    return cleanup
  }, [])

  return null
}

export default SmoothScroll