import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./styles.css";

function nowIso() {
  return new Date().toISOString();
}

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

function installUiOnlyFetchMock() {
  const originalFetch = window.fetch.bind(window);

  window.fetch = async (input, init = {}) => {
    const method = String(init.method || "GET").toUpperCase();
    const url = typeof input === "string" ? input : input?.url || "";
    const path = url.replace(/^https?:\/\/[^/]+/i, "");

    if (path.endsWith("/api/v1/auth/login") && method === "POST") {
      return jsonResponse({
        access_token: "ui_only_token",
        user: { user_id: "ui_designer", email: "ui@example.com" },
      });
    }
    if (path.endsWith("/api/v1/auth/signup") && method === "POST") {
      return jsonResponse({
        access_token: "ui_only_token",
        user: { user_id: "ui_designer", email: "ui@example.com" },
      });
    }
    if (path.endsWith("/api/v1/auth/me") && method === "GET") {
      return jsonResponse({ user_id: "ui_designer", email: "ui@example.com" });
    }

    if (path.endsWith("/api/v1/projects/") && method === "GET") {
      return jsonResponse({
        projects: [
          { project_id: "proj_ui_only_1", status: "active", created_at: nowIso() },
          { project_id: "proj_ui_only_2", status: "active", created_at: nowIso() },
        ],
      });
    }

    if (path.endsWith("/api/v1/artifacts/catalog/formats") && method === "GET") {
      return jsonResponse({
        formats_by_kind: {
          text: ["caption", "post", "blog", "newsletter", "script_short", "cta_variants"],
          image: ["post_image", "thumbnail", "banner", "cover"],
          video: ["gif", "reel", "short_video"],
          gif: [],
          audio: [],
          bundle: [],
        },
      });
    }

    if (path.match(/\/api\/v1\/artifacts\/[^/]+$/) && method === "GET") {
      return jsonResponse({
        project_id: "proj_ui_only_1",
        artifacts: [
          {
            artifact_id: "art_ui_1",
            project_id: "proj_ui_only_1",
            format: "post_image",
            kind: "image",
            title: "UI Mock Image",
            payload_json: {
              version: "1.0",
              body: null,
              items: [],
              assets: [],
              prompts: [{ name: "image_prompt", text: "UI mock prompt text", tool: "openai" }],
              settings: {},
              notes: null,
            },
            tags_json: ["ui", "mock"],
            status: "generated",
            revision: 1,
            parent_artifact_id: null,
            created_at: nowIso(),
            updated_at: nowIso(),
          },
        ],
      });
    }

    if (path.endsWith("/api/v1/artifacts/generate") && method === "POST") {
      return jsonResponse({
        project_id: "proj_ui_only_1",
        requested_formats: ["post_image"],
        options: { revision_mode: "new_revision" },
        artifacts: [
          {
            artifact_id: "art_ui_gen_1",
            project_id: "proj_ui_only_1",
            format: "post_image",
            kind: "image",
            title: "Generated UI Mock",
            payload_json: {
              version: "1.0",
              body: null,
              items: [],
              assets: [],
              prompts: [{ name: "image_prompt", text: "Generated from UI-only mock", tool: "openai" }],
              settings: {},
              notes: null,
            },
            tags_json: ["generated", "ui-only"],
            status: "generated",
            revision: 1,
            parent_artifact_id: null,
            created_at: nowIso(),
            updated_at: nowIso(),
          },
        ],
      });
    }

    if (path.endsWith("/api/v1/publishing/platforms") && method === "GET") {
      return jsonResponse({
        platforms: [{ key: "linkedin", label: "LinkedIn" }, { key: "instagram", label: "Instagram" }],
      });
    }

    if (path.match(/\/api\/v1\/publishing\/platforms\/[^/]+\/fields$/) && method === "GET") {
      return jsonResponse({
        fields: [
          { key: "text", label: "Text", type: "text", required: false, accepted_artifact_formats: ["post", "caption"] },
        ],
      });
    }

    if (path.endsWith("/api/v1/voice-profiles/collections") && method === "GET") {
      return jsonResponse({
        collections: [
          {
            voice_profile_id: "vp_ui_1",
            voice_profile_name: "UI Voice",
            active_version: {
              voice_profile_version_id: "vpv_ui_1",
              version_no: 1,
              generation_status: "approved",
            },
          },
        ],
      });
    }

    if (path.match(/\/api\/v1\/voice-profiles\/collections\/[^/]+$/) && method === "GET") {
      return jsonResponse({
        versions: [
          { voice_profile_version_id: "vpv_ui_1", is_active: true, generation_status: "approved" },
        ],
      });
    }

    if (path.match(/\/api\/v1\/voice-profiles\/versions\/[^/]+$/) && method === "GET") {
      return jsonResponse({
        version: { core_voice: "Confident, practical, concise." },
        raw_profile_json: { core_voice: "Confident, practical, concise.", exemplars: [] },
        tone_baseline: {},
        style_summary: {},
        do_rules: [],
        dont_rules: [],
      });
    }

    if (path.endsWith("/api/v1/workflows/nodes/research") && method === "POST") {
      return jsonResponse({ status: "ok", findings: [] });
    }
    if (path.endsWith("/api/v1/workflows/nodes/master") && method === "POST") {
      return jsonResponse({ status: "ok", content: "# UI Mock Master Content" });
    }
    if (path.endsWith("/api/v1/versions") && method === "GET") {
      return jsonResponse({
        versions: [
          {
            version_number: 1,
            version_kind: "base",
            variant_label: null,
            content: "# UI Mock Base Content",
            updated_at: nowIso(),
          },
        ],
      });
    }

    return originalFetch(input, init);
  };
}

installUiOnlyFetchMock();

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

