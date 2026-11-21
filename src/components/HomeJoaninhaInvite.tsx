"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useId, useState } from "react";
import { joaninha } from "@/data/joaninha";

const STORAGE_KEY = "nobre-joaninha-invite-v2";

/**
 * Pop-up quase em tela cheia convidando a conhecer a página da Joaninha.
 * Pode ser fechado; não reaparece na mesma sessão do navegador.
 */
export function HomeJoaninhaInvite() {
  const titleId = useId();
  const [open, setOpen] = useState(false);

  /**
   * Fecha o pop-up e marca o convite como dispensado nesta sessão.
   */
  const dismiss = useCallback(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // ignora falha de storage
    }
    setOpen(false);
  }, []);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY) === "1") return;
    } catch {
      // storage indisponível: mostra o convite mesmo assim
    }
    const timer = window.setTimeout(() => setOpen(true), 450);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismiss();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, dismiss]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90] bg-[#0c0907]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
        >
          <motion.div
            className="relative flex h-[100dvh] w-full flex-col overflow-hidden text-[#f3ebe0] md:flex-row"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              type="button"
              onClick={dismiss}
              className="absolute right-3 top-3 z-20 inline-flex h-11 w-11 items-center justify-center border border-[#f3ebe0]/40 bg-[#1a1410]/70 text-xl text-[#f3ebe0] backdrop-blur-sm transition hover:border-[#d4a574] hover:text-[#d4a574] md:right-5 md:top-5"
              aria-label="Fechar convite"
            >
              ×
            </button>

            <div className="relative min-h-[42dvh] flex-1 md:min-h-0 md:w-[58%]">
              <Image
                src={joaninha.inviteImage}
                alt="Joaninha em oração diante da imagem de São Francisco — ilustração em estilo cordel de Emicles Nogueira Nobre"
                fill
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, 58vw"
                preload
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0c0907] via-[#0c0907]/25 to-transparent md:bg-gradient-to-r md:from-transparent md:via-[#0c0907]/15 md:to-[#0c0907]/85" />
            </div>

            <div className="relative z-10 flex flex-1 flex-col justify-end px-5 pb-8 pt-4 sm:px-8 md:w-[42%] md:justify-center md:px-12 md:pb-12 md:pt-12 lg:px-16">
              <p className="text-xs uppercase tracking-[0.28em] text-[#d4a574]">
                {joaninha.inviteEyebrow}
              </p>
              <h2
                id={titleId}
                className="mt-3 max-w-xl text-4xl tracking-tight sm:text-5xl md:text-5xl lg:text-6xl"
                style={{ fontFamily: "var(--font-display), serif" }}
              >
                {joaninha.inviteTitle}
              </h2>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-[#f3ebe0]/82 sm:text-lg md:text-xl">
                {joaninha.inviteLead}
              </p>
              <p className="mt-4 text-sm tracking-wide text-[#d4a574]">
                {joaninha.ageAtTribute} anos · {joaninha.birthdayLabel}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3 md:mt-10">
                <Link
                  href={joaninha.path}
                  className="inline-flex min-h-12 items-center bg-[#d4a574] px-6 py-3 text-sm font-medium tracking-wide text-[#1a1410] transition hover:bg-[#e2b687]"
                  onClick={dismiss}
                >
                  {joaninha.inviteCta}
                </Link>
                <button
                  type="button"
                  onClick={dismiss}
                  className="inline-flex min-h-12 items-center border border-[#f3ebe0]/35 px-5 py-3 text-sm tracking-wide text-[#f3ebe0]/85 transition hover:border-[#f3ebe0] hover:text-[#f3ebe0]"
                >
                  Continuar no site do Nobre
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
