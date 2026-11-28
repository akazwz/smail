import { site } from "#site";

// 网站的地址和名字都来自仓库根目录的 site.config.ts。名字就是域名本身。
export const BASE_URL = `https://${site.domain}`;
export const SITE_NAME = site.domain;
// 不带后缀的叫法（smail.pw → smail）：访客搜站名时常常只打这一段。
// 写进首页的结构化数据，Google 显示站点名称时会参考它。
export const SITE_SHORT_NAME = site.domain.split(".")[0]!;
// 站点标志（180×180 的 PNG）和分享图，结构化数据里引用。
export const LOGO_URL = `${BASE_URL}/apple-touch-icon.png`;
export const OG_IMAGE_URL = `${BASE_URL}/og.png`;
// 发布者（就是这个网站）在结构化数据里的编号：首页定义一次，其他页面引用它。
export const ORGANIZATION_ID = `${BASE_URL}/#organization`;

export const MARKDOWN_BASE_PATHS = [
	"/about",
	"/faq",
	"/privacy",
	"/terms",
	"/temporary-email-no-registration",
	"/disposable-email-for-verification",
	"/temporary-email-for-registration",
	"/online-temporary-email",
	"/can-temporary-email-send",
	"/smail-vs-smailpro",
] as const;

export type MarkdownPageSlug =
	(typeof MARKDOWN_BASE_PATHS)[number] extends `/${infer Slug}` ? Slug : never;

export const BLOG_BASE_PATH = "/blog";

export function isMarkdownBasePath(pathname: string): boolean {
	return (MARKDOWN_BASE_PATHS as readonly string[]).includes(pathname);
}

export function isBlogBasePath(pathname: string): boolean {
	return (
		pathname === BLOG_BASE_PATH || pathname.startsWith(`${BLOG_BASE_PATH}/`)
	);
}
