import { type GuideSection } from "@/lib/winter-data";

interface TravelGuideProps {
  sections: GuideSection[];
}

export function TravelGuide({ sections }: TravelGuideProps) {
  return (
    <div className="grid sm:grid-cols-2 gap-4">
      {sections.map((section) => (
        <div
          key={section.title}
          className="flex flex-col gap-3 p-4 rounded-xl border bg-card shadow-sm"
        >
          <h3 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            {section.title}
          </h3>
          <ul className="flex flex-col gap-2">
            {section.items.map((item) => (
              <li key={item.name} className="text-sm leading-snug">
                <span className="font-medium text-foreground">{item.name}</span>
                {item.detail && (
                  <span className="text-muted-foreground"> · {item.detail}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
