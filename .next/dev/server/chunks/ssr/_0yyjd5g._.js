module.exports = [
"[project]/app/actions/contact.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"40f3f5e434efd93f0cea4eda2eab305669d67764bb":{"name":"submitContact"}},"app/actions/contact.ts",""] */ __turbopack_context__.s([
    "submitContact",
    ()=>submitContact
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
;
async function submitContact(data) {
    // 1. Server-side validation
    if (!data.name || !data.email || !data.message) {
        return {
            success: false,
            error: 'Please fill in all required fields.'
        };
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        return {
            success: false,
            error: 'Please enter a valid email address.'
        };
    }
    // 2. Send email via Resend
    // Activate: add RESEND_API_KEY and CONTACT_EMAIL to your .env.local
    const resendKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_EMAIL ?? 'you@example.com';
    if (resendKey) {
        try {
            const res = await fetch('https://api.resend.com/emails', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${resendKey}`
                },
                body: JSON.stringify({
                    from: 'onboarding@resend.dev',
                    to: [
                        toEmail
                    ],
                    reply_to: data.email,
                    subject: `New inquiry from ${data.name}`,
                    html: `
            <div style="font-family:sans-serif;max-width:560px;margin:0 auto;padding:32px">
              <div style="background:#2563eb;padding:20px 28px;border-radius:12px 12px 0 0">
                <h1 style="color:white;font-size:20px;margin:0">New Project Inquiry</h1>
              </div>
              <div style="border:1px solid #e2e8f0;border-top:none;border-radius:0 0 12px 12px;padding:28px">
                <table style="width:100%;border-collapse:collapse">
                  <tr><td style="padding:8px 0;color:#64748b;font-size:13px;width:120px">Name</td>
                      <td style="padding:8px 0;font-weight:600;color:#0f172a">${data.name}</td></tr>
                  <tr><td style="padding:8px 0;color:#64748b;font-size:13px">Email</td>
                      <td style="padding:8px 0;font-weight:600"><a href="mailto:${data.email}" style="color:#2563eb">${data.email}</a></td></tr>
                  <tr><td style="padding:8px 0;color:#64748b;font-size:13px">Project</td>
                      <td style="padding:8px 0;color:#0f172a">${data.projectType}</td></tr>
                  <tr><td style="padding:8px 0;color:#64748b;font-size:13px">Budget</td>
                      <td style="padding:8px 0;color:#0f172a">${data.budget}</td></tr>
                </table>
                <hr style="border:none;border-top:1px solid #e2e8f0;margin:20px 0"/>
                <p style="color:#64748b;font-size:13px;margin:0 0 8px">Message</p>
                <p style="color:#0f172a;line-height:1.7;margin:0">${data.message}</p>
              </div>
            </div>
          `
                })
            });
            if (!res.ok) console.error('Resend error:', await res.text());
        } catch (e) {
            console.error('Email send failed:', e);
        // intentionally not returning error — Supabase is the safety net
        }
    }
    // 3. Save to Supabase (safety net — never lose a lead even if email fails)
    const supabaseUrl = ("TURBOPACK compile-time value", "https://zyffteplxxvqifvjgzbj.supabase.co");
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (supabaseUrl && supabaseKey) {
        try {
            await fetch(`${supabaseUrl}/rest/v1/contact_submissions`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    apikey: supabaseKey,
                    Authorization: `Bearer ${supabaseKey}`,
                    Prefer: 'return=minimal'
                },
                body: JSON.stringify({
                    name: data.name,
                    email: data.email,
                    project_type: data.projectType,
                    budget: data.budget,
                    message: data.message
                })
            });
        } catch (e) {
            console.error('Supabase save failed:', e);
        }
    }
    return {
        success: true
    };
}
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    submitContact
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(submitContact, "40f3f5e434efd93f0cea4eda2eab305669d67764bb", null);
}),
"[project]/.next-internal/server/app/page/actions.js { ACTIONS_MODULE0 => \"[project]/app/actions/contact.ts [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$actions$2f$contact$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/actions/contact.ts [app-rsc] (ecmascript)");
;
}),
"[project]/.next-internal/server/app/page/actions.js { ACTIONS_MODULE0 => \"[project]/app/actions/contact.ts [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "40f3f5e434efd93f0cea4eda2eab305669d67764bb",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$actions$2f$contact$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["submitContact"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$next$2d$internal$2f$server$2f$app$2f$page$2f$actions$2e$js__$7b$__ACTIONS_MODULE0__$3d3e$__$225b$project$5d2f$app$2f$actions$2f$contact$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$server__actions__loader$2c$__ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i('[project]/.next-internal/server/app/page/actions.js { ACTIONS_MODULE0 => "[project]/app/actions/contact.ts [app-rsc] (ecmascript)" } [app-rsc] (server actions loader, ecmascript) <locals>');
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$actions$2f$contact$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/actions/contact.ts [app-rsc] (ecmascript)");
}),
"[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

/* eslint-disable import/no-extraneous-dependencies */ Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "registerServerReference", {
    enumerable: true,
    get: function() {
        return _server.registerServerReference;
    }
});
const _server = __turbopack_context__.r("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
}),
"[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

// This function ensures that all the exported values are valid server actions,
// during the runtime. By definition all actions are required to be async
// functions, but here we can only check that they are functions.
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ensureServerEntryExports", {
    enumerable: true,
    get: function() {
        return ensureServerEntryExports;
    }
});
function ensureServerEntryExports(actions) {
    for(let i = 0; i < actions.length; i++){
        const action = actions[i];
        if (typeof action !== 'function') {
            throw Object.defineProperty(new Error(`A "use server" file can only export async functions, found ${typeof action}.\nRead more: https://nextjs.org/docs/messages/invalid-use-server-value`), "__NEXT_ERROR_CODE", {
                value: "E352",
                enumerable: false,
                configurable: true
            });
        }
    }
}
}),
];

//# sourceMappingURL=_0yyjd5g._.js.map