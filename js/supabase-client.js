import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from "./supabase-config.js";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

if (typeof SUPABASE_URL !== "string" || typeof SUPABASE_PUBLISHABLE_KEY !== "string") {
    throw new Error("SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY in js/supabase-config.js must be strings.");
}

const projectUrl = SUPABASE_URL.trim();
const publishableKey = SUPABASE_PUBLISHABLE_KEY.trim();

if (!projectUrl || !publishableKey) {
    throw new Error("Set SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY in js/supabase-config.js.");
}

let parsedProjectUrl;
try {
    parsedProjectUrl = new URL(projectUrl);
} catch {
    throw new Error("SUPABASE_URL in js/supabase-config.js must be a valid URL.");
}

if (
    parsedProjectUrl.protocol !== "https:" &&
    !(parsedProjectUrl.protocol === "http:" && ["localhost", "127.0.0.1", "[::1]"].includes(parsedProjectUrl.hostname))
) {
    throw new Error("SUPABASE_URL must use HTTPS, except for a local development URL.");
}

if (!publishableKey.startsWith("sb_publishable_")) {
    throw new Error("Use a Supabase publishable key; secret and service-role keys are not allowed in browser code.");
}

export const supabase = createClient(projectUrl, publishableKey);
