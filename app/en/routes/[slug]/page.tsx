import { routeDetailPage } from "../../../_pages/routes/[slug]/RouteDetailPage";

// Einzige dynamische Seite unter /en: Edge-Funktion (Cloudflare Pages).
// Code und Erklärung: app/_pages/routes/[slug]/RouteDetailPage.tsx
export const runtime = "edge";

const { Page, generateMetadata } = routeDetailPage("en");

export { generateMetadata };
export default Page;
