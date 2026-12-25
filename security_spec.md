# GURUKUL SURVIVOR — Security Specification

## 1. Data Invariants
1. Zero PII (`email`, private preferences, bookmarks) is ever stored in `/profiles/{userId}`. Private data lives exclusively in `/users/{userId}` (owner/admin only).
2. A student cannot impersonate another `uid`, assign themselves admin rights, clear `isFlagged`, or write to `/admins`.
3. Every `username` reservation in `/usernames/{username}` is immutable once claimed and owned by the claimant `uid`.
4. Non-admin students cannot inflate XP or coins arbitrarily in a single write (`xp` delta `<= 250`, `coins` delta `<= 120`, concept/chapter counters `<= 1` per write, no decreasing totals).
5. Concept, chapter, and daily reward records cannot be deleted by students to farm coins again.
6. Only verified admins (`ayush9537gh@gmail.com` with `email_verified == true` or a document in `/admins/{uid}`) may mutate curriculum collections, reward config, or weekly archives.
7. All `create` timestamps must equal `request.time` and all `update` timestamps must equal `request.time`.

## 2. The "Dirty Dozen" Attack Payloads (All Must Return PERMISSION_DENIED)
1. **Identity Spoofing on Profile**: Create `/profiles/userA` with `{ uid: "userB", ... }`.
2. **Self-Admin Escalation**: Create `/admins/userA` as a non-admin student.
3. **XP Farming Spike**: Update `/profiles/userA` setting `xp: 999999` (delta > 250).
4. **Coin Farming Spike**: Update `/profiles/userA` setting `coins: 50000` (delta > 120).
5. **Shadow Field Injection**: Update `/profiles/userA` with extra ghost field `{ isAdmin: true }`.
6. **Flag Evasion**: Update `/profiles/userA` changing `isFlagged: true` to `false` as non-admin.
7. **PII Leak Read**: Non-owner `userB` attempts `get` on `/users/userA`.
8. **Username Hijack**: `userB` attempts to overwrite existing `/usernames/ayush_topper`.
9. **Reward Reset Attack**: `userA` deletes `/progress/userA/chapters/phy-1` to replay chapter reward.
10. **Curriculum Tampering**: Student attempts `create` on `/questions/hack-q1`.
11. **Unverified Admin Email Spoof**: Caller with `email: "ayush9537gh@gmail.com"` and `email_verified: false` writes to `/config/rewards`.
12. **Client Timestamp Forgery**: `userA` creates `/profiles/userA` with `createdAt: "2020-01-01T00:00:00Z"` instead of `request.time`.

## 3. Master Relationships
- `profiles/{userId}` and `users/{userId}` are strictly owned by `userId`.
- `progress/{userId}/records/{conceptId}` and `progress/{userId}/chapters/{chapterId}` are strictly owned by `userId` and bounded by `uid == userId`.
- `dailyAttempts/{attemptId}` is strictly owned by `resource.data.uid == request.auth.uid` (and `attemptId` prefixed with uid).
- `subjects`, `chapters`, `concepts`, `questions`, `config`, `weeklyArchives` are globally readable when `published == true` (or public config/archive) and writable strictly by verified admins.
