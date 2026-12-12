import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  CheckCircle2,
  Layers,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { AppEntry } from '../types';
import { AppIconGraphic } from './AppCard';
import { GooglePlayBadge } from './GooglePlayBadge';
import { isValidHttpUrl } from '../utils/validation';

interface AppDetailPageProps {
  app: AppEntry;
  onBack: () => void;
}

export const AppDetailPage: React.FC<AppDetailPageProps> = ({ app, onBack }) => {
  const hasValidUrl = isValidHttpUrl(app.playStoreUrl);
  const hasPrivacySection = /OFFLINE|PRIVACY/i.test(app.description);

  const paragraphs = (app.description || app.shortDescription)
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div className="w-full pt-[104px] sm:pt-[116px] pb-16 sm:pb-20 bg-rvscream min-h-[calc(100svh-120px)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        {/* Back Action */}
        <div className="flex items-center">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-md border border-rvsslate/20 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.08em] text-rvsslate hover:border-rvsmaroon hover:text-rvsmaroon transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-rvsmaroon"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Applications</span>
          </button>
        </div>

        {/* App Overview Hero Banner */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28 }}
          className="rounded-2xl bg-rvsslate text-white border border-rvsslate shadow-2xl overflow-hidden"
        >
          <div className="p-6 sm:p-8 lg:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-6">
              <AppIconGraphic
                icon={app.icon}
                name={app.name}
                sizeClass="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl shadow-2xl border-2 border-white/20"
              />

              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded bg-rvsmaroon border border-rvsgold/40 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-rvsgold">
                    {app.category}
                  </span>
                  {app.badge && (
                    <span className="rounded bg-rvsgold px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-rvsslate">
                      {app.badge}
                    </span>
                  )}
                </div>

                <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
                  {app.name}
                </h1>

                <p className="text-sm sm:text-base font-medium text-rvsgold max-w-2xl">
                  {app.tagline}
                </p>
              </div>
            </div>

            {hasValidUrl && (
              <div className="shrink-0 flex items-center">
                <GooglePlayBadge href={app.playStoreUrl} appName={app.name} />
              </div>
            )}
          </div>
        </motion.section>

        {/* Balanced Overview & Application Details Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Overview & Privacy */}
          <section className="lg:col-span-8 h-full rounded-2xl border border-rvsslate/15 bg-white p-6 sm:p-8 shadow-sm flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="border-b border-rvsslate/10 pb-3">
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-rvsmaroon">
                  About This App
                </span>
                <h2 className="mt-1 font-display text-2xl font-bold text-rvsslate">
                  {hasPrivacySection ? 'Overview & Privacy' : 'Overview & Highlights'}
                </h2>
              </div>

              {app.shortDescription && app.description && (
                <p className="text-sm sm:text-base font-medium text-rvsslate leading-relaxed">
                  {app.shortDescription}
                </p>
              )}

              <div className="space-y-4">
                {paragraphs.map((para, idx) => {
                  const lines = para.split('\n').map((l) => l.trim()).filter(Boolean);
                  const hasHeading = lines.length > 1 && lines[0] === lines[0].toUpperCase();
                  if (hasHeading) {
                    const isPrivacyBox = /OFFLINE|PRIVACY/i.test(lines[0]);
                    if (isPrivacyBox) {
                      return (
                        <div
                          key={idx}
                          className="rounded-xl border border-emerald-700/20 bg-emerald-50/70 p-4 sm:p-5 space-y-1.5"
                        >
                          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-900">
                            <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                            <span>{lines[0]}</span>
                          </div>
                          <p className="text-sm text-zinc-700 leading-relaxed">
                            {lines.slice(1).join(' ')}
                          </p>
                        </div>
                      );
                    }
                    return (
                      <div
                        key={idx}
                        className="rounded-xl border border-rvsmaroon/20 bg-rvscream-soft/80 p-4 sm:p-5 space-y-2.5"
                      >
                        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rvsmaroon">
                          <CheckCircle2 className="w-4 h-4 text-rvsmaroon shrink-0" />
                          <span>{lines[0]}</span>
                        </div>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
                          {lines.slice(1).map((item, itemIdx) => (
                            <li
                              key={itemIdx}
                              className="flex items-start gap-2 text-sm text-zinc-700 leading-relaxed"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-rvsmaroon shrink-0 mt-1" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  }
                  return (
                    <p key={idx} className="text-sm sm:text-base text-zinc-700 leading-relaxed">
                      {para}
                    </p>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Application Details Sidebar */}
          <aside className="lg:col-span-4 h-full rounded-2xl border border-rvsslate/15 bg-white p-6 sm:p-8 shadow-sm flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="border-b border-rvsslate/10 pb-3">
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-rvsmaroon">
                  Application Details
                </span>
                <h2 className="mt-1 font-display text-xl font-bold text-rvsslate">
                  App Information
                </h2>
              </div>

              <dl className="space-y-4 text-sm">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-rvsslate/10">
                  <dt className="inline-flex items-center gap-2 text-zinc-500">
                    <Layers className="w-4 h-4 text-rvsmaroon" />
                    <span>Category</span>
                  </dt>
                  <dd className="font-semibold text-rvsslate">{app.category}</dd>
                </div>

                {app.platform?.length > 0 && (
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-rvsslate/10">
                    <dt className="inline-flex items-center gap-2 text-zinc-500">
                      <Smartphone className="w-4 h-4 text-rvsmaroon" />
                      <span>Platform</span>
                    </dt>
                    <dd className="font-semibold text-rvsslate">{app.platform.join(', ')}</dd>
                  </div>
                )}

                {app.version && (
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-rvsslate/10">
                    <dt className="text-zinc-500">Version</dt>
                    <dd className="font-semibold text-rvsslate">
                      v{app.version.replace(/^v/i, '')}
                    </dd>
                  </div>
                )}

                {app.releaseDate && (
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-rvsslate/10">
                    <dt className="text-zinc-500">Released</dt>
                    <dd className="font-semibold text-rvsslate">{app.releaseDate}</dd>
                  </div>
                )}

                {app.developer && (
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-rvsslate/10">
                    <dt className="text-zinc-500">Developer</dt>
                    <dd className="font-semibold text-rvsslate">{app.developer}</dd>
                  </div>
                )}
              </dl>
            </div>

            {hasValidUrl && (
              <div className="pt-2">
                <GooglePlayBadge
                  href={app.playStoreUrl}
                  appName={app.name}
                  className="w-full justify-center"
                />
              </div>
            )}
          </aside>
        </div>

        {/* Full-Width Key Features Grid */}
        {app.features && app.features.length > 0 && (
          <section className="rounded-2xl border border-rvsslate/15 bg-white p-6 sm:p-8 shadow-sm space-y-6">
            <div className="border-b border-rvsslate/10 pb-3">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-rvsmaroon">
                Capabilities
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold text-rvsslate">
                Key Features
              </h2>
            </div>

            <div
              className={`grid gap-4 sm:gap-5 ${
                app.features.length % 3 !== 0 && app.features.length % 2 === 0
                  ? 'grid-cols-1 sm:grid-cols-2'
                  : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
              }`}
            >
              {app.features.map((feat) => {
                const colonIndex = feat.indexOf(':');
                const title = colonIndex > 0 ? feat.slice(0, colonIndex).trim() : '';
                const detail = colonIndex > 0 ? feat.slice(colonIndex + 1).trim() : feat;
                return (
                  <div
                    key={feat}
                    className="rounded-xl border border-rvsslate/15 bg-rvscream-soft p-5 flex items-start gap-3 h-full"
                  >
                    <CheckCircle2 className="w-4 h-4 text-rvsmaroon shrink-0 mt-1" />
                    <div className="space-y-1">
                      {title && (
                        <h3 className="font-display text-sm sm:text-base font-bold text-rvsslate">
                          {title}
                        </h3>
                      )}
                      <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
                        {detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
