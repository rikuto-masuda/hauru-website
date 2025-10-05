export default function MessageSection() {
  return (
    <section id="message" className="py-20 md:py-32 px-4 md:px-8 lg:px-16 bg-secondary">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-16 md:mb-24">
          <span className="text-primary">Message</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Image */}
          <div className="relative aspect-[3/4] overflow-hidden rounded-lg order-2 md:order-1">
            <img src="/stylish-man-in-denim-jacket-casual-portrait-friend.jpg" alt="はうる メッセージ写真" className="w-full h-full object-cover" />
          </div>

          {/* Message Content */}
          <div className="space-y-6 order-1 md:order-2">
            <p className="text-lg md:text-xl leading-relaxed text-muted-foreground">初めまして、はうると申します。</p>
            <p className="text-lg md:text-xl leading-relaxed text-muted-foreground">
              お客様一人ひとりとの出会いを大切に、心から楽しい時間を過ごしていただけるよう心がけています。
            </p>
            <p className="text-lg md:text-xl leading-relaxed text-muted-foreground">
              音楽や映画の話、日常の何気ない会話まで、どんなお話でも大歓迎です。あなたの特別な時間を、私と一緒に過ごしませんか？
            </p>
            <p className="text-lg md:text-xl leading-relaxed text-muted-foreground">
              お店でお会いできることを、心よりお待ちしております。
            </p>
            <p className="text-xl md:text-2xl font-serif font-semibold mt-8 text-primary">はうる</p>
          </div>
        </div>
      </div>
    </section>
  )
}
