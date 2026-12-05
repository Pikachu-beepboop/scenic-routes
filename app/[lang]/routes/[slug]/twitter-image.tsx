import RouteOgImage from "./opengraph-image";
import { OG_CONTENT_TYPE, OG_SIZE } from "../../../../lib/ogImage";

// Gleiches Bild wie og:image – sonst würde twitter:image das Standardbild aus
// dem Root-Layout erben. Config-Exports müssen hier statisch stehen.
export const runtime = "edge";

export const alt = "Scenic Routes – route preview";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default RouteOgImage;
