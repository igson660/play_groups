/*
Design reminder for this page:
Minimal dark listening room, one audio player as the central element, and no decorative side panels.
*/

import { Button } from "@/components/ui/button";
import { getAudioGroup } from "@/lib/audioGroups";
import { ArrowLeft, PlayCircle } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "wouter";

export default function GroupPage() {
  const params = useParams();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);

  const group = useMemo(() => getAudioGroup(params.id ?? ""), [params.id]);

  useEffect(() => {
    if (!group || !audioRef.current) return;

    audioRef.current.currentTime = 0;
    const playPromise = audioRef.current.play();

    if (playPromise) {
      playPromise
        .then(() => setAutoplayBlocked(false))
        .catch(() => setAutoplayBlocked(true));
    }
  }, [group]);

  if (!group) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <main className="container flex min-h-screen items-center py-10">
          <div className="mx-auto w-full max-w-3xl rounded-3xl border border-white/10 bg-card/80 p-8 shadow-[0_20px_60px_rgba(0,0,0,0.28)]">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.24em] text-white/50">Página não encontrada</p>
              <h1 className="font-display text-4xl uppercase tracking-[0.08em] text-white">
                Grupo inválido
              </h1>
              <p className="text-base leading-7 text-white/65">
                O grupo informado não existe. Volte para a página inicial e escolha um áudio entre A1 e A6.
              </p>
              <Link href="/">
                <Button className="h-12 rounded-xl bg-primary px-5 text-primary-foreground hover:bg-primary/90">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Voltar
                </Button>
              </Link>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="container flex min-h-screen flex-col py-10 md:py-14">
        <section className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center">
          <div className="rounded-[2rem] border border-white/10 bg-card/80 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.28)] md:p-8">
            <div className="mb-8 flex items-start justify-between gap-4 border-b border-white/10 pb-6">
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.26em] text-white/50">
                  Página de áudio
                </p>
                <h1 className="font-display text-5xl uppercase tracking-[0.1em] text-white md:text-6xl">
                  {group.code}
                </h1>
                <p className="text-base leading-7 text-white/65">{group.title}</p>
              </div>
              <Link href="/">
                <Button variant="outline" className="h-12 rounded-xl border-white/15 bg-transparent px-5 text-white hover:bg-white hover:text-black">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Voltar
                </Button>
              </Link>
            </div>

            <div className="space-y-5">
              <div className="flex items-center gap-3 text-white/70">
                <PlayCircle className="h-5 w-5 text-primary" />
                <p className="text-sm leading-7">
                  A página tenta reproduzir o áudio automaticamente. Se o navegador bloquear, basta tocar no player abaixo.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/20 p-4 md:p-5">
                <audio ref={audioRef} controls autoPlay preload="auto" className="audio-player w-full">
                  <source src={group.audioUrl} type="audio/ogg" />
                  Seu navegador não suporta reprodução de áudio.
                </audio>
              </div>

              {autoplayBlocked ? (
                <p className="text-sm leading-7 text-white/55">
                  O autoplay foi bloqueado neste navegador. A reprodução manual continua disponível no player.
                </p>
              ) : (
                <p className="text-sm leading-7 text-white/55">
                  Se o navegador permitir, o áudio pode começar automaticamente ao abrir esta rota.
                </p>
              )}
            </div>
          </div>
        </section>

        <footer className="mx-auto mt-8 w-full max-w-3xl text-sm text-white/50">
          Criado por Igson Félix
        </footer>
      </main>
    </div>
  );
}
