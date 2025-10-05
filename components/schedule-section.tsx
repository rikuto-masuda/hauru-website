export default function ScheduleSection() {
  return (
    <section id="schedule" className="py-20 md:py-32 px-4 md:px-8 lg:px-16">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-16 md:mb-24">
          <span className="text-primary">Schedule</span>
        </h2>

        <div className="space-y-8">
          <h3 className="text-2xl md:text-3xl font-serif text-center text-muted-foreground">今月の出勤予定</h3>

          {/* Calendar Placeholder */}
          <div className="relative aspect-[4/3] md:aspect-[16/9] bg-card rounded-lg overflow-hidden border border-border">
            <img src="/monthly-calendar-schedule-elegant-design.jpg" alt="出勤カレンダー" className="w-full h-full object-contain" />
          </div>

          <p className="text-center text-muted-foreground text-lg">
            ※出勤予定は変更になる場合がございます。最新情報はお店にお問い合わせください。
          </p>
        </div>
      </div>
    </section>
  )
}
