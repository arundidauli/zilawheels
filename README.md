# ZilaWheels | Local Vehicle Rentals in Moradabad, Amroha & Joya

**ZilaWheels** is a premium, localized self-drive vehicle rental platform serving the Moradabad and Amroha districts in Uttar Pradesh, India. 

Riders can instantly reserve scooters, commuter bikes, cruiser motorcycles, hatchbacks, sedans, and mini loading trucks, complete digital KYC, and collect keys from our physical hub counters in under 5 minutes.

---

## 🚀 Key Features

* **Hyper-Local Hub Network**: Pick up and drop off vehicles directly at station parking lots and highway junctions.
* **5-Minute Digital KYC**: Instant verification of Aadhaar and Driving License (DL) via DigiLocker integrations prior to key handover.
* **Escrow-Safe Security Deposits**: UPI-authorized deposits held securely in escrow, with refunds initiated within 60 minutes of vehicle return.
* **Vibrant Dark Obsidian Theme**: Modern, accessible UI with smooth cubic-bezier transitions and responsive visual grids.
* **Interactive Pricing Duration Estimator**: Live rates preview for daily or hourly rentals.

---

## 📍 Service Locations & Pickup Hubs

We operate physical check-out counters at the following major locations:
1. **Moradabad Station Hub**: Civil Lines exit parking lot at Moradabad Junction (direct key pickup for rail arrivals).
2. **Amroha Railway Station**: Main parking lane counter outside Amroha Station Exit 1.
3. **Joya Bypass Hub (NH-9)**: Located right by the Joya Toll Plaza Flyover, perfect for highway trips.
4. **Kanth Road Hub, Moradabad**: Near MDA office, serving corporate and residential zones.
5. **Didauli NH-9 Market**: Convenient counter serving rural agricultural transport and shop logistics.

---

## 🛠️ Tech Stack & Architecture

* **Framework**: Next.js 16 (App Router)
* **Styling**: Tailwind CSS v4 with custom easing animations and structured containment
* **Icons**: Vector SVG icons powered by `lucide-react`
* **CI/CD Deployment**: Automated static export and publishing to GitHub Pages via GitHub Actions

---

## 💻 Local Development

Follow these steps to run ZilaWheels locally on your system:

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### 3. Production Build & Static Export
To compile and generate static assets locally inside the `/out` directory:
```bash
npm run build
```

---

## 🚀 Automated GitHub Pages Deployment

The repository is configured with a GitHub Actions workflow at [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) that builds and publishes the site to GitHub Pages on every push to the `main` branch.

### Next.js Static Configuration
Static outputs are enabled in [`next.config.ts`](next.config.ts):
```typescript
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  basePath: process.env.GITHUB_ACTIONS ? "/zilawheels" : "",
};
```
*Note: `basePath` automatically prepends the `/zilawheels` repository subpath when compiling on GitHub Actions, while keeping the local address clean (`/`) for development.*
