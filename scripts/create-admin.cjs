/* eslint-disable */
// One-time helper: creates the admin login in Supabase Auth and adds it to
// public.admin_users. YOU type the password in the terminal (hidden), so it is
// never written to a file, a log or a chat.
//
// Run from the project folder, in a normal terminal:
//   node scripts/create-admin.cjs
//
// It reads these names from MerrixLifeSciences.env (or .env.local):
//   NEXT_PUBLIC_SUPABASE_URL, SUPABASE_Secret_key, ADMIN_EMAIL
// The secret key is used only here, on your computer. It is never sent to the
// website code.

const fs = require("fs");
const path = require("path");

function readEnv() {
  const out = {};
  for (const name of ["MerrixLifeSciences.env", ".env.local"]) {
    const file = path.join(process.cwd(), name);
    if (!fs.existsSync(file)) continue;
    for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
      if (!m) continue;
      let v = m[2];
      if (/^(".*"|'.*')$/.test(v)) v = v.slice(1, -1);
      if (!(m[1] in out)) out[m[1]] = v;
    }
  }
  return out;
}

function askHidden(label) {
  return new Promise((resolve, reject) => {
    const stdin = process.stdin;
    if (!stdin.isTTY) {
      reject(new Error("Open a normal terminal (VS Code: Terminal > New Terminal) and run this again."));
      return;
    }
    process.stdout.write(label);
    let value = "";
    stdin.setRawMode(true);
    stdin.resume();
    stdin.setEncoding("utf8");
    const onData = (ch) => {
      for (const c of ch) {
        if (c === "\r" || c === "\n") {
          stdin.setRawMode(false);
          stdin.pause();
          stdin.removeListener("data", onData);
          process.stdout.write("\n");
          resolve(value);
          return;
        }
        if (c === "\u0003") {
          stdin.setRawMode(false);
          process.stdout.write("\n");
          process.exit(130);
        }
        if (c === "\u007f" || c === "\b") {
          value = value.slice(0, -1);
        } else if (c >= " ") {
          value += c;
        }
      }
    };
    stdin.on("data", onData);
  });
}

async function api(url, key, method, pathname, body, extraHeaders) {
  const res = await fetch(url + pathname, {
    method,
    headers: {
      apikey: key,
      // New-style secret keys (sb_secret_...) must go in "apikey" only.
      ...(key.startsWith("eyJ") ? { Authorization: "Bearer " + key } : {}),
      "Content-Type": "application/json",
      ...(extraHeaders || {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  let data = null;
  const text = await res.text();
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = null;
  }
  return { status: res.status, ok: res.ok, data };
}

(async () => {
  const env = readEnv();
  const url = (env.NEXT_PUBLIC_SUPABASE_URL || "").replace(/\/+$/, "");
  const key = env.SUPABASE_Secret_key || "";
  const email = (process.argv[2] || env.ADMIN_EMAIL || "").trim().toLowerCase();

  if (!url || !key) {
    console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_Secret_key in MerrixLifeSciences.env.");
    process.exit(1);
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    console.error("Missing or invalid ADMIN_EMAIL.");
    process.exit(1);
  }

  console.log("Creating admin login for: " + email);
  const pw1 = await askHidden("Type a password (hidden): ");
  if (pw1.length < 8) {
    console.error("Password must be at least 8 characters.");
    process.exit(1);
  }
  const pw2 = await askHidden("Type it again: ");
  if (pw1 !== pw2) {
    console.error("The two passwords do not match. Nothing was created.");
    process.exit(1);
  }

  let userId = null;
  const created = await api(url, key, "POST", "/auth/v1/admin/users", {
    email,
    password: pw1,
    email_confirm: true,
  });

  if (created.ok && created.data && created.data.id) {
    userId = created.data.id;
    console.log("Auth user created.");
  } else if (created.status === 422 || created.status === 409) {
    // Already exists: find it and update the password to the one just typed.
    const list = await api(url, key, "GET", "/auth/v1/admin/users?per_page=200");
    const found = list.ok && list.data && (list.data.users || []).find((u) => (u.email || "").toLowerCase() === email);
    if (!found) {
      console.error("This email already exists but could not be looked up. Check Authentication > Users in Supabase.");
      process.exit(1);
    }
    userId = found.id;
    const upd = await api(url, key, "PUT", "/auth/v1/admin/users/" + userId, {
      password: pw1,
      email_confirm: true,
    });
    if (!upd.ok) {
      console.error("User exists but the password could not be updated (HTTP " + upd.status + ").");
      process.exit(1);
    }
    console.log("User already existed. Password updated.");
  } else {
    const msg = created.data && (created.data.msg || created.data.message || created.data.error_description);
    console.error("Could not create the user (HTTP " + created.status + (msg ? ": " + msg : "") + ").");
    process.exit(1);
  }

  const ins = await api(
    url,
    key,
    "POST",
    "/rest/v1/admin_users?on_conflict=user_id",
    { user_id: userId, email },
    { Prefer: "resolution=ignore-duplicates,return=minimal" }
  );
  if (!ins.ok) {
    console.error("Auth user is ready, but adding to admin_users failed (HTTP " + ins.status + "). Tell Claude.");
    process.exit(1);
  }

  console.log("Done. " + email + " is now an admin. Restart `npm run dev` and log in at /admin.");
})().catch((e) => {
  console.error("Failed: " + (e && e.message ? e.message : "unknown error"));
  process.exit(1);
});
