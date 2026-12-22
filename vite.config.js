import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import fakeApi from "./fake-api.js";

export default defineConfig({ plugins: [react(), fakeApi()] });
