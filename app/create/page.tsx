"use client";

import { Suspense, useState, useMemo, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import type { Portfolio } from "@/lib/types";
import { encode } from "@/lib/codec";
import { templatePresets } from "@/lib/template-presets";
import BasicsForm from "@/components/create/BasicsForm";
import LinksForm from "@/components/create/LinksForm";
import ExperienceForm from "@/components/create/ExperienceForm";
import ProjectsForm from "@/components/create/ProjectsForm";
import SkillsForm from "@/components/create/SkillsForm";

const emptyPortfolio: Portfolio = {
  name: "",
  title: "",
  bio: "",
  links: {},
  experience: [],
  projects: [],
  skills: [],
};

function getInitialData(templateId: string | null): Portfolio {
  if (!templateId) return emptyPortfolio;
  const preset = templatePresets.find((t) => t.id === templateId);
  return preset ? { ...preset.data } : emptyPortfolio;
}

function CreateForm() {
  const searchParams = useSearchParams();
  const templateId = searchParams.get("template");
  const [data, setData] = useState<Portfolio>(() => getInitialData(templateId));
  const [generatedUrl, setGeneratedUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const preset = templatePresets.find((t) => t.id === templateId);
    if (preset) {
      setData({ ...preset.data });
    }
  }, [templateId]);

  const estimatedLength = useMemo(() => {
    try {
      const hash = encode(data);
      return hash.length;
    } catch {
      return 0;
    }
  }, [data]);

  const isValid = data.name.trim() && data.title.trim() && data.bio.trim();

  const generate = () => {
    if (!isValid) return;
    const cleaned: Portfolio = {
      ...data,
      avatar: data.avatar || undefined,
      links: Object.fromEntries(
        Object.entries(data.links).filter(([, v]) => v)
      ),
      experience: data.experience.filter((e) => e.company && e.role),
      projects: data.projects
        .filter((p) => p.name)
        .map((p) => ({ ...p, url: p.url || undefined })),
    };
    const hash = encode(cleaned);
    const url = `${window.location.origin}/p/${hash}`;
    setGeneratedUrl(url);
  };

  const copyUrl = async () => {
    if (!generatedUrl) return;
    await navigator.clipboard.writeText(generatedUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <h1 className="mb-8 text-2xl font-semibold tracking-tighter">
        Create your portfolio
      </h1>

      {templateId && templatePresets.find((t) => t.id === templateId) && (
        <div className="mb-6 flex items-center justify-between border border-neutral-200 dark:border-neutral-800 px-4 py-3">
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            Using the{" "}
            <span className="font-medium text-neutral-900 dark:text-neutral-100">
              {templatePresets.find((t) => t.id === templateId)!.label}
            </span>{" "}
            template. Replace the placeholder content with your own details.
          </p>
          <Link
            href="/create"
            className="shrink-0 ml-4 text-xs text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors underline underline-offset-2"
          >
            Clear
          </Link>
        </div>
      )}

      <p className="mb-8 text-neutral-600 dark:text-neutral-400">
        Fill in your details below. Everything is encoded into the URL. Nothing is stored.
      </p>

      <div className="space-y-8">
        <BasicsForm data={data} onChange={setData} />
        <LinksForm data={data} onChange={setData} />
        <ExperienceForm data={data} onChange={setData} />
        <ProjectsForm data={data} onChange={setData} />
        <SkillsForm data={data} onChange={setData} />
      </div>

      <div className="mt-8 flex items-center justify-between text-sm text-neutral-500 font-mono">
        <span>~{estimatedLength} chars</span>
        <span className={estimatedLength > 2000 ? "text-red-500" : estimatedLength > 1500 ? "text-amber-500" : ""}>
          {estimatedLength > 2000 ? "url too long" : estimatedLength > 1500 ? "getting long" : ""}
        </span>
      </div>

      <button
        onClick={generate}
        disabled={!isValid}
        className="mt-4 w-full bg-neutral-900 dark:bg-neutral-100 text-white dark:text-black py-3 text-sm font-medium hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
      >
        Generate Portfolio
      </button>

      {generatedUrl && (
        <div className="mt-8 space-y-4">
          <p className="text-neutral-800 dark:text-neutral-200 font-medium">
            Your portfolio is ready.
          </p>
          <div className="flex gap-2">
            <input
              type="text"
              readOnly
              value={generatedUrl}
              className="flex-1 bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 px-3 py-2 text-sm font-mono text-foreground truncate focus:outline-none"
            />
            <button
              onClick={copyUrl}
              className="shrink-0 px-4 py-2 text-sm border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
            >
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
          <Link
            href={generatedUrl.replace(window.location.origin, "")}
            className="inline-flex items-center text-sm underline transition-all decoration-neutral-400 dark:decoration-neutral-600 underline-offset-2 decoration-[0.1em] hover:text-neutral-800 dark:hover:text-neutral-100"
          >
            View portfolio →
          </Link>
        </div>
      )}
    </>
  );
}

export default function CreatePage() {
  return (
    <section className="pb-20">
      <nav className="-ml-[8px] mb-16 tracking-tight">
        <div className="lg:sticky lg:top-20">
          <div className="flex flex-row items-start relative px-0 pb-0 md:overflow-auto scroll-pr-6 md:relative">
            <div className="flex flex-row space-x-0 pr-10">
              <Link
                href="/"
                className="transition-all hover:text-neutral-800 dark:hover:text-neutral-200 flex align-middle relative py-1 px-2 m-1"
              >
                home
              </Link>
              <Link
                href="/create"
                className="transition-all hover:text-neutral-800 dark:hover:text-neutral-200 flex align-middle relative py-1 px-2 m-1"
              >
                create
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <Suspense>
        <CreateForm />
      </Suspense>
    </section>
  );
}
