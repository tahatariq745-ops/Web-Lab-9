# Smart Student Course Portal — Angular Lab Assignment

## Project Overview
A university portal where students can view courses, enroll, track progress, and view their profile.
---
# By Muhammad Taha TAriq [2502077]

## Project Structure
```
src/app/
├── core/
│   └── course.service.ts        ← State Management (BehaviorSubject)
├── shared/
│   ├── pipes/filter.pipe.ts     ← Custom Filter Pipe
│   └── shared.module.ts
├── features/
│   ├── dashboard/               ← Lazy Loaded Module
│   ├── courses/                 ← Lazy Loaded Module
│   └── profile/                 ← Lazy Loaded Module
├── app-routing.module.ts        ← Routing + Lazy Loading
└── app.module.ts
```

---

## Key Files Explained

| File | Purpose |
|------|---------|
| `app-routing.module.ts` | Main routing with lazy loading |
| `core/course.service.ts` | Shared state using BehaviorSubject |
| `shared/pipes/filter.pipe.ts` | Custom search/filter pipe |
| `features/dashboard/*` | Dashboard page (shows enrolled + progress) |
| `features/courses/*` | Courses page (search + enroll) |
| `features/profile/*` | Profile page (student info + courses) |
| `src/styles.css` | Global styles for entire app |
