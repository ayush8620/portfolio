"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  GitMerge,
  Calendar,
  ExternalLink,
  FolderGit2,
  Code2,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

const contributionAreas = [
  {
    title: "MediaWiki Core",
    count: "4 merged",
    repo: "mediawiki/core",
    summary:
      "Removed hard-deprecated Profiler and WebRequest methods and migrated SpecialListGroupRights message parameters to plaintextParams.",
  },
  {
    title: "MediaWiki Extensions",
    count: "15 merged",
    repo: "15 extension repos",
    summary:
      "Dropped unused ConfigRegistry entries, migrated Description2 to MainConfig, and tightened message escaping across Wikibase, WikiLambda, CentralAuth, and 12 more extensions.",
  },
  {
    title: "Pywikibot Core",
    count: "2 merged",
    repo: "pywikibot/core",
    summary:
      "Updated unit test assertions from assertRaises to assertRaisesRegex for stricter exception message validation.",
  },
];

const mergedChanges = [
  {
    id: 1339713,
    date: "Sep 19, 2026",
    project: "mediawiki/extensions/WikimediaMessages",
    subject: "Drop the unused WikimediaMessages ConfigRegistry entry",
  },
  {
    id: 1339818,
    date: "Sep 18, 2026",
    project: "mediawiki/core",
    subject: "Profiler: remove hard-deprecated setProfileID()",
  },
  {
    id: 1339819,
    date: "Sep 15, 2026",
    project: "mediawiki/core",
    subject: "WebRequest: remove hard-deprecated isSafeRequest()/markAsSafeRequest()",
  },
  {
    id: 1339815,
    date: "Sep 15, 2026",
    project: "mediawiki/extensions/Description2",
    subject: "Use MainConfig instead of Description2 ConfigRegistry",
  },
  {
    id: 1339698,
    date: "Sep 15, 2026",
    project: "mediawiki/extensions/ExternalGuidance",
    subject: "Drop the unused ExternalGuidance ConfigRegistry entry",
  },
  {
    id: 1339817,
    date: "Sep 14, 2026",
    project: "mediawiki/core",
    subject: "Profiler: remove hard-deprecated getAllowOutput()",
  },
  {
    id: 1339649,
    date: "Sep 14, 2026",
    project: "mediawiki/extensions/WikiLambda",
    subject: "Use plaintextParams instead of rawParams for plain values",
  },
  {
    id: 1339648,
    date: "Sep 13, 2026",
    project: "mediawiki/extensions/SkinPerPage",
    subject: "Use plaintextParams for skin key in SkinPerPage error",
  },
  {
    id: 1339697,
    date: "Sep 11, 2026",
    project: "mediawiki/extensions/ApiFeatureUsage",
    subject: "Drop the unused ApiFeatureUsage ConfigRegistry entry",
  },
  {
    id: 1339712,
    date: "Sep 11, 2026",
    project: "mediawiki/extensions/AutoModerator",
    subject: "Drop the unused AutoModerator ConfigRegistry entry",
  },
  {
    id: 1339709,
    date: "Sep 11, 2026",
    project: "mediawiki/extensions/TemplateWizard",
    subject: "Drop the unused TemplateWizard ConfigRegistry entry",
  },
  {
    id: 1339711,
    date: "Sep 11, 2026",
    project: "mediawiki/extensions/QuickSearchLookup",
    subject: "Drop the unused QuickSearchLookup ConfigRegistry entry",
  },
  {
    id: 1339710,
    date: "Sep 11, 2026",
    project: "mediawiki/extensions/LinkSuggest",
    subject: "Drop the unused LinkSuggest ConfigRegistry entry",
  },
  {
    id: 1339708,
    date: "Sep 11, 2026",
    project: "mediawiki/extensions/GitGadgets",
    subject: "Drop the unused GitGadgets ConfigRegistry entry",
  },
  {
    id: 1339814,
    date: "Sep 11, 2026",
    project: "mediawiki/extensions/CentralAuth",
    subject: "Drop the unused CentralAuth ConfigRegistry entry",
  },
  {
    id: 1339632,
    date: "Sep 11, 2026",
    project: "mediawiki/extensions/Wikibase",
    subject: "Use escaped() for HTML parentheses params in ChangeLineFormatter",
  },
  {
    id: 1338977,
    date: "Sep 11, 2026",
    project: "mediawiki/core",
    subject: "Use plaintextParams for group name in SpecialListGroupRights",
  },
  {
    id: 1339670,
    date: "Sep 11, 2026",
    project: "mediawiki/extensions/PageExchange",
    subject: "Use plaintextParams for returnto link text on Special:Packages",
  },
  {
    id: 1339669,
    date: "Sep 11, 2026",
    project: "mediawiki/extensions/Wikistories",
    subject: "Use escaped() for story link parentheses in recent changes",
  },
  {
    id: 1338964,
    date: "Sep 10, 2026",
    project: "pywikibot/core",
    subject: "tests: Replace assertRaises with assertRaisesRegex",
  },
  {
    id: 1338953,
    date: "Sep 10, 2026",
    project: "pywikibot/core",
    subject: "tests: Replace assertRaises with assertRaisesRegex",
  },
];

export default function OpenSource() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });
  const [showAll, setShowAll] = useState(false);

  const visibleChanges = showAll ? mergedChanges : mergedChanges.slice(0, 6);

  return (
    <section
      id="open-source"
      ref={sectionRef}
      className="py-20 md:py-28 px-[5%] relative overflow-hidden"
    >
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[var(--border-color)] bg-[var(--glass-bg)] text-xs font-semibold uppercase tracking-[0.15em] text-[var(--accent-text)] mb-4">
            <GitMerge className="w-3.5 h-3.5" />
            Open Source
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            <span className="text-gradient">Wikimedia Contributions</span>
          </h2>
          <p className="mt-4 text-[var(--text-secondary)] text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            21 merged patches in Wikimedia&apos;s Gerrit code review workflow (Sep 2026) across MediaWiki core, Pywikibot, and 15 extensions.
          </p>
        </motion.div>

        {/* Summary & Links Banner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="glass rounded-2xl p-6 sm:p-8 border border-[var(--border-color)] flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-4">
              <div className="px-4 py-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-color)]">
                <div className="text-2xl font-extrabold text-gradient leading-none">
                  21
                </div>
                <div className="mt-1 text-xs font-medium text-[var(--text-secondary)]">
                  Merged Gerrit Changes
                </div>
              </div>
              <div className="px-4 py-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-color)]">
                <div className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--text-primary)]">
                  <Calendar className="w-4 h-4 text-[var(--accent-text)]" />
                  Sep 2026
                </div>
                <div className="mt-1 text-xs font-medium text-[var(--text-secondary)]">
                  Merged Window
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href="https://gerrit.wikimedia.org/r/q/owner:yadavaayush8484@gmail.com+status:merged"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Gerrit Changes (21)
            </a>
            <a
              href="https://phabricator.wikimedia.org/p/Ayush8620/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-semibold text-[var(--text-primary)] bg-[var(--bg-surface)] border border-[var(--border-color)] hover:border-[var(--accent-primary)] transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Phabricator Profile
            </a>
          </div>
        </motion.div>

        {/* 3 Contribution Areas */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {contributionAreas.map((area) => (
            <div
              key={area.title}
              className="glass p-6 rounded-2xl border border-[var(--border-color)] flex flex-col h-full"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-[var(--accent-text)]">
                  <FolderGit2 className="w-4 h-4" />
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200 dark:bg-blue-500/15 dark:text-blue-200 dark:border-blue-400/25">
                  {area.count}
                </span>
              </div>
              <h3 className="text-lg font-bold text-[var(--text-primary)] mb-1">
                {area.title}
              </h3>
              <p className="text-xs font-mono text-[var(--accent-text)] mb-3">
                {area.repo}
              </p>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed mt-auto">
                {area.summary}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Merged Changes Log */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="glass rounded-2xl p-6 sm:p-7 border border-[var(--border-color)]"
        >
          <div className="flex items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-2.5">
              <Code2 className="w-4 h-4 text-[var(--accent-text)]" />
              <h3 className="text-base font-bold text-[var(--text-primary)]">
                Merged Gerrit Changes
              </h3>
            </div>
            <span className="text-xs font-medium text-[var(--text-secondary)]">
              Showing {visibleChanges.length} of {mergedChanges.length}
            </span>
          </div>

          <div className="divide-y divide-[var(--border-color)]">
            {visibleChanges.map((change) => (
              <a
                key={change.id}
                href={`https://gerrit.wikimedia.org/r/c/${change.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 group hover:bg-blue-500/5 -mx-2 px-2 rounded-lg transition-colors"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-text)] transition-colors truncate">
                    {change.subject}
                  </p>
                  <p className="text-xs font-mono text-[var(--text-secondary)] truncate">
                    {change.project}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0 text-xs text-[var(--text-secondary)]">
                  <span>{change.date}</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[var(--accent-text)]">
                    #{change.id}
                    <ExternalLink className="w-3 h-3" />
                  </span>
                </div>
              </a>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-[var(--border-color)] flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-[var(--text-primary)] bg-[var(--bg-surface)] border border-[var(--border-color)] hover:border-[var(--accent-primary)] transition-colors cursor-pointer"
            >
              {showAll ? (
                <>
                  Show Fewer <ChevronUp className="w-3.5 h-3.5" />
                </>
              ) : (
                <>
                  Show All {mergedChanges.length} Changes{" "}
                  <ChevronDown className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
