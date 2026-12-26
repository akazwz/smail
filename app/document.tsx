import { getRequestEvent, HydrationScript, isServer } from "@solidjs/web";
import * as stylex from "@stylexjs/stylex";
import type { ParentProps } from "solid-js";
import { Show } from "solid-js";

import { getLocaleDirection, getLocaleFromPathname } from "#/i18n/config.ts";
import { color } from "#/ui/tokens.stylex.ts";
import { INBOX_MARKER_COOKIE } from "#contract";

const styles = stylex.create({
	// 页面滚过头（手机上的回弹）时露出来的底色，和页面一致。
	body: { backgroundColor: color.bg },
});

// 首帧之前运行：页面是给所有人的同一份静态文件，已有地址的访客靠它提前换成“加载中”的样子。
const BEFORE_PAINT = `(function(){if(/(?:^|; )${INBOX_MARKER_COOKIE}=1(?:;|$)/.test(document.cookie))document.documentElement.dataset.inbox="1"})()`;

// 脚本或样式没取到时的自救。发布后的几秒里，新页面可能比它引用的文件先到；这时拿到的 404
// 也带着 /assets/* 的长期缓存，浏览器会一直用它，普通刷新救不回来。这里绕过缓存把页面引用的
// 文件重新取一遍（还没铺到就隔两秒再试），都取到了才刷新，一分钟最多一次。
// 它必须内联：要救的可能就是入口脚本。监听之前就已经失败的，load 时从资源记录里补查。
const RECOVER_ASSETS = `(function(){var busy,key="smail_recovered_at";
function recover(){if(busy)return;try{if(Date.now()-sessionStorage.getItem(key)<6e4)return}catch(e){return}
busy=true;var left=10;(function attempt(){
var urls=[].map.call(document.querySelectorAll('link[href^="/assets/"],script[src^="/assets/"]'),function(e){return e.href||e.src});
Promise.all(urls.map(function(url){return fetch(url,{cache:"reload"}).then(function(r){if(!r.ok)throw r.status})})).then(function(){
sessionStorage.setItem(key,Date.now());location.reload()},function(){if(--left)setTimeout(attempt,2e3);else busy=false})})()}
addEventListener("error",function(e){var t=e.target;if(t&&/\\/assets\\//.test(t.href||t.src||""))recover()},true);
addEventListener("load",function(){if(performance.getEntriesByType("resource").some(function(r){return r.responseStatus>=400&&/\\/assets\\//.test(r.name)}))recover()})})()`;

export default function Document(props: ParentProps) {
	// 首屏语言由 URL 决定；之后的站内跳转由 layout 更新 <html> 上的属性。
	const locale = getLocaleFromPathname(
		isServer
			? new URL(getRequestEvent()!.request.url).pathname
			: location.pathname,
	);

	return (
		<html lang={locale} dir={getLocaleDirection(locale)}>
			<head>
				<meta charset="utf-8" />
				<meta name="viewport" content="width=device-width, initial-scale=1" />
				<link rel="icon" href="/favicon.ico" sizes="48x48" />
				<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
				<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
				{/* 没有 index.html，StyleX 插件注入不了开发样式表，这里自己接。 */}
				<Show when={import.meta.env.DEV}>
					<link rel="stylesheet" href="/virtual:stylex.css" />
					<script type="module" src="/@id/virtual:stylex:runtime" />
				</Show>
				<script innerHTML={RECOVER_ASSETS} />
				<script innerHTML={BEFORE_PAINT} />
				<HydrationScript />
			</head>
			<body {...stylex.attrs(styles.body)}>{props.children}</body>
		</html>
	);
}
