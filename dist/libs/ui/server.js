import { jsx as e } from "react/jsx-runtime";
//#region src/lib/hello-server-view.tsx
function t() {
	return /* @__PURE__ */ e("h1", { children: "Hello Server" });
}
//#endregion
//#region src/lib/hello-server.tsx
async function n() {
	return /* @__PURE__ */ e(t, {});
}
//#endregion
export { n as HelloServer, t as HelloServerView };
