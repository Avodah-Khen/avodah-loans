import { localDatabaseProblem } from "./localDb.js";
import { email, phone } from "./validate.js";

// Demo login (OTP_DEMO=true): any 6 digits log in and the code is shown on screen. With a local database and
// NODE_ENV=development it covers everyone. With any other database it covers ONLY the internal test contacts listed in
// OTP_DEMO_CONTACTS: everyone else must enter the real code, so real customers' accounts stay closed.

/** OTP_DEMO_CONTACTS → { contacts, error }: entries normalised like /auth/otp does; error never repeats an entry. */
export function parseDemoContacts(raw) {
  const entries = String(raw ?? "").split(",").map((s) => s.trim());
  if (!entries.some(Boolean)) return { contacts: new Set(), error: "OTP_DEMO_CONTACTS is empty" };
  const contacts = new Set();
  for (const entry of entries) {
    const parsed = entry.includes("@") ? email.safeParse(entry) : phone.safeParse(entry);
    if (!entry || !parsed.success) {
      return { contacts: new Set(), error: "OTP_DEMO_CONTACTS has an entry that is not a 10-digit mobile number or an email address" };
    }
    contacts.add(parsed.data);
  }
  return { contacts, error: null };
}

const REQUESTED = process.env.OTP_DEMO === "true";
// Where the database is, whatever NODE_ENV says (localDatabaseProblem would also object to production itself).
const HOST_PROBLEM = localDatabaseProblem(process.env.DATABASE_URL, "development");
// Open demo login (everyone): local development only. Allowlisted demo login: any database that isn't local, in any
// NODE_ENV — so production can keep NODE_ENV=production and its captcha/CORS startup checks (C4).
const LOCAL = REQUESTED && process.env.NODE_ENV === "development" && !HOST_PROBLEM;
const REMOTE = REQUESTED && Boolean(HOST_PROBLEM);
const LIST = REMOTE ? parseDemoContacts(process.env.OTP_DEMO_CONTACTS) : { contacts: new Set(), error: null };

/** Open demo login asked for outside development, with a local database: server.js refuses to start (S1). */
export const demoNeedsDevelopment = REQUESTED && process.env.NODE_ENV !== "development" && !HOST_PROBLEM;
/** Why demo login can't run with this configuration (server.js refuses to start), or null. No URL, no contacts. */
export const demoConfigProblem = () => (REMOTE && LIST.error ? `${HOST_PROBLEM} and ${LIST.error}` : null);
/** Demo login limited to the allowlist (a database that isn't local); the number of contacts, for the startup notice. */
export const demoRestricted = REMOTE && !LIST.error;
export const demoContactCount = LIST.contacts.size;
/** Demo login for this phone/email, as normalised by /auth/otp and /auth/verify? Exact match only. */
export const demoFor = (value) => LOCAL || (demoRestricted && LIST.contacts.has(value));
/** Only local development prints demo codes to the log. */
export const demoLogsCodes = LOCAL;
