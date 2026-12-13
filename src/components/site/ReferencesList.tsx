import { ExternalLink } from "lucide-react";
import { apaYear, type Source } from "@/data/blog";

export function ReferencesList({ sources }: { sources: Source[] }) {
  return <ul className="space-y-6">
    {sources.map((source) => <li key={source.id} className="break-words pl-6 -indent-6 text-sm leading-7 text-cocoa/80">
      {source.author} ({apaYear(source)}). {source.journal ? <>{source.title}. <em>{source.journal}</em>. </> : <><em>{source.title}</em>. </>}
      {source.publisher && !source.journal && <>{source.publisher}. </>}
      <a href={source.url} target="_blank" rel="noopener noreferrer" className="underline decoration-terracotta/60 underline-offset-4 hover:text-terracotta [overflow-wrap:anywhere]">{source.url}<ExternalLink aria-label="Abrir fuente en otra pestaña" className="ml-1 inline size-3" /></a>
    </li>)}
  </ul>;
}