# 📌 Project Overview: Synchronized Multi-Stream Monitoring Dashboard

This project implements a synchronized multi-stream monitoring dashboard using **React**, **functional components**, and **Hooks**.

The UI displays **6 camera feeds** arranged in a responsive grid, similar to multi-camera surveillance dashboards.

---

## ⚠️ Important Note: Mock Streaming Pipeline

This implementation uses **dummy HLS URLs** instead of converting a real RTSP source into HLS.

The frontend is fully functional, but the **backend streaming pipeline is mocked, not implemented.**

---

## 🧩 Architecture Summary

### 1. React Frontend

The dashboard is built entirely in React and contains:

* A **grid layout** that displays 6 video streams.
* An **HLS player component** built using `hls.js`.
* A custom synchronization hook (`useSync`) that keeps all streams aligned in time.
* A **Play / Pause toggle** to control all streams.
* A **Sync indicator** showing whether the synchronization loop is active.

### 2. Mock Stream Source

Instead of converting a real RTSP feed, a single sample public HLS URL is reused with different fake query parameters

## 🎥 Component Breakdown

### 1. HlsPlayer

A wrapper component around an HTML `<video>` element using hls.js.

**Responsibilities:**
- Loads `.m3u8` streams
- Attaches HLS media to the video element
- Alerts the parent component when it becomes "ready"
- Handles play/pause commands externally

This isolates all video logic in a single, reusable component.

### 2. PlayerGrid

The central UI management component.

**Manages:**
- 6 video players
- Ready states of each player
- DOM `<video>` element references passed to the sync hook

**Renders:**
- Header
- Play/Pause button
- Sync status indicator
- Responsive grid of 6 players

### 3. useSync Hook (Core Logic)

The heart of the synchronization system.

**Input:** Array of `HTMLVideoElement` objects

**Algorithm:**

1. Selects the first video as the "leader stream"
2. Waits for all videos to emit `canplay` event
3. On readiness:
   - Starts all videos simultaneously
   - Periodically checks timestamp drift (every 500ms)

**Synchronization Logic:**

For every video:

| Drift Amount | Action |
|---|---|
| > 0.6s | Hard seek to leader timestamp |
| 0.1s–0.6s | Temporarily adjust playbackRate (0.98 or 1.02) |
| < 0.1s | Considered in sync |

This creates tight playback alignment between all 6 feeds, even though they are independent HLS streams.

---


## Current Implementation Constraints

### Backend Pipeline
- No RTSP → HLS conversion implemented
- The necessary pipeline (RTSP reading, HLS conversion, 6 distinct outputs) is not included
- Only a mock simulation is provided

### Video Content
- All 6 "feeds" are actually the same video
- Even with unique query parameters (`?v=1`, `?v=2`), they point to the same content
- This means no real-world timing drift, latency, or bitrate differences

### Network/Server
- No networking or media server involved
- The dashboard does not connect to a real camera
- Does not host HLS segments or use FFmpeg/MediaMTX
- All streams come from the same remote CDN URL

### Sync Realism
- Sync testing is not fully realistic
- Since all feeds are identical, the synchronization algorithm is not stressed
- Real-life segment delay or encoder latency scenarios are not tested

### Docker/Local Backend
- No Docker implementation
- No local backend configured
- The backend pipeline was avoided due to system setup issues
- Prioritized a functional frontend over infrastructure


---

## ✅ Strengths & What This Project Demonstrates Correctly

Even with mock streams, this project successfully demonstrates:

- ✔ HLS player integration using hls.js
- ✔ Multi-feed responsive dashboard UI
- ✔ React functional component architecture
- ✔ Custom synchronization mechanism (`useSync`)
- ✔ Handling of video events (`canplay`, `loadedmetadata`)
- ✔ Coordinated play/pause across 6 players
- ✔ State management for all video elements

The frontend logic, component design, and sync algorithm fulfill the React side of the assignment very well.

---

## 📝 Why Dummy URLs Were Used

- No working Docker installation
- RTSP → HLS conversion requires: FFmpeg, a media server, and heavy CPU resources to generate 6 HLS pipelines
- A functional frontend prototype was prioritized for progression



---

### Folder Layout

```plaintext
src/
|– components/
|   |– HlsPlayer.jsx
|   |– PlayerGrid.jsx
|
|– hooks/
|   |– useSync.js
|
|– streams.js   ← dummy HLS URLs defined here
|
|– App.jsx 
```

## ⚙️ Installation

1. **Clone the repository:**

```bash
git clone <repo-url>
cd react-dashboard
```

2. **Install dependencies:**

```bash
npm install
```


3. **Run the development server:**

```bash
npm run dev
```

By default, Vite will serve on [http://localhost:5173](http://localhost:5173).

---



The dashboard will open in your browser. All 6 video players will load and synchronize automatically.
