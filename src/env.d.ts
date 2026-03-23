type Runtime = import("@astrojs/cloudflare").Runtime<Env>;

declare namespace App {
  interface Locals extends Runtime {}
}

// Extend the auto-generated Cloudflare.Env with secrets declared via `wrangler secret`
declare namespace Cloudflare {
  interface Env {
    ANTHROPIC_API_KEY: string;
  }
}
