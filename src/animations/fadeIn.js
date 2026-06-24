export const fadeIn = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
}

export const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
}

export const fadeLeft = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
}

export const stagger = (children = 0.08, delay = 0) => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: children, delayChildren: delay },
  },
})

export const wordRise = {
  hidden: { y: '110%' },
  visible: {
    y: '0%',
    transition: { duration: 0.95, ease: [0.22, 1, 0.36, 1] },
  },
}
