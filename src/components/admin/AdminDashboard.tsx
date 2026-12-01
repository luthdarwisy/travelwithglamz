import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  LogOut,
  LogIn,
  Plus,
  RefreshCw,
  Search,
  Eye,
  Edit3,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Database,
  ArrowLeft,
  ExternalLink,
  MessageCircle,
  Calendar,
  DollarSign,
  Clock,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { TravelPackage, PackageCategory, PackageStatus } from '../../types/package';
import {
  getAllPackages,
  createPackage,
  updatePackage,
  deletePackage,
  seedDefaultPackages,
  buildPackageWhatsAppUrl,
} from '../../services/packageService';
import { PackageEditModal } from './PackageEditModal';
import { PackagePreviewModal } from './PackagePreviewModal';
import { AUTHORIZED_ADMIN_EMAIL } from '../../lib/firebase';
import logoImg from '../../assets/images/travelwithglamz_official_logo.png';

interface AdminDashboardProps {
  onNavigateHome: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onNavigateHome }) => {
  const { user, isAdmin, isAuthorizedEmail, loading: authLoading, signInWithGoogle, signOutUser, error: authError } = useAuth();

  const [packages, setPackages] = useState<TravelPackage[]>([]);
  const [isLoadingPackages, setIsLoadingPackages] = useState(false);
  const [statusFilter, setStatusFilter] = useState<'all' | PackageStatus>('all');
  const [categoryFilter, setCategoryFilter] = useState<'all' | PackageCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Modals
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingPackage, setEditingPackage] = useState<TravelPackage | null>(null);

  const [isPreviewModalOpen, setIsPreviewModalOpen] = useState(false);
  const [previewPackage, setPreviewPackage] = useState<TravelPackage | null>(null);

  // Status feedback toast
  const [toastMessage, setToastMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [isSeeding, setIsSeeding] = useState(false);

  const showToast = (text: string, type: 'success' | 'error' = 'success') => {
    setToastMessage({ text, type });
    setTimeout(() => setToastMessage(null), 4500);
  };

  const fetchPackages = async () => {
    try {
      setIsLoadingPackages(true);
      const data = await getAllPackages();
      setPackages(data);
    } catch (err: any) {
      console.error('Failed to load packages:', err);
      showToast(err?.message || 'Failed to fetch packages from Firestore', 'error');
    } finally {
      setIsLoadingPackages(false);
    }
  };

  useEffect(() => {
    if (user && (isAdmin || isAuthorizedEmail)) {
      fetchPackages();
    }
  }, [user, isAdmin, isAuthorizedEmail]);

  // Seeding default packages
  const handleSeedDefaults = async () => {
    try {
      setIsSeeding(true);
      const result = await seedDefaultPackages();
      showToast(
        `Database Seeded: ${result.added} packages imported, ${result.skipped} existing preserved.`,
        'success'
      );
      await fetchPackages();
    } catch (err: any) {
      showToast(err?.message || 'Error seeding default packages', 'error');
    } finally {
      setIsSeeding(false);
    }
  };

  // Quick Status Toggle
  const handleStatusChange = async (pkg: TravelPackage, newStatus: PackageStatus) => {
    try {
      await updatePackage(pkg.id, { status: newStatus });
      showToast(`Package "${pkg.title}" status changed to ${newStatus}.`, 'success');
      setPackages((prev) =>
        prev.map((p) => (p.id === pkg.id ? { ...p, status: newStatus } : p))
      );
    } catch (err: any) {
      showToast(err?.message || 'Failed to update status', 'error');
    }
  };

  // Save Package from modal
  const handleSavePackage = async (payload: Omit<TravelPackage, 'id'>, existingId?: string) => {
    if (existingId) {
      await updatePackage(existingId, payload);
      showToast(`Package "${payload.title}" updated successfully!`, 'success');
    } else {
      await createPackage(payload);
      showToast(`New package "${payload.title}" created successfully!`, 'success');
    }
    await fetchPackages();
  };

  // Delete Package
  const handleDeletePackage = async (pkg: TravelPackage) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${pkg.title}"? This cannot be undone.`
    );
    if (!confirmDelete) return;

    try {
      await deletePackage(pkg.id);
      showToast(`Package "${pkg.title}" has been deleted.`, 'success');
      setPackages((prev) => prev.filter((p) => p.id !== pkg.id));
    } catch (err: any) {
      showToast(err?.message || 'Failed to delete package', 'error');
    }
  };

  // Filter packages
  const filteredPackages = packages.filter((pkg) => {
    if (statusFilter !== 'all' && pkg.status !== statusFilter) return false;
    if (categoryFilter !== 'all' && pkg.category !== categoryFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = pkg.title.toLowerCase().includes(q);
      const matchSlug = pkg.slug.toLowerCase().includes(q);
      const matchCategory = pkg.category.toLowerCase().includes(q);
      if (!matchTitle && !matchSlug && !matchCategory) return false;
    }
    return true;
  });

  const countPublished = packages.filter((p) => p.status === 'published').length;
  const countDraft = packages.filter((p) => p.status === 'draft').length;
  const countArchived = packages.filter((p) => p.status === 'archived').length;

  // 1. Loading State
  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#040811] flex items-center justify-center text-slate-300">
        <div className="flex flex-col items-center gap-3">
          <RefreshCw className="w-8 h-8 text-[#E6C18C] animate-spin" />
          <span className="text-xs font-mono tracking-widest text-[#E6C18C] uppercase">
            Verifying Administrator Credentials...
          </span>
        </div>
      </div>
    );
  }

  // 2. Unauthenticated State
  if (!user) {
    return (
      <div className="min-h-screen bg-[#040811] flex flex-col items-center justify-center p-6 text-slate-100 relative overflow-hidden">
        {/* Ambient background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-[#E6C18C]/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="w-full max-w-md bg-[#08101D]/90 border border-[#E6C18C]/30 rounded-2xl p-8 backdrop-blur-xl text-center relative z-10 shadow-2xl">
          <div className="w-16 h-16 rounded-full bg-[#E6C18C]/10 border border-[#E6C18C]/30 flex items-center justify-center mx-auto mb-6 text-[#E6C18C]">
            <ShieldCheck className="w-8 h-8" />
          </div>

          <span className="text-xs font-mono tracking-[0.25em] text-[#E6C18C] uppercase block mb-2">
            Private Staff Portal
          </span>

          <h1 className="font-editorial text-2xl sm:text-3xl text-[#F5F1E8] font-light mb-3">
            TravelWithGlamz
          </h1>

          <p className="text-xs text-slate-300/80 leading-relaxed mb-8">
            Authorised package management system. Please sign in with the official administrator Google account.
          </p>

          {authError && (
            <div className="mb-6 p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
              {authError}
            </div>
          )}

          <button
            onClick={signInWithGoogle}
            className="w-full inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-full bg-[#E6C18C] text-[#0A1220] hover:bg-[#F2D7B3] font-medium text-xs font-mono tracking-wider uppercase transition-all duration-300 shadow-[0_4px_20px_rgba(230,193,140,0.25)] cursor-pointer"
          >
            <LogIn className="w-4 h-4" />
            <span>Sign In with Google</span>
          </button>

          <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span>Authorised: {AUTHORIZED_ADMIN_EMAIL || 'VITE_AUTHORIZED_ADMIN_EMAIL (Not Set)'}</span>
            <button
              onClick={onNavigateHome}
              className="hover:text-[#E6C18C] flex items-center gap-1 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3 h-3" /> Return to Site
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 3. Unauthorized User State
  if (!isAdmin && !isAuthorizedEmail) {
    return (
      <div className="min-h-screen bg-[#040811] flex flex-col items-center justify-center p-6 text-slate-100 relative">
        <div className="w-full max-w-md bg-[#08101D]/90 border border-rose-500/30 rounded-2xl p-8 backdrop-blur-xl text-center relative z-10 shadow-2xl">
          <div className="w-14 h-14 rounded-full bg-rose-500/10 border border-rose-500/30 flex items-center justify-center mx-auto mb-5 text-rose-400">
            <AlertCircle className="w-7 h-7" />
          </div>

          <span className="text-xs font-mono tracking-[0.2em] text-rose-400 uppercase block mb-1">
            Access Restricted
          </span>

          <h2 className="font-editorial text-2xl text-white font-light mb-2">
            Administrator Account Required
          </h2>

          <p className="text-xs text-slate-300/80 leading-relaxed mb-6">
            You are signed in as <span className="text-white font-mono">{user.email}</span>, which is not registered on the TravelWithGlamz administrator allowlist.
          </p>

          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-left text-xs text-slate-400 mb-6 font-mono space-y-1">
            <div>• Required Email: <span className="text-[#E6C18C]">{AUTHORIZED_ADMIN_EMAIL || 'VITE_AUTHORIZED_ADMIN_EMAIL environment variable required'}</span></div>
            <div>• Signed-in UID: <span className="text-slate-300">{user.uid.slice(0, 12)}...</span></div>
          </div>

          <div className="flex flex-col gap-3">
            <button
              onClick={signOutUser}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-200 text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out & Switch Account</span>
            </button>

            <button
              onClick={onNavigateHome}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full border border-white/15 text-slate-300 hover:text-white text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Public Website</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 4. Authenticated & Authorized Admin Dashboard
  return (
    <div className="min-h-screen bg-[#040811] text-slate-100 flex flex-col font-sans selection:bg-[#E6C18C]/30 selection:text-[#E6C18C]">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#060C16]/95 border-b border-white/10 backdrop-blur-md px-6 py-3.5">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              onClick={onNavigateHome}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-mono"
              title="Return to Public Website"
            >
              <ArrowLeft className="w-4 h-4 text-[#E6C18C]" />
              <span className="hidden sm:inline">Live Website</span>
            </button>

            <div className="h-5 w-px bg-white/10" />

            <div className="flex items-center gap-3">
              <span className="font-editorial text-lg text-white font-medium">TravelWithGlamz</span>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono tracking-wider uppercase bg-[#E6C18C]/20 text-[#E6C18C] border border-[#E6C18C]/30">
                Admin Console
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2.5 text-xs font-mono text-slate-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>{user.email}</span>
            </div>

            <button
              onClick={signOutUser}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-white/20 hover:border-rose-400/50 text-xs font-mono text-slate-300 hover:text-rose-300 hover:bg-rose-500/10 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Admin Area */}
      <main className="flex-1 max-w-[1440px] w-full mx-auto px-6 py-8 space-y-8">
        {/* Toast Alert */}
        {toastMessage && (
          <div
            className={`p-4 rounded-xl text-xs font-mono flex items-center justify-between gap-3 shadow-xl ${
              toastMessage.type === 'success'
                ? 'bg-emerald-950/90 border border-emerald-500/40 text-emerald-200'
                : 'bg-rose-950/90 border border-rose-500/40 text-rose-200'
            }`}
          >
            <div className="flex items-center gap-2">
              {toastMessage.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              ) : (
                <AlertCircle className="w-4 h-4 text-rose-400" />
              )}
              <span>{toastMessage.text}</span>
            </div>
            <button
              onClick={() => setToastMessage(null)}
              className="text-slate-400 hover:text-white"
            >
              ✕
            </button>
          </div>
        )}

        {/* Dashboard Metric Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-[#08101D] border border-white/10">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-slate-400 block mb-1">
              Total Packages
            </span>
            <span className="text-3xl font-editorial font-light text-white">
              {packages.length}
            </span>
          </div>

          <div className="p-5 rounded-2xl bg-[#08101D] border border-emerald-500/20">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-emerald-400 block mb-1">
              Published (Live)
            </span>
            <span className="text-3xl font-editorial font-light text-emerald-300">
              {countPublished}
            </span>
          </div>

          <div className="p-5 rounded-2xl bg-[#08101D] border border-amber-500/20">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-amber-400 block mb-1">
              Drafts (Hidden)
            </span>
            <span className="text-3xl font-editorial font-light text-amber-300">
              {countDraft}
            </span>
          </div>

          <div className="p-5 rounded-2xl bg-[#08101D] border border-slate-500/20">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-slate-400 block mb-1">
              Archived
            </span>
            <span className="text-3xl font-editorial font-light text-slate-400">
              {countArchived}
            </span>
          </div>
        </div>

        {/* Controls Bar: Create, Seed, Refresh, Search & Filters */}
        <div className="p-6 rounded-2xl bg-[#08101D] border border-white/10 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => {
                  setEditingPackage(null);
                  setIsEditModalOpen(true);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E6C18C] text-[#0A1220] hover:bg-[#F2D7B3] font-medium text-xs font-mono uppercase tracking-wider transition-all duration-300 shadow-md cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Create Package</span>
              </button>

              <button
                onClick={handleSeedDefaults}
                disabled={isSeeding}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#E6C18C]/40 text-[#E6C18C] hover:bg-[#E6C18C]/10 text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer disabled:opacity-50"
                title="Populate verified Umrah and Al-Aqsa packages into Firestore"
              >
                <Database className="w-3.5 h-3.5" />
                <span>{isSeeding ? 'Importing...' : 'Import Default Packages'}</span>
              </button>

              <button
                onClick={fetchPackages}
                disabled={isLoadingPackages}
                className="p-2.5 rounded-full border border-white/15 text-slate-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                title="Refresh Package Feed"
              >
                <RefreshCw className={`w-4 h-4 ${isLoadingPackages ? 'animate-spin text-[#E6C18C]' : ''}`} />
              </button>
            </div>

            {/* Search Box */}
            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search packages by title or slug..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-full bg-[#060C16] border border-white/15 text-xs text-white placeholder-slate-500 focus:border-[#E6C18C] focus:outline-none"
              />
            </div>
          </div>

          {/* Filter Chips */}
          <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-white/5 text-xs font-mono">
            <span className="text-slate-400 mr-2 text-[11px] uppercase tracking-wider">Status:</span>
            {(['all', 'published', 'draft', 'archived'] as const).map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1 rounded-full uppercase tracking-wider text-[11px] transition-colors cursor-pointer ${
                  statusFilter === st
                    ? 'bg-[#E6C18C] text-[#0A1220] font-semibold'
                    : 'bg-white/5 text-slate-400 hover:text-white'
                }`}
              >
                {st}
              </button>
            ))}

            <div className="h-4 w-px bg-white/10 mx-2" />

            <span className="text-slate-400 mr-2 text-[11px] uppercase tracking-wider">Category:</span>
            {(['all', 'umrah', 'alaqsa'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1 rounded-full uppercase tracking-wider text-[11px] transition-colors cursor-pointer ${
                  categoryFilter === cat
                    ? 'bg-[#E6C18C] text-[#0A1220] font-semibold'
                    : 'bg-white/5 text-slate-400 hover:text-white'
                }`}
              >
                {cat === 'all' ? 'All Journeys' : cat === 'umrah' ? 'Umrah' : 'Al-Aqsa'}
              </button>
            ))}
          </div>
        </div>

        {/* Packages Feed / Table */}
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400 px-1">
            <span>Showing {filteredPackages.length} packages</span>
            <span>Firestore Database: Standard & Offline Fallback Active</span>
          </div>

          {filteredPackages.length === 0 ? (
            <div className="p-12 rounded-2xl bg-[#08101D] border border-white/10 text-center space-y-3">
              <p className="text-sm text-slate-400">No packages match the selected filters.</p>
              <button
                onClick={handleSeedDefaults}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#E6C18C] text-[#0A1220] text-xs font-mono uppercase tracking-wider cursor-pointer"
              >
                <Database className="w-3.5 h-3.5" />
                <span>Import Default Packages</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {filteredPackages.map((pkg) => {
                const whatsAppUrl = buildPackageWhatsAppUrl(pkg);

                return (
                  <div
                    key={pkg.id}
                    className="p-5 sm:p-6 rounded-2xl bg-[#08101D] border border-white/10 hover:border-[#E6C18C]/40 transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-6"
                  >
                    {/* Left: Thumbnail & Core Info */}
                    <div className="flex items-start gap-4">
                      <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-black/50 shrink-0 border border-white/10 relative">
                        <img
                          src={pkg.coverImage || '/placeholder.jpg'}
                          alt={pkg.title}
                          className="w-full h-full object-cover"
                        />
                        <span
                          className={`absolute top-1 left-1 px-1.5 py-0.5 rounded text-[9px] font-mono uppercase tracking-wider ${
                            pkg.category === 'umrah'
                              ? 'bg-amber-900/80 text-[#E6C18C]'
                              : 'bg-emerald-900/80 text-emerald-300'
                          }`}
                        >
                          {pkg.category}
                        </span>
                      </div>

                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-editorial text-lg sm:text-xl text-white font-medium">
                            {pkg.title}
                          </h3>

                          {/* Status Badge */}
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider ${
                              pkg.status === 'published'
                                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                                : pkg.status === 'draft'
                                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                                : 'bg-slate-500/20 text-slate-400 border border-slate-500/30'
                            }`}
                          >
                            {pkg.status}
                          </span>

                          {pkg.tier && (
                            <span className="text-[10px] font-mono text-[#E6C18C] px-2 py-0.5 rounded bg-white/5">
                              {pkg.tier}
                            </span>
                          )}
                        </div>

                        <div className="text-xs font-mono text-slate-400 flex flex-wrap items-center gap-3">
                          <span className="text-[#E6C18C] font-semibold">
                            SGD {pkg.priceSgd.toLocaleString()}
                          </span>
                          <span>·</span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3 text-[#E6C18C]" />
                            {pkg.duration}
                          </span>
                          <span>·</span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3 text-[#E6C18C]" />
                            {pkg.departureDate}
                          </span>
                        </div>

                        <p className="text-xs text-slate-300/80 line-clamp-2 max-w-2xl font-light">
                          {pkg.shortDescription}
                        </p>

                        <div className="text-[11px] font-mono text-slate-500">
                          Slug: <span className="text-slate-300">{pkg.slug}</span>
                        </div>
                      </div>
                    </div>

                    {/* Right: Quick Action Controls */}
                    <div className="flex flex-wrap items-center gap-2 pt-4 lg:pt-0 border-t lg:border-t-0 border-white/5">
                      {/* Status Toggle Dropdown */}
                      <select
                        value={pkg.status}
                        onChange={(e) => handleStatusChange(pkg, e.target.value as PackageStatus)}
                        className="px-3 py-1.5 rounded-lg bg-[#060C16] border border-white/15 text-xs font-mono text-white focus:border-[#E6C18C] cursor-pointer"
                      >
                        <option value="draft">Draft</option>
                        <option value="published">Published</option>
                        <option value="archived">Archived</option>
                      </select>

                      {/* Preview Button */}
                      <button
                        onClick={() => {
                          setPreviewPackage(pkg);
                          setIsPreviewModalOpen(true);
                        }}
                        className="p-2 rounded-lg border border-white/15 text-slate-300 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                        title="Live Package Preview"
                      >
                        <Eye className="w-4 h-4 text-[#E6C18C]" />
                      </button>

                      {/* Edit Button */}
                      <button
                        onClick={() => {
                          setEditingPackage(pkg);
                          setIsEditModalOpen(true);
                        }}
                        className="p-2 rounded-lg border border-white/15 text-slate-300 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                        title="Edit Package"
                      >
                        <Edit3 className="w-4 h-4 text-[#E6C18C]" />
                      </button>

                      {/* WhatsApp Enquiry Test */}
                      <a
                        href={whatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg border border-white/15 text-slate-300 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                        title="Test Official WhatsApp Enquiry Link"
                      >
                        <MessageCircle className="w-4 h-4 text-emerald-400" />
                      </a>

                      {/* Delete Button */}
                      <button
                        onClick={() => handleDeletePackage(pkg)}
                        className="p-2 rounded-lg border border-white/15 text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 transition-colors cursor-pointer"
                        title="Delete Package"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>

      {/* Package Edit / Create Modal */}
      <PackageEditModal
        isOpen={isEditModalOpen}
        packageData={editingPackage}
        onClose={() => setIsEditModalOpen(false)}
        onSave={handleSavePackage}
      />

      {/* Package Preview Modal */}
      <PackagePreviewModal
        isOpen={isPreviewModalOpen}
        packageData={previewPackage}
        onClose={() => setIsPreviewModalOpen(false)}
      />
    </div>
  );
};
