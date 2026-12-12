import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Building2,
  Clock,
  GraduationCap,
  Mail,
  Phone,
  Sparkles,
  UserCheck,
  X,
} from 'lucide-react';
import { FacultyMember, SiteConfig } from '../types';

interface FacultyProfileModalProps {
  member: FacultyMember | null;
  config: SiteConfig;
  onClose: () => void;
}

export const FacultyProfileModal: React.FC<FacultyProfileModalProps> = ({
  member,
  config,
  onClose,
}) => {
  useEffect(() => {
    if (!member) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [member, onClose]);

  const specializations = (member?.specializations ?? []).filter(
    (s) => s.trim().length > 0
  );
  const highlightedSet = new Set(
    (member?.highlightedSpecializations ?? []).map((s) => s.trim().toLowerCase())
  );
  const hasQualifications = Boolean(member?.qualifications?.trim());
  const hasDepartment = Boolean(member?.department?.trim());
  const hasExperience = Boolean(member?.experience?.trim());
  const hasBio = Boolean(member?.bio?.trim());
  const hasEmail = Boolean(member?.email?.trim());
  const hasPhone = Boolean(member?.phone?.trim());
  const hasContact = hasEmail || hasPhone;

  return (
    <AnimatePresence>
      {member && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-rvsslate/80 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="faculty-profile-name"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[90vh] flex flex-col rounded-2xl border border-rvsslate/20 bg-white text-rvsslate shadow-2xl overflow-hidden"
          >
            {/* Typographic Header Stage */}
            <div className="relative bg-gradient-to-br from-rvsslate via-[#161E29] to-rvsmaroon-dark px-6 py-6 sm:px-8 sm:py-7 border-b-2 border-rvsgold/60">
              <button
                type="button"
                onClick={onClose}
                aria-label="Close faculty profile"
                className="absolute top-4 right-4 rounded-md bg-white/10 p-2 text-white hover:bg-white/20 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-rvsgold"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="space-y-2.5 pr-10">
                {hasDepartment && (
                  <span className="inline-flex items-center gap-1.5 rounded bg-rvsmaroon border border-rvsgold/40 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-rvsgold">
                    <Building2 className="w-3 h-3 shrink-0" />
                    <span>{member.department}</span>
                  </span>
                )}

                <h2
                  id="faculty-profile-name"
                  className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white leading-tight"
                >
                  {member.name}
                </h2>

                <p className="text-sm sm:text-base font-semibold text-rvsgold">
                  {member.designation}
                </p>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
              {/* Academic Credentials Grid */}
              {(hasQualifications || hasDepartment || hasExperience) && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {hasQualifications && (
                    <div className="rounded-xl border border-rvsslate/15 bg-rvscream-soft/80 p-4 space-y-1">
                      <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-rvsmaroon">
                        <GraduationCap className="w-3.5 h-3.5 shrink-0" />
                        <span>Qualifications</span>
                      </div>
                      <p className="text-sm font-semibold text-rvsslate">
                        {member.qualifications}
                      </p>
                    </div>
                  )}

                  {hasDepartment && (
                    <div className="rounded-xl border border-rvsslate/15 bg-rvscream-soft/80 p-4 space-y-1">
                      <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-rvsmaroon">
                        <Building2 className="w-3.5 h-3.5 shrink-0" />
                        <span>Department</span>
                      </div>
                      <p className="text-sm font-semibold text-rvsslate">
                        {member.department}
                      </p>
                    </div>
                  )}

                  {hasExperience && (
                    <div className="rounded-xl border border-rvsslate/15 bg-rvscream-soft/80 p-4 space-y-1 sm:col-span-2">
                      <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-rvsmaroon">
                        <Clock className="w-3.5 h-3.5 shrink-0" />
                        <span>Teaching Experience</span>
                      </div>
                      <p className="text-sm font-semibold text-rvsslate">
                        {member.experience}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Areas of Specialization */}
              {specializations.length > 0 && (
                <section className="space-y-2.5">
                  <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-rvsmaroon">
                    <Sparkles className="w-3.5 h-3.5 shrink-0" />
                    <span>Areas of Specialization</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {specializations.map((spec) => {
                      const isHighlighted = highlightedSet.has(spec.trim().toLowerCase());
                      return (
                        <span
                          key={spec}
                          className={`rounded-md px-3 py-1.5 text-xs ${
                            isHighlighted
                              ? 'border border-rvsmaroon/40 bg-rvsmaroon/15 font-bold text-rvsmaroon ring-1 ring-rvsgold/60'
                              : 'border border-rvsmaroon/20 bg-rvsmaroon/5 font-semibold text-rvsmaroon'
                          }`}
                        >
                          {spec}
                        </span>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* Professional Biography */}
              {hasBio && (
                <section className="space-y-2">
                  <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-rvsmaroon">
                    <UserCheck className="w-3.5 h-3.5 shrink-0" />
                    <span>Professional Biography</span>
                  </div>
                  <p className="text-sm leading-relaxed text-zinc-700 whitespace-pre-line">
                    {member.bio}
                  </p>
                </section>
              )}

              {/* Contact Information */}
              {hasContact && (
                <section className="space-y-2.5 pt-2 border-t border-rvsslate/10">
                  <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-rvsmaroon">
                    Contact Information
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {hasEmail && (
                      <a
                        href={`mailto:${member.email}`}
                        className="flex items-center gap-3 rounded-xl border border-rvsslate/15 bg-white p-3.5 text-sm text-rvsslate hover:border-rvsmaroon hover:text-rvsmaroon transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-rvsmaroon min-w-0"
                      >
                        <span className="h-9 w-9 rounded-lg bg-rvsmaroon/10 text-rvsmaroon flex items-center justify-center shrink-0">
                          <Mail className="w-4 h-4" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                            Email
                          </span>
                          <span className="block truncate font-semibold">
                            {member.email}
                          </span>
                        </span>
                      </a>
                    )}

                    {hasPhone && (
                      <a
                        href={`tel:${member.phone!.replace(/\s+/g, '')}`}
                        className="flex items-center gap-3 rounded-xl border border-rvsslate/15 bg-white p-3.5 text-sm text-rvsslate hover:border-rvsmaroon hover:text-rvsmaroon transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-rvsmaroon min-w-0"
                      >
                        <span className="h-9 w-9 rounded-lg bg-rvsmaroon/10 text-rvsmaroon flex items-center justify-center shrink-0">
                          <Phone className="w-4 h-4" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                            Phone
                          </span>
                          <span className="block truncate font-semibold">
                            {member.phone}
                          </span>
                        </span>
                      </a>
                    )}
                  </div>
                </section>
              )}
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-rvsslate/15 bg-rvscream-soft flex items-center justify-between gap-4">
              <span className="text-xs text-zinc-500 truncate">
                {config.institutionName} · {config.schoolName}
              </span>
              <button
                type="button"
                onClick={onClose}
                className="rounded-md bg-rvsmaroon px-5 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-rvsmaroon-dark transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-rvsmaroon"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
