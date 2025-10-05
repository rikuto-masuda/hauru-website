import { Instagram, Music2, MessageCircle } from "lucide-react"

export default function SnsSection() {
  const socialLinks = [
    {
      name: "Instagram",
      icon: Instagram,
      url: "#",
      handle: "@hauru_monstar",
    },
    {
      name: "TikTok",
      icon: Music2,
      url: "#",
      handle: "@hauru_official",
    },
    {
      name: "LINE",
      icon: MessageCircle,
      url: "#",
      handle: "はうる公式",
    },
  ]

  return (
    <section id="sns" className="py-20 md:py-32 px-4 md:px-8 lg:px-16 bg-secondary">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-16 md:mb-24">
          <span className="text-primary">Follow Me</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.url}
              className="group flex flex-col items-center gap-6 p-8 rounded-lg bg-card border border-border hover:border-primary transition-all duration-300 hover:scale-105"
            >
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors">
                <social.icon className="w-10 h-10 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <div className="text-center">
                <h3 className="text-2xl font-serif font-semibold mb-2">{social.name}</h3>
                <p className="text-muted-foreground">{social.handle}</p>
              </div>
            </a>
          ))}
        </div>

        <p className="text-center text-muted-foreground text-lg mt-12">
          日々の様子や最新情報を発信しています。ぜひフォローしてください！
        </p>
      </div>
    </section>
  )
}
