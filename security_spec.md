# TravelWithGlamz Firestore Security Specification

## Phase 0: Security Specifications & Invariants

### 1. Data Invariants
1. **Default Deny:** All unmapped paths must return `PERMISSION_DENIED`.
2. **Identity Integrity:** Only verified Google accounts matching the authorised administrator (`darwisyluth280@gmail.com`) or registered in `/admins/{uid}` can modify packages or view unpublished/draft packages.
3. **Public Read Partition:** Anonymous or unauthenticated visitors, and non-admin authenticated users, can ONLY read documents in `/packages` where `status == 'published'`. They are forbidden from reading `draft` or `archived` packages.
4. **No Public Mutation:** Public visitors cannot create, update, or delete packages.
5. **Admin Self-Registration Safety:** Only an authenticated user whose email is `darwisyluth280@gmail.com` with `email_verified == true` can initialize their own admin record in `/admins/{request.auth.uid}`. Arbitrary users cannot write to `/admins`.
6. **Key & Type Validation:** All package creations and updates must contain valid required fields (`title`, `slug`, `category`, `priceSgd`, `status`), bounded string sizes, and valid status enum values (`draft`, `published`, `archived`).

### 2. The Dirty Dozen Payloads (Must be Rejected)
1. **Unauthenticated Package Creation:** Public user attempts `POST /packages`. Result: DENIED.
2. **Unauthenticated Package Deletion:** Public user attempts `DELETE /packages/{id}`. Result: DENIED.
3. **Draft Package Inspection:** Public user attempts `GET /packages/{id}` where `status == 'draft'`. Result: DENIED.
4. **Archived Package Inspection:** Non-admin user attempts `GET /packages/{id}` where `status == 'archived'`. Result: DENIED.
5. **Unauthorized Google User Mutation:** Non-admin Google user attempts `POST /packages`. Result: DENIED.
6. **Admin Record Self-Elevation:** Unrelated Google user `attacker@gmail.com` attempts `SET /admins/attacker_uid` with `{ role: 'admin' }`. Result: DENIED.
7. **Unverified Email Spoof:** User with email `darwisyluth280@gmail.com` but `email_verified == false` attempts write. Result: DENIED.
8. **Invalid Package Category Injection:** Admin attempts to save package with `category: 'malicious_cat'`. Result: DENIED.
9. **Invalid Package Status Injection:** Admin attempts to save package with `status: 'super_secret'`. Result: DENIED.
10. **Huge Buffer Injection (Resource Exhaustion):** Admin or script attempts to write a 1MB payload string to `title`. Result: DENIED.
11. **Negative Price:** Attempt to write `priceSgd: -100`. Result: DENIED.
12. **Arbitrary Collection Root Write:** Attempt to write `SET /secret_leak/123`. Result: DENIED.
