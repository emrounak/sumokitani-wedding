/**
 * Cloudflare Pages Function: /api/wishes
 * - GET  /api/wishes                      -> returns JSON array of approved wishes from KV
 * - GET  /api/wishes?action=approve|reject -> admin one-click email approval / dismissal
 * - POST /api/wishes                      -> verifies Google reCAPTCHA v2, stores pending wish in KV,
 *                                            and emails admin with Approve / Reject links via Resend.
 *
 * Required Cloudflare Pages Environment Variables & Bindings:
 * - KV Namespace Binding: WISHES_KV
 * - Secret Env Vars:      RESEND_API_KEY, ADMIN_EMAIL, RECAPTCHA_SECRET
 * - Optional Env Var:     FROM_EMAIL (defaults to "SumokiTani Wishes <onboarding@resend.dev>")
 */

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}

function htmlPage(title, heading, message, returnUrl = "/") {
  const safeTitle = escapeHtml(title);
  const safeHeading = escapeHtml(heading);
  const safeMessage = escapeHtml(message);
  return new Response(
    `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${safeTitle}</title>
  <style>
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      padding: 24px;
      font-family: "Segoe UI", system-ui, sans-serif;
      background: linear-gradient(135deg, #fff6f8, #f7d9e4);
      color: #4f2636;
    }
    .card {
      max-width: 460px;
      width: 100%;
      padding: 28px 24px;
      border-radius: 20px;
      background: rgba(255, 250, 252, 0.94);
      border: 1.5px solid rgba(198, 148, 62, 0.5);
      box-shadow: 0 18px 40px rgba(132, 67, 88, 0.14);
      text-align: center;
    }
    h1 {
      margin: 0 0 10px;
      font-family: Georgia, serif;
      font-size: 1.45rem;
      color: #7c4810;
    }
    p {
      margin: 0 0 18px;
      line-height: 1.55;
      font-size: 0.95rem;
    }
    a.btn {
      display: inline-block;
      padding: 10px 20px;
      border-radius: 999px;
      background: linear-gradient(135deg, #c78b2a, #e2b554);
      color: #fffdf7;
      text-decoration: none;
      font-weight: 600;
      font-size: 0.85rem;
    }
  </style>
</head>
<body>
  <div class="card">
    <h1>${safeHeading}</h1>
    <p>${safeMessage}</p>
    <a class="btn" href="${escapeHtml(returnUrl)}#wishes">Back to #SumokiTani</a>
  </div>
</body>
</html>`,
    {
      status: 200,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store"
      }
    }
  );
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function getApprovedList(kv) {
  if (!kv) return [];
  try {
    const raw = await kv.get("approved_list", "json");
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

export async function onRequestGet(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const action = url.searchParams.get("action");
  const id = url.searchParams.get("id");
  const token = url.searchParams.get("token");

  if (action === "approve" || action === "reject") {
    if (!env.WISHES_KV || !id || !token) {
      return htmlPage("Invalid Request", "Invalid Approval Link", "This moderation link is incomplete or KV storage is not bound.", url.origin);
    }

    const pendingKey = `pending:${id}`;
    const pending = await env.WISHES_KV.get(pendingKey, "json");
    if (!pending || pending.token !== token) {
      return htmlPage("Link Expired", "Already Handled or Expired", "This blessing has already been reviewed or the link has expired.", url.origin);
    }

    if (action === "approve") {
      const list = await getApprovedList(env.WISHES_KV);
      list.unshift({
        author: pending.name,
        relation: pending.relation || "",
        message: pending.message,
        createdAt: pending.createdAt
      });
      await env.WISHES_KV.put("approved_list", JSON.stringify(list));
      await env.WISHES_KV.delete(pendingKey);
      return htmlPage(
        "Wish Approved",
        "Blessing Published!",
        `"${pending.message}" from ${pending.name} is now live on the Best Wishes wall.`,
        url.origin
      );
    }

    await env.WISHES_KV.delete(pendingKey);
    return htmlPage(
      "Wish Dismissed",
      "Blessing Dismissed",
      `The submission from ${pending.name} was removed and will not appear on the website.`,
      url.origin
    );
  }

  const approved = await getApprovedList(env.WISHES_KV);
  return jsonResponse(approved);
}

export async function onRequestPost(context) {
  const { request, env } = context;
  const url = new URL(request.url);

  if (!env.WISHES_KV || !env.RESEND_API_KEY || !env.ADMIN_EMAIL) {
    return jsonResponse(
      { error: "Email moderation backend is not configured yet (WISHES_KV, RESEND_API_KEY, ADMIN_EMAIL)." },
      503
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: "Invalid JSON payload." }, 400);
  }

  const name = String(body.name || "").trim().slice(0, 60);
  const relation = String(body.relation || "").trim().slice(0, 60);
  const email = String(body.email || "").trim().slice(0, 100);
  const message = String(body.message || "").trim().slice(0, 500);
  const recaptchaToken = String(body["g-recaptcha-response"] || "").trim();

  if (!name || !message) {
    return jsonResponse({ error: "Name and blessing message are required." }, 400);
  }

  if (env.RECAPTCHA_SECRET) {
    if (!recaptchaToken) {
      return jsonResponse({ error: "Please complete Google reCAPTCHA verification." }, 400);
    }
    const verifyRes = await fetch("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        secret: env.RECAPTCHA_SECRET,
        response: recaptchaToken
      })
    });
    const verifyData = await verifyRes.json();
    if (!verifyData.success) {
      return jsonResponse({ error: "reCAPTCHA check failed. Please try again." }, 403);
    }
  }

  const id = crypto.randomUUID();
  const token = crypto.randomUUID();
  const pendingRecord = {
    name,
    relation,
    email,
    message,
    token,
    createdAt: new Date().toISOString()
  };

  // Store pending blessing for 14 days awaiting admin click
  await env.WISHES_KV.put(`pending:${id}`, JSON.stringify(pendingRecord), {
    expirationTtl: 60 * 60 * 24 * 14
  });

  const approveUrl = `${url.origin}/api/wishes?action=approve&id=${encodeURIComponent(id)}&token=${encodeURIComponent(token)}`;
  const rejectUrl = `${url.origin}/api/wishes?action=reject&id=${encodeURIComponent(id)}&token=${encodeURIComponent(token)}`;

  const fromAddress = env.FROM_EMAIL || "SumokiTani Wishes <onboarding@resend.dev>";
  const emailHtml = `
    <div style="font-family:Georgia,serif;max-width:520px;margin:0 auto;padding:24px;background:#fff8fa;border:1px solid #d6a33e;border-radius:16px;color:#4f2636;">
      <p style="margin:0 0 8px;font-size:12px;letter-spacing:0.12em;text-transform:uppercase;color:#9e6b1d;">#SumokiTani · New Best Wish Pending Approval</p>
      <h2 style="margin:0 0 14px;color:#7c4810;">From ${escapeHtml(name)}</h2>
      ${relation ? `<p style="margin:0 0 6px;font-size:14px;"><strong>Relation / City:</strong> ${escapeHtml(relation)}</p>` : ""}
      ${email ? `<p style="margin:0 0 14px;font-size:14px;"><strong>Guest Email:</strong> ${escapeHtml(email)}</p>` : ""}
      <blockquote style="margin:14px 0 20px;padding:14px 16px;background:#ffffff;border-left:3px solid #d6a33e;font-style:italic;font-size:16px;line-height:1.5;">
        “${escapeHtml(message)}”
      </blockquote>
      <div style="margin-top:18px;">
        <a href="${approveUrl}" style="display:inline-block;padding:11px 20px;border-radius:999px;background:#b97f22;color:#ffffff;text-decoration:none;font-family:sans-serif;font-weight:600;font-size:14px;margin-right:10px;">
          Approve &amp; Publish
        </a>
        <a href="${rejectUrl}" style="display:inline-block;padding:11px 18px;border-radius:999px;background:#f5dce4;color:#6e2d45;text-decoration:none;font-family:sans-serif;font-weight:600;font-size:14px;">
          Reject
        </a>
      </div>
    </div>
  `;

  const mailPayload = {
    from: fromAddress,
    to: [env.ADMIN_EMAIL],
    subject: `[#SumokiTani] New Blessing from ${name} — Approve to Publish`,
    html: emailHtml,
    text: `New Blessing for Sumangal & Taniya\nFrom: ${name}${relation ? ` (${relation})` : ""}${email ? `\nGuest Email: ${email}` : ""}\n\n"${message}"\n\nApprove & Publish: ${approveUrl}\nReject: ${rejectUrl}`
  };
  if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    mailPayload.reply_to = email;
  }

  const resendRes = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(mailPayload)
  });

  if (!resendRes.ok) {
    const errText = await resendRes.text();
    return jsonResponse({ error: `Email delivery failed: ${errText}` }, 502);
  }

  return jsonResponse({ ok: true, status: "pending" }, 201);
}
