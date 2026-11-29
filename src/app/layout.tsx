import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import "./globals.css";

/* Завантажуємо Geist — основний шрифт дизайну v4.1.
   Geist Mono не потрібен для RehabGuide (нема коду на сторінках). */
const geist = Geist({
  /* latin-ext додає розширені латинські символи (діакритика тощо).
     Кирилиця (українська) у Geist відсутня як окремий subset —
     для неї спрацює fallback з --rg-font: Inter / system-ui. */
  subsets: ["latin", "latin-ext"],
  /* Всі ваги, що використовуються у дизайні v4.1 */
  weight: ["400", "500", "600", "700"],
  /* Змінна перейменована на --font-geist-sans,
     щоб уникнути конфлікту з --font-geist у @theme Tailwind 4 */
  variable: "--font-geist-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s — RehabGuide",
    default: "RehabGuide — фізична терапія. Зрозуміло. Доказово. Доступно.",
  },
  description:
    "Освітня платформа про фізичну терапію, реабілітацію, вправи й відновлення руху.",
  metadataBase: new URL("https://rehabguide.com.ua"),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uk" className={geist.variable}>
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
