import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [tailwindcss(), reactRouter(), tsconfigPaths()],
  server: {
    watch: {
      usePolling: true, // Forces Vite to check for changes manually
    },
    // If you are using Cloudflare Tunnels/Tailscale, you might need this:
    host: true, 
    strictPort: true,
  }
});
