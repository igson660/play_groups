/*
Design reminder for this page:
Minimal dark listening index, no ornamental hero, clear navigation, and immediate access to each audio page.
*/

import { Button } from "@/components/ui/button";
import { audioGroups } from "@/lib/audioGroups";
import { ArrowRight, Headphones } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="container flex min-h-screen flex-col py-10 md:py-14">
        <section className="mx-auto w-full max-w-5xl space-y-8">
          <header className="space-y-4 border-b border-white/10 pb-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-white/70">
              <Headphones className="h-4 w-4" />
              Arquivo de áudio
            </span>
            <div className="space-y-3">
              <h1 className="font-display text-4xl uppercase tracking-[0.08em] text-white md:text-6xl">
                Grupos A1 a A6
              </h1>
              <p className="max-w-2xl text-base leading-7 text-white/70 md:text-lg">
                Selecione um grupo para abrir a página individual e ouvir o respectivo áudio. A interface foi reduzida para manter o foco apenas na reprodução.
              </p>
            </div>
          </header>

          <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {audioGroups.map((group) => (
              <article
                key={group.id}
                className="rounded-3xl border border-white/10 bg-card/80 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.28)]"
              >
                <div className="space-y-3">
                  <p className="font-display text-4xl uppercase tracking-[0.1em] text-white">
                    {group.code}
                  </p>
                  <p className="text-sm leading-7 text-white/65">{group.description}</p>
                </div>
                <div className="mt-6">
                  <Link href={`/grupo/${group.id}`}>
                    <Button className="h-12 w-full rounded-xl bg-primary px-5 text-primary-foreground hover:bg-primary/90">
                      Abrir áudio
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </article>
            ))}
          </section>
        </section>

        <footer className="mx-auto mt-10 w-full max-w-5xl border-t border-white/10 pt-6 text-sm text-white/50">
          Criado por Igson Félix
        </footer>
      </main>
    </div>
  );
}
