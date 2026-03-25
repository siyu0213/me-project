import { motion as Motion } from "framer-motion"
import { ArrowUpRight, Briefcase, Globe, Mail } from "lucide-react"
import { tv } from "tailwind-variants"
import { Button } from "@/components/ui/button"

const socialLink = tv({
  base: "inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/70 bg-white text-black transition-colors hover:bg-black hover:text-white",
})

const fadeInUp = {
  hidden: { opacity: 0, y: 28 },
  show: (delay) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1], delay },
  }),
}

function App() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f4f1ea] text-black">
      <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#f94144]/70 blur-3xl" />
      <div className="absolute -right-16 top-32 h-72 w-72 rounded-full bg-[#f8961e]/50 blur-3xl" />
      <div className="absolute bottom-8 left-1/3 h-80 w-80 rounded-full bg-[#577590]/50 blur-3xl" />

      <div className="mx-auto grid min-h-screen max-w-7xl grid-cols-1 border-x border-black/80 lg:grid-cols-12">
        <section className="relative flex flex-col justify-between border-b border-black/80 px-8 py-10 lg:col-span-8 lg:border-b-0 lg:border-r lg:px-12 lg:py-12">
          <Motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="show"
            custom={0}
            className="inline-flex w-fit border border-black/80 bg-white px-4 py-1.5 text-xs tracking-[0.28em] uppercase"
          >
            Creative Developer
          </Motion.div>

          <Motion.h1
            variants={fadeInUp}
            initial="hidden"
            animate="show"
            custom={0.15}
            className="mt-10 max-w-4xl text-5xl leading-[0.95] font-black tracking-[-0.04em] uppercase sm:text-7xl lg:text-8xl"
          >
            Bauhaus
            <span className="block text-[#f94144]">Digital</span>
            Atelier
          </Motion.h1>

          <Motion.p
            variants={fadeInUp}
            initial="hidden"
            animate="show"
            custom={0.3}
            className="mt-8 max-w-2xl text-base leading-relaxed text-black/75 sm:text-lg"
          >
            我将产品设计、品牌叙事与工程实现融合，打造兼具秩序和张力的数字体验。
            以现代包豪斯的几何语言，构建清晰、克制、可持续的个人作品表达。
          </Motion.p>

          <Motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="show"
            custom={0.45}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Button size="lg">
              查看作品
              <ArrowUpRight />
            </Button>
            <Button variant="secondary" size="lg">
              联系合作
            </Button>
          </Motion.div>
        </section>

        <aside className="relative flex flex-col justify-between bg-white/80 px-8 py-10 backdrop-blur lg:col-span-4 lg:px-10 lg:py-12">
          <Motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="show"
            custom={0.2}
            className="grid grid-cols-2 gap-3"
          >
            <div className="aspect-square border border-black/80 bg-[#f94144]" />
            <div className="aspect-square border border-black/80 bg-[#f8961e]" />
            <div className="aspect-square border border-black/80 bg-[#577590]" />
            <div className="aspect-square border border-black/80 bg-black" />
          </Motion.div>

          <Motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="show"
            custom={0.52}
            className="mt-10 border border-black/80 bg-[#f4f1ea] p-6"
          >
            <p className="text-xs tracking-[0.28em] uppercase text-black/60">Greeting</p>
            <p className="mt-2 text-2xl font-bold tracking-tight">Hello, 我是孙思语</p>
          </Motion.div>

          <Motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="show"
            custom={0.62}
            className="mt-8 flex items-center gap-3"
          >
            <a className={socialLink()} href="https://dribbble.com" target="_blank" rel="noreferrer">
              <Briefcase />
            </a>
            <a className={socialLink()} href="https://www.behance.net" target="_blank" rel="noreferrer">
              <Globe />
            </a>
            <a className={socialLink()} href="mailto:hello@example.com">
              <Mail />
            </a>
          </Motion.div>
        </aside>
      </div>
    </main>
  )
}

export default App
