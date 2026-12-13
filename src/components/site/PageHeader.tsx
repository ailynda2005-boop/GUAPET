import friends from "@/assets/guapet-friends.png";

export function PageHeader({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-section-soft text-foreground">
      <div className="container-site relative py-12 md:py-16 animate-fade-up">
        <div className="relative z-10 md:pr-40">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-4xl text-foreground md:text-6xl">{title}</h1>
        {text && <p className="mt-4 max-w-2xl text-muted-foreground">{text}</p>}
        </div>
        <img src={friends} alt="" width={1024} height={1024} loading="lazy" className="absolute bottom-0 right-5 hidden size-40 object-contain md:block" />
      </div>
    </section>
  );
}
