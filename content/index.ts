import type { Pages } from "./types";
import { mainPages } from "./pages-main";
import { servicePages } from "./pages-services";
import { projectPages } from "./pages-projects";
import { miscPages } from "./pages-misc";

// Key = URL path without leading slash. "" is the home page.
export const pages: Pages = { ...mainPages, ...servicePages, ...projectPages, ...miscPages };
