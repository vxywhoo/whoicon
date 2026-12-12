WhoIcon
Library icon React yang bersih, geometris, dan tree-shakable. Setiap icon punya varian outline dan filled, ditulis dalam TypeScript, dan siap dipakai di Vite, Next.js, maupun CRA.
> **Status:** v0.2.0. Saat ini ada **28 icon**, masing-masing dengan varian outline dan filled. Target koleksi: 200+ icon.
---
Daftar Isi
Instalasi
Pemakaian Cepat
Props
Varian
Styling
Aksesibilitas
Daftar Icon
Metadata Icon
TypeScript
ESM dan CommonJS
Tree-shaking
Membuat Icon Custom
Prinsip Desain
Pengembangan
Lisensi
---
Instalasi
```bash
npm install whoicon
```
Atau dengan package manager lain:
```bash
yarn add whoicon
pnpm add whoicon
bun add whoicon
```
Syarat: React `^16.8`, `17`, `18`, atau `19`. React tidak ikut ter-bundle, karena dipakai sebagai `peerDependency`.
---
Pemakaian Cepat
```jsx
import { Home, User, Settings, Coffee, ShoppingCart, Heart, Bell } from "whoicon";

export default function App() {
  return (
    <nav>
      <Home />
      <User size={32} />
      <Settings color="#2563EB" strokeWidth={1.5} />
      <Coffee variant="filled" />
      <ShoppingCart className="my-icon" />
      <Heart color="crimson" variant="filled" />
      <Bell absoluteStrokeWidth size={48} />
    </nav>
  );
}
```
Contoh lengkap dengan semua props utama:
```jsx
<Home
  size={24}
  color="#2563EB"
  fill="none"
  strokeWidth={2}
/>
```
---
Props
Semua icon menerima props berikut, ditambah semua props SVG standar (`onClick`, `id`, `data-*`, `aria-*`, dan seterusnya). `ref` juga didukung.
Prop	Tipe	Default	Keterangan
`size`	`number | string`	`24`	Lebar dan tinggi icon. Bisa angka (px) atau string seperti `"2rem"`.
`color`	`string`	`"currentColor"`	Warna icon. Mengikuti warna teks bila tidak diisi.
`fill`	`string`	`"none"` (outline), sama dengan `color` (filled)	Warna isian.
`stroke`	`string`	sama dengan `color`	Warna garis. Menimpa `color` untuk garis.
`strokeWidth`	`number | string`	`2`	Ketebalan garis.
`absoluteStrokeWidth`	`boolean`	`false`	Jika `true`, ketebalan garis tetap sama di layar berapa pun `size`-nya.
`variant`	`"outline" | "filled"`	`"outline"`	Varian tampilan.
`className`	`string`	-	Class CSS tambahan.
`style`	`CSSProperties`	-	Inline style.
Soal `absoluteStrokeWidth`
Secara default, garis ikut membesar saat `size` membesar. Dengan `absoluteStrokeWidth`, garis dihitung ulang supaya tampil sama tebalnya:
```jsx
<Home size={48} strokeWidth={2} absoluteStrokeWidth /> // garis tetap terlihat 2px
```
---
Varian
```jsx
<Home variant="outline" />
<Home variant="filled" />
```
Varian filled bukan sekadar outline yang diberi warna. Bentuknya digambar ulang sebagai bentuk solid, dengan lubang untuk detail seperti pintu atau tanda centang.
Beberapa catatan:
Pada varian filled, `strokeWidth` hanya memengaruhi garis detail (misalnya gagang cangkir, uap, atau tali gembok), bukan bentuk solidnya.
Jika suatu icon belum punya versi filled, komponen otomatis memakai outline.
Varian `duotone` belum tersedia, tapi masuk rencana.
---
Styling
Mengikuti warna teks
```jsx
<button style={{ color: "#16a34a" }}>
  <CheckCircle /> Tersimpan
</button>
```
CSS atau Tailwind
Setiap icon otomatis diberi class `whoicon` dan `whoicon-<nama-kebab>`:
```jsx
<ShoppingCart className="text-blue-600 hover:text-blue-800" />
```
```css
.whoicon { vertical-align: middle; }
.whoicon-heart:hover { color: crimson; }
```
Ukuran responsif
```jsx
<Bell size="1.5em" />
```
Ref
```jsx
const ref = useRef(null);
<Home ref={ref} />
```
---
Aksesibilitas
Secara default icon dianggap dekoratif, jadi diberi `aria-hidden="true"`. Jika icon berdiri sendiri (misalnya tombol tanpa teks), beri label:
```jsx
<button>
  <Bell aria-label="Notifikasi" />
</button>
```
Begitu `aria-label` atau `aria-labelledby` diberikan, `aria-hidden` otomatis dihapus.
---
Daftar Icon
Total: 28 icon, masing-masing punya varian `outline` dan `filled`.
Kategori	Icon
Navigation	`Home`, `Search`, `Menu`, `X`, `Filter`
User & Social	`User`, `Users`, `Heart`, `Star`
Business & Finance	`Calendar`, `CalendarDays`, `ChartNoAxesCombined`, `ClipboardList`
E-Commerce	`ShoppingCart`
Food & Beverage	`Coffee`, `Utensils`, `UtensilsCrossed`
Technology	`Settings`, `Camera`
Security	`Lock`, `ShieldCheck`
Communication	`Mail`, `Bell`, `MessageCircle`, `MessagesSquare`
Files & Documents	`Folder`, `FileChartColumn`
Status & Feedback	`CheckCircle`
Semua nama icon (urut abjad)
`Bell` · `Calendar` · `CalendarDays` · `Camera` · `ChartNoAxesCombined` · `CheckCircle` · `ClipboardList` · `Coffee` · `FileChartColumn` · `Filter` · `Folder` · `Heart` · `Home` · `Lock` · `Mail` · `Menu` · `MessageCircle` · `MessagesSquare` · `Search` · `Settings` · `ShieldCheck` · `ShoppingCart` · `Star` · `User` · `Users` · `Utensils` · `UtensilsCrossed` · `X`
Baru di v0.2.0
`Menu`, `X`, `Filter`, `Utensils`, `UtensilsCrossed`, `ClipboardList`, `MessageCircle`, `MessagesSquare`, `CalendarDays`, `ChartNoAxesCombined`, `Users`, `ShieldCheck`, `FileChartColumn`.
Impor semua sekaligus
```jsx
import {
  Bell, Calendar, CalendarDays, Camera, ChartNoAxesCombined, CheckCircle, ClipboardList,
  Coffee, FileChartColumn, Filter, Folder, Heart, Home, Lock, Mail, Menu, MessageCircle,
  MessagesSquare, Search, Settings, ShieldCheck, ShoppingCart, Star, User, Users,
  Utensils, UtensilsCrossed, X,
} from "whoicon";
```
Kategori yang direncanakan
Navigation, User & Social, Business & Finance, E-Commerce, Food & Beverage, Technology, Media, Files & Documents, Actions, Status & Feedback, Security, Nature & Lifestyle, Education, Development, Communication, Transportation, Miscellaneous.
---
Metadata Icon
Nama, kategori, dan tag setiap icon tersedia di entry terpisah, jadi tidak menambah ukuran bundle icon. Cocok untuk membuat halaman pencarian icon atau icon picker.
```js
import { iconMeta } from "whoicon/meta";

iconMeta.find((i) => i.name === "Users");
// {
//   name: "Users",
//   category: "user",
//   description: "Two people; teams, customers, and employees.",
//   variants: ["outline", "filled"],
//   tags: ["people", "team", "group", "customers", "employees"]
// }

const hasil = iconMeta.filter((i) => i.tags.includes("favorite"));
```
---
TypeScript
Type sudah termasuk di dalam package, tidak perlu `@types` tambahan.
```tsx
import { Home } from "whoicon";
import type { WhoIconProps, WhoIcon } from "whoicon";

const props: WhoIconProps = { size: 24, color: "#2563EB", variant: "filled" };
<Home {...props} />;

// Komponen yang menerima icon sebagai prop
function Tombol({ icon: Icon }: { icon: WhoIcon }) {
  return <button><Icon size={16} /></button>;
}
```
Nilai `variant` yang tidak valid akan ditolak compiler:
```tsx
<Home variant="duotone" /> // error
```
---
ESM dan CommonJS
```js
// ESM
import { Home } from "whoicon";

// CommonJS
const { Home } = require("whoicon");
```
`package.json` menyediakan `exports` untuk kedua format, lengkap dengan file deklarasi `.d.ts` dan `.d.cts`.
---
Tree-shaking
WhoIcon ditandai `"sideEffects": false` dan tiap icon dibuat dengan anotasi `/*#__PURE__*/`, jadi bundler modern (Vite, Rollup, esbuild, webpack 5) hanya menyertakan icon yang Anda impor.
Hasil uji: mengimpor satu icon menghasilkan bundle sekitar 1,3 KB, tanpa icon lain.
```js
import { Home } from "whoicon"; // hanya Home yang masuk bundle
```
---
Membuat Icon Custom
Anda bisa membuat icon sendiri dengan `createIcon`, dan icon itu otomatis mendukung semua props di atas.
```tsx
import { createIcon } from "whoicon";

export const Bintang = createIcon("Bintang", {
  outline: [
    ["path", { d: "M12 4l2.5 5 5.5.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.5-.8z" }],
  ],
  // opsional: varian filled
  filled: [
    ["path", { d: "M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.9z" }],
  ],
});
```
Format node: `[tag, atribut]`, dengan atribut memakai nama camelCase seperti React (`fillRule`, `strokeLinecap`).
Aturan varian filled:
Node dengan `fill: "none"` dianggap garis detail dan memakai stroke.
Node lain dianggap bentuk solid (tanpa stroke).
Tambahkan atribut `sw` pada bentuk solid untuk menghaluskan sudut tajam dengan stroke selebar nilai itu.
---
Prinsip Desain
Grid 24×24 dengan area aman 2px di setiap sisi.
Stroke 2px dengan ujung dan sambungan membulat.
Sudut radius 3 pada wadah (kalender, gembok, surat, kamera), dengan detail kecil berbentuk titik.
Geometris dan minimalis, proporsi seimbang di ukuran 16px sampai 48px.
Tanpa duplikat: build akan gagal jika ada nama atau geometri icon yang kembar.
---
Pengembangan
```bash
git clone <url-repo-anda>
cd whoicon
npm install

npm run generate     # buat file icon dari scripts/icon-defs.mjs
npm run build        # generate + bundle (ESM, CJS, .d.ts)
npm run typecheck    # cek TypeScript
npm test             # smoke test (ESM, CJS, props, duplikat)
npm run preview:png  # render gambar preview semua icon
```
Struktur proyek
```text
whoicon/
├── src/
│   ├── icons/            # dihasilkan oleh scripts/generate.mjs
│   │   ├── navigation/
│   │   ├── user/
│   │   └── ...
│   ├── components/
│   │   └── IconBase.ts   # komponen render SVG
│   ├── createIcon.ts     # factory komponen icon
│   ├── meta.ts           # metadata (dihasilkan)
│   ├── types.ts
│   └── index.ts
├── scripts/
│   ├── icon-defs.mjs     # sumber data semua icon
│   ├── geometry.mjs      # helper bentuk (bintang, gir, dll.)
│   ├── generate.mjs
│   ├── smoke-test.mjs
│   ├── test-treeshake.mjs
│   └── preview-png.mjs
├── dist/                 # hasil build
├── package.json
├── tsup.config.ts
├── tsconfig.json
├── LICENSE
└── CHANGELOG.md
```
Menambah icon baru
Tambahkan entri di `scripts/icon-defs.mjs` (nama, kategori, tag, `outline`, dan opsional `filled`).
Jalankan `npm run build`.
Jalankan `npm test` dan `npm run preview:png`, lalu periksa tampilan icon.
Nama icon memakai PascalCase dan harus unik.
---
Lisensi
MIT
