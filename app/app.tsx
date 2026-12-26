import { I18n } from "#/i18n/provider.tsx";
import { Router } from "#/router.ts";
import Layout from "#/routes/layout.tsx";

import "./global.css";

// 新版本上线后，开着的旧页面再去要的脚本分块已经换了名字，要不到了。
// 整页重新加载一次就能拿到新版本；记个时间，免得真出故障时没完没了地刷新。
if (typeof window !== "undefined") {
	window.addEventListener("vite:preloadError", () => {
		const key = "smail_reloaded_at";
		try {
			if (Date.now() - Number(sessionStorage.getItem(key)) < 60_000) {
				return;
			}
			sessionStorage.setItem(key, String(Date.now()));
		} catch {
			// 存不了就不记，照样刷新一次
		}
		// 失败的结果可能已经进了浏览器缓存（见 document.tsx 的自救脚本），刷新前先绕过缓存重新取。
		// 旧页面要的文件本来就没有了，取不到也照样刷新。
		const links = document.querySelectorAll<HTMLLinkElement>(
			'link[href^="/assets/"]',
		);
		void Promise.allSettled(
			[...links].map((link) => fetch(link.href, { cache: "reload" })),
		).then(() => window.location.reload());
	});
}

export default function App() {
	return (
		<Router>
			{(props) => (
				<I18n>
					<Layout>{props.children}</Layout>
				</I18n>
			)}
		</Router>
	);
}
