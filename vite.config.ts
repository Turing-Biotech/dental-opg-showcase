import solid from "@solidjs/vite-plugin";

export default {
  plugins: [solid()],
  base: "/dental-opg-frontend/",
  server: {
    port: 5173
  },
  preview: {
    port: 4173
  }
};
