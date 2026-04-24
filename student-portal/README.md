# Smart Student Course Portal — Angular Lab Assignment

## Project Overview
A university portal where students can view courses, enroll, track progress, and view their profile.

---

## How to Run
```bash
npm install
ng serve
```
Open http://localhost:4200

---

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

## Concepts Covered

### 1. Routing
- `app-routing.module.ts` defines all page routes
- Default path `''` redirects to `/dashboard`
- Each feature has its own path: `/dashboard`, `/courses`, `/profile`

### 2. Lazy Loading
- Each feature module uses `loadChildren` with `import()` — it only loads when needed
- This improves performance; Angular does NOT load all modules at startup

### 3. State Management (BehaviorSubject)
- `CourseService` uses `BehaviorSubject<Course[]>` from RxJS
- Any component can call `courses$.subscribe(...)` to get live updates
- When `enroll()` is called, state updates and ALL subscribed components refresh automatically

### 4. Pipes
- **Built-in pipe**: `| uppercase` — used in dashboard and profile to show course names in caps
- **Custom pipe**: `| filter:searchText` — filters course list as user types in the search box
  - Defined in `shared/pipes/filter.pipe.ts`
  - Uses `PipeTransform` interface and `transform()` method

### 5. Component Communication
- Components do NOT pass data to each other directly
- They share data through `CourseService` (the single source of truth)
- This is the service-based state management pattern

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
