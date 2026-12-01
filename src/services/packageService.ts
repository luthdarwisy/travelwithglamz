import {
  collection,
  doc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  serverTimestamp,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType, auth } from '../lib/firebase';
import { TravelPackage, PackageCategory, PricingTier } from '../types/package';
import { DEFAULT_PACKAGES, RETIRED_SAMPLE_PACKAGE_IDS } from '../data/defaultPackages';

const COLLECTION_NAME = 'packages';
const DEFAULT_WHATSAPP_DIGITS = '6592702003';

export function formatPackageDateRange(departureDate?: string, returnDate?: string): string {
  const formatSingle = (iso?: string) => {
    if (!iso) return '';
    const parsed = new Date(`${iso}T00:00:00`);
    if (Number.isNaN(parsed.getTime())) return iso;
    return parsed.toLocaleDateString('en-SG', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const start = formatSingle(departureDate);
  const end = formatSingle(returnDate);
  if (start && end) return `${start} – ${end}`;
  return start || end || '';
}

export function formatWhatsAppNumberDisplay(digits?: string): string {
  const clean = (digits || DEFAULT_WHATSAPP_DIGITS).replace(/\D/g, '');
  if (clean.startsWith('65') && clean.length === 10) {
    return `+65 ${clean.slice(2, 6)} ${clean.slice(6)}`;
  }
  return `+${clean}`;
}

export function buildPackageWhatsAppUrl(pkg: TravelPackage, selectedTier?: PricingTier): string {
  const digits = (pkg.whatsappNumber || DEFAULT_WHATSAPP_DIGITS).replace(/\D/g, '');
  const dateRange = formatPackageDateRange(pkg.departureDate, pkg.returnDate);
  const tierSegment = selectedTier
    ? ` (${selectedTier.label} sharing — SGD $${selectedTier.priceSgd.toLocaleString()})`
    : pkg.priceSgd
    ? ` (from SGD $${pkg.priceSgd.toLocaleString()})`
    : '';
  const dateSegment = dateRange ? ` departing ${dateRange}` : '';

  const message = `Assalamualaikum, I would like to enquire and book the ${pkg.title} package${dateSegment}${tierSegment}. Could you share the booking steps and availability?`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

// Fetch published packages for public display with graceful fallback to DEFAULT_PACKAGES
export async function getPublishedPackages(category?: PackageCategory): Promise<TravelPackage[]> {
  const fallback = DEFAULT_PACKAGES.filter((p) => {
    if (p.status !== 'published') return false;
    if (category && p.category !== category) return false;
    return true;
  });

  try {
    const packagesRef = collection(db, COLLECTION_NAME);
    const q = category
      ? query(packagesRef, where('status', '==', 'published'), where('category', '==', category))
      : query(packagesRef, where('status', '==', 'published'));

    const snapshot = await getDocs(q);

    if (!snapshot.empty) {
      const liveItems = snapshot.docs
        .map((d) => ({
          id: d.id,
          ...(d.data() as Omit<TravelPackage, 'id'>),
        }))
        // Exclude previously seeded placeholder Umrah sample records
        .filter((item) => !RETIRED_SAMPLE_PACKAGE_IDS.has(item.id));

      if (liveItems.length > 0) {
        return liveItems;
      }
    }

    return fallback;
  } catch (error) {
    console.warn('Could not query Firestore published packages; serving default packages fallback:', error);
    return fallback;
  }
}

// Fetch all packages for the admin dashboard (drafts, published, archived)
export async function getAllPackages(): Promise<TravelPackage[]> {
  try {
    const packagesRef = collection(db, COLLECTION_NAME);
    const snapshot = await getDocs(packagesRef);

    if (!snapshot.empty) {
      return snapshot.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<TravelPackage, 'id'>),
      }));
    }

    // Return default packages if collection is currently empty
    return DEFAULT_PACKAGES;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, COLLECTION_NAME);
  }
}

// Fetch single package by slug
export async function getPackageBySlug(slug: string): Promise<TravelPackage | null> {
  try {
    const packagesRef = collection(db, COLLECTION_NAME);
    const q = query(packagesRef, where('slug', '==', slug));
    const snapshot = await getDocs(q);

    if (!snapshot.empty) {
      const firstDoc = snapshot.docs[0];
      return {
        id: firstDoc.id,
        ...(firstDoc.data() as Omit<TravelPackage, 'id'>),
      };
    }

    // Fallback to default packages
    const fallback = DEFAULT_PACKAGES.find((p) => p.slug === slug);
    return fallback || null;
  } catch (error) {
    console.warn('Error fetching package by slug; checking local defaults:', error);
    const fallback = DEFAULT_PACKAGES.find((p) => p.slug === slug);
    return fallback || null;
  }
}

// Create new package in Firestore
export async function createPackage(
  data: Omit<TravelPackage, 'id' | 'createdAt' | 'updatedAt'>
): Promise<string> {
  const customId = data.slug
    ? `pkg-${data.slug.replace(/[^a-zA-Z0-9_-]/g, '-').toLowerCase()}`
    : `pkg-${Date.now()}`;
  const docRef = doc(db, COLLECTION_NAME, customId);

  try {
    const now = serverTimestamp();
    const payload = {
      ...data,
      id: customId,
      createdBy: auth.currentUser?.email || 'admin',
      createdAt: now,
      updatedAt: now,
      publishedAt: data.status === 'published' ? now : null,
    };

    await setDoc(docRef, payload);
    return customId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `${COLLECTION_NAME}/${customId}`);
  }
}

// Update package in Firestore
export async function updatePackage(
  id: string,
  data: Partial<TravelPackage>
): Promise<void> {
  const docRef = doc(db, COLLECTION_NAME, id);
  try {
    const payload: Record<string, any> = {
      ...data,
      updatedAt: serverTimestamp(),
    };

    if (data.status === 'published' && !data.publishedAt) {
      payload.publishedAt = serverTimestamp();
    }

    await updateDoc(docRef, payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `${COLLECTION_NAME}/${id}`);
  }
}

// Delete package
export async function deletePackage(id: string): Promise<void> {
  const docRef = doc(db, COLLECTION_NAME, id);
  try {
    await deleteDoc(docRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `${COLLECTION_NAME}/${id}`);
  }
}

// Idempotent seeding mechanism to import DEFAULT_PACKAGES into Firestore
export async function seedDefaultPackages(): Promise<{ added: number; skipped: number }> {
  try {
    const existing = await getDocs(collection(db, COLLECTION_NAME));
    const existingSlugs = new Set(existing.docs.map((d) => d.data().slug));

    let added = 0;
    let skipped = 0;

    for (const pkg of DEFAULT_PACKAGES) {
      if (existingSlugs.has(pkg.slug)) {
        skipped++;
        continue;
      }

      const docRef = doc(db, COLLECTION_NAME, pkg.id);
      const now = serverTimestamp();
      await setDoc(docRef, {
        ...pkg,
        createdBy: auth.currentUser?.email || 'system_seed',
        createdAt: now,
        updatedAt: now,
        publishedAt: now,
      });
      added++;
    }

    return { added, skipped };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, COLLECTION_NAME);
  }
}
