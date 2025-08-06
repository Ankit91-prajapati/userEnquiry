import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import flowbitePlugin from "flowbite/plugin"; // default import

export default defineConfig({
  plugins: [react(), tailwindcss(), flowbitePlugin],
});
