"use client";

import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";

interface PublishModalProps {
  isOpen: boolean;
  onClose: () => void;
  portfolioUrl: string;
}

export default function PublishModal({
  isOpen,
  onClose,
  portfolioUrl,
}: PublishModalProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const encodedUrl = encodeURIComponent(portfolioUrl);
  const twitterUrl = `https://twitter.com/intent/tweet?text=Check%20out%20my%20portfolio!&url=${encodedUrl}`;
  const linkedInUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;

  const copyUrl = async () => {
    await navigator.clipboard.writeText(portfolioUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md mx-4 bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 p-8 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
          aria-label="Close"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <h2 className="text-lg font-semibold tracking-tight mb-6">
          Your portfolio is live
        </h2>

        <div className="flex justify-center mb-6">
          <div className="p-3 bg-white rounded">
            <QRCodeSVG value={portfolioUrl} size={180} />
          </div>
        </div>

        <div className="flex gap-2 mb-6">
          <input
            type="text"
            readOnly
            value={portfolioUrl}
            className="flex-1 bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 px-3 py-2 text-sm font-mono text-foreground truncate focus:outline-none"
          />
          <button
            onClick={copyUrl}
            className="shrink-0 px-4 py-2 text-sm border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
          >
            {copied ? "Copied! \u2713" : "Copy"}
          </button>
        </div>

        <div className="flex gap-3">
          <a
            href={twitterUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 text-center py-2.5 text-sm border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
          >
            Share on Twitter
          </a>
          <a
            href={linkedInUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 text-center py-2.5 text-sm border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
          >
            Share on LinkedIn
          </a>
        </div>
      </div>
    </div>
  );
}
