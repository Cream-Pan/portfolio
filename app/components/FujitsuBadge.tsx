"use client";

import { useRef, useState } from "react";
import { experienceSection } from "@/app/data/portfolioData";
import type { Language } from "@/app/lib/i18n";

export type BadgeAvailability = {
  hasPng: boolean;
  hasPdf: boolean;
};

export function FujitsuBadge({
  lang,
  hasPng,
  hasPdf,
}: BadgeAvailability & { lang: Language }) {
  const labels = experienceSection.badgeLabels;
  const [pngFailed, setPngFailed] = useState(false);
  // <dialog> の showModal() を使うと、Esc で閉じる・開いている間フォーカスを
  // モーダル内に留める・閉じたら元のボタンにフォーカスを戻す、をブラウザがやってくれる
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openModal = () => dialogRef.current?.showModal();
  const closeModal = () => dialogRef.current?.close();

  const showPng = hasPng && !pngFailed;

  return (
    <>
      <div className="mt-5 p-4 rounded-xl border border-emerald-primary/30 bg-emerald-soft/25 dark:bg-slate-900/50 flex flex-col sm:flex-row sm:items-center gap-4">
        {showPng ? (
          <button
            type="button"
            onClick={openModal}
            aria-label={labels.clickToEnlarge[lang]}
            className="group/badge relative w-20 h-20 rounded-xl overflow-hidden border border-emerald-primary/40 shadow-sm shrink-0 bg-slate-950 cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-primary"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/badges/fujitsu-open-badge.png"
              alt={labels.badgeCaption[lang]}
              onError={() => setPngFailed(true)}
              className="w-full h-full object-cover transition-transform duration-300 group-hover/badge:scale-105"
            />
            <span className="absolute inset-0 bg-black/0 group-hover/badge:bg-black/35 transition-colors flex items-center justify-center">
              <svg
                className="w-5 h-5 text-white opacity-0 group-hover/badge:opacity-100 transition-opacity"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16zm0-11v6m-3-3h6"
                />
              </svg>
            </span>
          </button>
        ) : (
          <div className="w-20 h-20 rounded-xl border border-dashed border-emerald-primary/50 bg-emerald-soft/40 dark:bg-emerald-soft/20 flex flex-col items-center justify-center shrink-0 text-emerald-primary p-2 text-center">
            <svg
              className="w-7 h-7 mb-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.8}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
              />
            </svg>
            <span className="text-[10px] font-bold leading-tight uppercase tracking-wider">
              Badge
            </span>
          </div>
        )}

        <div className="flex-1 min-w-0 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-soft text-emerald-primary border border-emerald-primary/25">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-primary" />
              {labels.verifiedTitle[lang]}
            </span>
            {showPng && (
              <button
                type="button"
                onClick={openModal}
                className="text-xs text-text-sub hover:text-emerald-primary underline underline-offset-2 transition-colors cursor-pointer"
              >
                {labels.clickToEnlarge[lang]}
              </button>
            )}
          </div>

          <p className="text-sm font-semibold text-text-main">
            {labels.badgeCaption[lang]}
          </p>
          {!showPng && (
            <p className="text-xs text-text-sub">
              {labels.placeholderDesc[lang]}
            </p>
          )}

          {hasPdf && (
            <div className="pt-1">
              <a
                href="/badges/fujitsu-open-badge.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg bg-emerald-primary text-white hover:opacity-90 transition-opacity"
              >
                <svg
                  className="w-3.5 h-3.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                {labels.openPdf[lang]}
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Modal for enlarged Open Badge PNG */}
      {showPng && (
        <dialog
          ref={dialogRef}
          aria-label={labels.badgeCaption[lang]}
          // 背景（dialog 自身）をクリックしたら閉じる。中身のクリックは target が子要素になる
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
          className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-slate-700 bg-white dark:bg-[#0f1635] p-0 shadow-2xl backdrop:bg-slate-950/80 backdrop:backdrop-blur-sm"
        >
          <div className="p-6 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-soft text-emerald-primary border border-emerald-primary/25">
                {labels.verifiedTitle[lang]}
              </span>
              <button
                type="button"
                onClick={closeModal}
                aria-label={labels.closeModal[lang]}
                className="p-1.5 rounded-lg text-text-sub hover:text-text-main hover:bg-slate-200/50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-950 aspect-square max-w-xs mx-auto">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/badges/fujitsu-open-badge.png"
                alt={labels.badgeCaption[lang]}
                className="w-full h-full object-contain"
              />
            </div>

            <p className="text-sm font-semibold text-center text-text-main">
              {labels.badgeCaption[lang]}
            </p>

            {hasPdf && (
              <div className="flex justify-center pt-1">
                <a
                  href="/badges/fujitsu-open-badge.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-lg bg-emerald-primary text-white hover:opacity-90 transition-opacity"
                >
                  {labels.openPdf[lang]}
                </a>
              </div>
            )}
          </div>
        </dialog>
      )}
    </>
  );
}
