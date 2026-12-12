import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Building2,
  GraduationCap,
  Mail,
  Sparkles,
} from 'lucide-react';
import { FacultyMember } from '../types';

interface FacultyCardProps {
  member: FacultyMember;
  onSelect: (member: FacultyMember) => void;
}

export const FacultyCard: React.FC<FacultyCardProps> = ({ member, onSelect }) => {
  const hasDepartment = Boolean(member.department?.trim());
  const hasQualifications = Boolean(member.qualifications?.trim());
  const hasEmail = Boolean(member.email?.trim());
  const specializations = (member.specializations ?? []).filter(
    (s) => s.trim().length > 0
  );
  const highlightedSet = new Set(
    (member.highlightedSpecializations ?? []).map((s) => s.trim().toLowerCase())
  );

  return (
    <motion.article
      initial={{ opacity: 0.92, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      className="group h-full flex flex-col justify-between rounded-2xl border border-rvsslate/15 border-t-[3px] border-t-rvsmaroon bg-white text-rvsslate shadow-sm hover:border-rvsmaroon/50 hover:shadow-[0_20px_44px_-18px_rgba(124,2,1,0.22)] transition-all duration-300 overflow-hidden"
    >
      {/* Top Editorial Body */}
      <div className="p-6 sm:p-7 flex-1 flex flex-col">
        {/* Department & Designation Header */}
        <div className="space-y-2.5">
          {hasDepartment && (
            <span className="inline-flex items-center gap-1.5 rounded-md border border-rvsmaroon/20 bg-rvsmaroon/5 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-rvsmaroon">
              <Building2 className="w-3 h-3 shrink-0" />
              <span>{member.department}</span>
            </span>
          )}

          <div>
            <h3 className="font-display text-xl sm:text-[1.35rem] font-bold text-rvsslate leading-snug tracking-tight">
              <button
                type="button"
                onClick={() => onSelect(member)}
                className="text-left hover:text-rvsmaroon transition-colors focus:outline-none focus-visible:underline"
              >
                {member.name}
              </button>
            </h3>
            <p className="mt-1 text-xs font-bold uppercase tracking-[0.1em] text-rvsmaroon">
              {member.designation}
            </p>
          </div>
        </div>

        {/* Hairline Divider */}
        <div className="my-4 border-t border-rvsslate/10" />

        {/* Structured Details */}
        <div className="space-y-3 text-sm flex-1">
          {hasQualifications && (
            <div className="flex items-start gap-2.5 text-zinc-700">
              <GraduationCap className="w-4 h-4 text-rvsmaroon shrink-0 mt-0.5" />
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-zinc-500">
                  Qualifications
                </span>
                <span className="font-medium text-rvsslate leading-snug">
                  {member.qualifications}
                </span>
              </div>
            </div>
          )}

          {specializations.length > 0 && (
            <div className="flex items-start gap-2.5 text-zinc-700">
              <Sparkles className="w-4 h-4 text-rvsmaroon shrink-0 mt-0.5" />
              <div className="min-w-0">
                <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-zinc-500 mb-1.5">
                  Specialization
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {specializations.map((spec) => {
                    const isHighlighted = highlightedSet.has(spec.trim().toLowerCase());
                    return (
                      <span
                        key={spec}
                        className={`rounded px-2 py-0.5 text-[11px] ${
                          isHighlighted
                            ? 'border border-rvsmaroon/40 bg-rvsmaroon/10 font-bold text-rvsmaroon ring-1 ring-rvsgold/50'
                            : 'border border-rvsslate/15 bg-rvscream-soft font-medium text-rvsslate'
                        }`}
                      >
                        {spec}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {hasEmail && (
            <div className="flex items-start gap-2.5 text-zinc-600 min-w-0">
              <Mail className="w-4 h-4 text-rvsmaroon shrink-0 mt-0.5" />
              <div className="min-w-0">
                <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-zinc-500">
                  Email
                </span>
                <a
                  href={`mailto:${member.email}`}
                  className="block truncate font-medium text-rvsslate hover:text-rvsmaroon hover:underline underline-offset-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-rvsmaroon rounded"
                >
                  {member.email}
                </a>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer Action */}
      <div className="px-6 sm:px-7 py-4 border-t border-rvsslate/10 bg-rvscream-soft/50">
        <button
          type="button"
          onClick={() => onSelect(member)}
          className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-rvsslate/20 bg-white px-4 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-rvsslate hover:bg-rvsmaroon hover:text-white hover:border-rvsmaroon transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-rvsmaroon"
        >
          <span>View Profile</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </motion.article>
  );
};
