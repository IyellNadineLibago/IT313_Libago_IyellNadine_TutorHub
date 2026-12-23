# TutorHub — USTP Villanueva Campus

A React Native (Expo) mobile app that lets USTP Villanueva Campus students sign in, browse and search peer tutoring sessions, book seats with schedule conflict checking, check in within 200 m of the room, set local reminders, and manage a profile photo.

**Course:** IT 313 — Mobile Programming  
**Student:** Iyell Nadine M. Libago  
**Instructor:** Jomar C. Llevado, MIT  
**Repository:** `IT313_Libago_IyellNadine_TutorHub`

---

## Screenshots

| Login | Sessions | Session Details | Book Session |
| :---: | :---: | :---: | :---: |
| ![Login](screenshots/login.jpg) | ![Sessions](screenshots/Sessions.jpg) | ![Session Details](screenshots/SessionsDetails.jpg) | ![Book Session](screenshots/bookings.jpg) |

| My Bookings | Profile |
| :---: | :---: |
| ![My Bookings](screenshots/bookings.jpg) | ![Profile](screenshots/profile.jpg) |


---

## Features (User View)

- **Account Access:** Register, log in, and log out with email/password validation and friendly error messages. Sessions persist across app restarts.
- **Browse & Search Sessions:** View peer tutoring sessions loaded from Supabase, search by subject or tutor name, filter by category chips (`All`, `Programming`, `Math`, `Science`, `Languages`, `Business`), and reset filters with **Clear**.
- **Book a Session:** Open a session and book it through a modal form validating a 10-digit Student ID and a topic of at least 5 characters.
- **Schedule Conflict Check:** Overlapping sessions on the same day display a **Conflict** badge on the list and a warning banner with a **Book anyway** button on the booking form.
- **My Bookings (Weekday View):** View only your own booked sessions grouped by weekday (`Mon`–`Sat`), with a live count badge on the tab bar.
- **Location Check-In:** Check in to a booked session only when within **200 m** of the assigned tutoring room (verified using the Haversine formula).
- **Local Reminders:** Tap **Remind me** to schedule a local notification naming the subject and room, or tap again to cancel it.
- **Profile Photo:** Pick a square-cropped photo from the library or take one with the camera, with full permission handling (granted, denied, and blocked with **Open Settings**).
- **Resilient UX:** Pull-to-refresh, loading indicators, error screen with **Retry**, persisted search/category filters and profile photo, and an `ErrorBoundary` fallback.

---

## Tools & Libraries Used

| Tool / Library | Purpose |
| :--- | :--- |
| **Expo & TypeScript (strict)** | Project framework, build tooling, and static type checking. |
| **React Navigation 7** | Native stack and bottom tab navigation with typed `ParamLists`. |
| **Zustand** | Lightweight client state for search/category filters and profile photo/reminder IDs. |
| **AsyncStorage** | Persists Zustand stores (`tutorhub:filter:v1`, `tutorhub:profile:v1`) and Supabase auth sessions. |
| **TanStack Query** | Server state caching, loading/error states, refetching, and mutations with invalidation. |
| **Supabase (Database & Auth)** | Hosted Postgres database, authentication, and Row Level Security (RLS) policies. |
| **expo-image-picker** | Choosing and taking square-cropped profile photos with runtime permission checks. |
| **expo-location** | Reading current GPS coordinates for the 200 m room check-in. |
| **expo-notifications** | Scheduling and canceling local tutoring session reminders. |
| **Jest & React Native Testing Library** | Unit, component, and mocked screen tests. |
| **EAS Build** | Cloud builds for the installable Android preview APK (`com.libago.tutorhub`). |

---

## Navigation Structure & Route Params

This project uses **React Navigation 7** (`App.tsx` + `src/navigation/`).

```text
RootNavigator (follows AuthContext session)
├── SplashScreen (while restoring auth session)
├── AuthStack (when signed out)
│   ├── Login
│   └── Register
└── Root Stack (when signed in)
    ├── Tabs (AppTabs — bottom tabs with Ionicons)
    │   ├── Sessions (SessionsScreen)
    │   ├── MyBookings (MyBookingsScreen, tab badge = booking count)
    │   └── Profile (ProfileScreen)
    ├── SessionDetails — params: { sessionId: number }
    └── BookSession (modal) — params: { sessionId: number }