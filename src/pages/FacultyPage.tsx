import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronRight,
  FilterX,
  GraduationCap,
  Search,
  Users,
  X,
} from 'lucide-react';
import { FacultyMember, SiteConfig } from '../types';
import { useFacultyData } from '../hooks/useFacultyData';
import { FacultyCard } from '../components/FacultyCard';
import { FacultyProfileModal } from '../components/FacultyProfileModal';
import { ErrorBoundaryState } from '../components/ErrorBoundaryState';

interface FacultyPageProps {
  config: SiteConfig;
  onNavigateHome: (hash?: string) => void;
}

export const FacultyPage: React.FC<FacultyPageProps> = ({
  config,
  onNavigateHome,
}) => {
  const { loading, error, data, reload } = useFacultyData();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDesignation, setSelectedDesignation] = useState('All');
  const [selectedDepartment, setSelectedDepartment] = useState('All');
  const [selectedMember, setSelectedMember] = useState<FacultyMember | null>(null);

  const publishedFaculty = useMemo(() => {
    const list = data?.faculty ?? [];
    return [...list]
      .filter((m) => (m.status ?? 'published') === 'published')
      .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));
  }, [data]);

  const designations = useMemo(() => {
    const unique = new Set<string>();
    publishedFaculty.forEach((m) => {
      if (m.designation?.trim()) unique.add(m.designation.trim());
    });
    return Array.from(unique);
  }, [publishedFaculty]);

  const departments = useMemo(() => {
    const unique = new Set<string>();
    publishedFaculty.forEach((m) => {
      if (m.department?.trim()) unique.add(m.department.trim());
    });
    return Array.from(unique);
  }, [publishedFaculty]);

  const filteredFaculty = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return publishedFaculty.filter((m) => {
      const designationMatch =
        selectedDesignation === 'All' ||
        m.designation.trim() === selectedDesignation;
      if (!designationMatch) return false;

      const departmentMatch =
        selectedDepartment === 'All' ||
        (m.department?.trim() ?? '') === selectedDepartment;
      if (!departmentMatch) return false;

      if (!q) return true;
      return m.name.toLowerCase().includes(q);
    });
  }, [publishedFaculty, searchQuery, selectedDesignation, selectedDepartment]);

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    selectedDesignation !== 'All' ||
    selectedDepartment !== 'All';

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedDesignation('All');
    setSelectedDepartment('All');
  };

  if (loading) {
    return (
      <div className="min-h-[80svh] bg-rvscream flex items-center justify-center pt-24">
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 rounded-full border-2 border-rvsmaroon/20 border-t-rvsmaroon animate-spin" />
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-rvsslate">
            Loading Faculty Directory
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="pt-24">
        <ErrorBoundaryState message={error} onRetry={() => void reload()} />
      </div>
    );
  }

  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full hero-contour-bg text-white border-b-4 border-rvsgold overflow-hidden">
        <div className="pt-[88px] sm:pt-[98px] pb-14 sm:pb-16 lg:pb-20">
          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex items-center gap-2 text-xs font-medium text-zinc-300">
                <li>
                  <a
                    href="/"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateHome('#home');
                    }}
                    className="hover:text-rvsgold transition-colors focus:outline-none focus-visible:underline"
                  >
                    Home
                  </a>
                </li>
                <li aria-hidden="true" className="text-zinc-500">
                  <ChevronRight className="w-3.5 h-3.5" />
                </li>
                <li aria-current="page" className="text-rvsgold font-semibold">
                  Faculty
                </li>
              </ol>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
              <div className="lg:col-span-8 space-y-4 sm:space-y-5">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                  className="border-l-4 border-rvsgold pl-3.5 py-0.5"
                >
                  <span className="block text-[11px] sm:text-xs font-bold tracking-[0.18em] text-rvsgold uppercase">
                    {config.schoolName} · {config.departmentName}
                  </span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.05 }}
                  className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.03em] leading-[1.02] text-white"
                >
                  Meet Our Faculty
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                  className="font-display text-lg sm:text-2xl font-semibold text-rvsgold"
                >
                  The Minds Behind MCA TechSpace
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.15 }}
                  className="max-w-2xl text-sm sm:text-base leading-relaxed text-zinc-200"
                >
                  Dedicated educators, academic leaders, and technical mentors guiding
                  Master of Computer Applications students in research, full-stack
                  architecture, mobile engineering, and academic excellence at{' '}
                  {config.institutionName}.
                </motion.p>
              </div>

              {/* Editorial Summary Card */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.18 }}
                className="lg:col-span-4"
              >
                <div className="rounded-2xl border border-white/15 bg-rvsslate-dark/80 backdrop-blur-md p-5 sm:p-6 shadow-2xl space-y-4">
                  <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.14em] text-rvsgold">
                    <GraduationCap className="w-4 h-4" />
                    <span>Academic Leadership</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 pt-1 border-t border-white/10">
                    <div>
                      <p className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums">
                        {publishedFaculty.length}
                      </p>
                      <p className="text-xs text-zinc-300 mt-0.5">
                        Faculty Members
                      </p>
                    </div>
                    <div>
                      <p className="font-display text-2xl sm:text-3xl font-bold text-rvsgold tabular-nums">
                        {departments.length || 1}
                      </p>
                      <p className="text-xs text-zinc-300 mt-0.5">
                        {departments.length === 1 ? 'Academic Unit' : 'Academic Units'}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Search, Filter & Directory Grid */}
      <section className="relative w-full py-12 sm:py-16 cream-canvas-bg overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Controls Panel */}
          <div className="rounded-2xl border border-rvsslate/15 bg-white p-4 sm:p-6 shadow-sm mb-8 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end">
              {/* Search by Faculty Name */}
              <div className="sm:col-span-2 lg:col-span-4">
                <label
                  htmlFor="faculty-search-input"
                  className="block text-[11px] font-bold uppercase tracking-[0.12em] text-rvsslate mb-1.5"
                >
                  Search Faculty
                </label>
                <div className="relative">
                  <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="faculty-search-input"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by faculty name..."
                    className="w-full rounded-md border border-rvsslate/20 bg-rvscream-soft/40 pl-10 pr-9 py-2.5 text-sm text-rvsslate placeholder:text-zinc-500 focus:border-rvsmaroon focus:bg-white focus:outline-none transition-colors"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search query"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-zinc-500 hover:text-rvsmaroon focus:outline-none focus-visible:ring-2 focus-visible:ring-rvsmaroon"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Filter by Designation */}
              <div className="lg:col-span-3">
                <label
                  htmlFor="faculty-designation-filter"
                  className="block text-[11px] font-bold uppercase tracking-[0.12em] text-rvsslate mb-1.5"
                >
                  Designation
                </label>
                <select
                  id="faculty-designation-filter"
                  value={selectedDesignation}
                  onChange={(e) => setSelectedDesignation(e.target.value)}
                  className="w-full rounded-md border border-rvsslate/20 bg-rvscream-soft/40 px-3.5 py-2.5 text-sm text-rvsslate focus:border-rvsmaroon focus:bg-white focus:outline-none transition-colors"
                >
                  <option value="All">All Designations</option>
                  {designations.map((des) => (
                    <option key={des} value={des}>
                      {des}
                    </option>
                  ))}
                </select>
              </div>

              {/* Filter by Department */}
              <div className="lg:col-span-3">
                <label
                  htmlFor="faculty-department-filter"
                  className="block text-[11px] font-bold uppercase tracking-[0.12em] text-rvsslate mb-1.5"
                >
                  Department
                </label>
                <select
                  id="faculty-department-filter"
                  value={selectedDepartment}
                  onChange={(e) => setSelectedDepartment(e.target.value)}
                  className="w-full rounded-md border border-rvsslate/20 bg-rvscream-soft/40 px-3.5 py-2.5 text-sm text-rvsslate focus:border-rvsmaroon focus:bg-white focus:outline-none transition-colors"
                >
                  <option value="All">All Departments</option>
                  {departments.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
              </div>

              {/* Clear Filters Action */}
              <div className="sm:col-span-2 lg:col-span-2">
                <button
                  type="button"
                  onClick={clearFilters}
                  disabled={!hasActiveFilters}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-rvsslate/20 bg-white px-4 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-rvsslate hover:border-rvsmaroon hover:text-rvsmaroon disabled:opacity-45 disabled:pointer-events-none transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-rvsmaroon"
                >
                  <FilterX className="w-3.5 h-3.5" />
                  <span>Clear</span>
                </button>
              </div>
            </div>

            {/* Results Count Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-rvsslate/10 text-xs text-zinc-600">
              <p aria-live="polite" className="font-medium">
                Showing{' '}
                <span className="font-bold text-rvsslate">{filteredFaculty.length}</span>{' '}
                of{' '}
                <span className="font-bold text-rvsslate">{publishedFaculty.length}</span>{' '}
                faculty {publishedFaculty.length === 1 ? 'member' : 'members'}
              </p>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="font-semibold text-rvsmaroon hover:underline underline-offset-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-rvsmaroon rounded"
                >
                  Reset all filters
                </button>
              )}
            </div>
          </div>

          {/* Directory Grid or Empty State */}
          {publishedFaculty.length === 0 ? (
            <div className="rounded-2xl border border-rvsslate/15 bg-white p-10 sm:p-12 text-center shadow-sm">
              <Users className="w-8 h-8 text-rvsmaroon mx-auto mb-3" />
              <h2 className="font-display text-xl font-bold text-rvsslate">
                Faculty Directory Coming Soon
              </h2>
              <p className="mt-2 text-sm text-zinc-600 max-w-md mx-auto">
                Faculty profiles are currently being updated. Please check back soon.
              </p>
            </div>
          ) : filteredFaculty.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl border border-rvsslate/15 bg-white p-10 sm:p-12 text-center shadow-sm"
            >
              <FilterX className="w-8 h-8 text-rvsmaroon mx-auto mb-3" />
              <h2 className="font-display text-xl font-bold text-rvsslate">
                No faculty members match your criteria
              </h2>
              <p className="mt-2 text-sm text-zinc-600 max-w-md mx-auto">
                Try adjusting your search term or clearing the designation and department
                filters to view all faculty profiles.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-5 inline-flex items-center gap-2 rounded-md bg-rvsmaroon px-5 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-white hover:bg-rvsmaroon-dark transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-rvsmaroon"
              >
                <FilterX className="w-3.5 h-3.5" />
                <span>Clear Filters</span>
              </button>
            </motion.div>
          ) : (
            <div className="flex flex-wrap justify-center gap-6">
              {filteredFaculty.map((member) => (
                <div
                  key={member.id}
                  className="w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333333%-1rem)]"
                >
                  <FacultyCard member={member} onSelect={setSelectedMember} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Bottom Maroon CTA Band */}
      <section className="w-full maroon-wave-bg text-white py-14 sm:py-16 border-t-4 border-rvsgold overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.16em] text-rvsgold">
              Student Innovation Showcase
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight">
              Explore Apps Built Under Their Mentorship
            </h2>
            <p className="text-sm sm:text-base text-white/85">
              Discover Android applications designed, engineered, and launched by MCA
              students on Google Play Store.
            </p>
          </div>
          <a
            href="/#apps"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome('#apps');
            }}
            className="shrink-0 inline-flex items-center gap-2 rounded-md bg-rvsgold px-6 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-[0.08em] text-rvsslate hover:bg-rvsgold-dim transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span>Explore Applications</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* Profile Modal */}
      <FacultyProfileModal
        member={selectedMember}
        config={config}
        onClose={() => setSelectedMember(null)}
      />
    </>
  );
};
