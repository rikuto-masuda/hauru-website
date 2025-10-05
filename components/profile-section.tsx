export default function ProfileSection() {
  const profileData = [
    { label: "源氏名", value: "はうる" },
    { label: "誕生日", value: "3月15日" },
    { label: "星座", value: "うお座" },
    { label: "血液型", value: "A型" },
    { label: "身長", value: "178cm" },
    { label: "お酒の強さ", value: "強い" },
    { label: "好きなもの", value: "音楽、映画、美味しい食事" },
    { label: "特技", value: "ピアノ、会話" },
  ]

  return (
    <section id="profile" className="py-20 md:py-32 px-4 md:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-16 md:mb-24">
          <span className="text-primary">Profile</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Image */}
          <div className="relative aspect-[3/4] overflow-hidden rounded-lg">
            <img
              src="/elegant-man-in-gray-suit-and-black-shirt-professio.jpg"
              alt="はうる プロフィール写真"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Profile Details */}
          <div className="space-y-6">
            {profileData.map((item, index) => (
              <div key={index} className="flex border-b border-border pb-4 hover:border-primary transition-colors">
                <dt className="font-serif text-lg md:text-xl text-muted-foreground min-w-[140px]">{item.label}</dt>
                <dd className="text-lg md:text-xl font-medium">{item.value}</dd>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
