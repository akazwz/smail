import { query, revalidate } from "@solidjs/router";

import { fetchEmailBody, fetchInbox, redeemRecovery } from "#/api.ts";
import type { Locale } from "#/i18n/config.ts";
import type { Inbox } from "#contract";

export const getInbox = query(() => fetchInbox(), "inbox");

export const getEmailBody = query(
	(id: string) => fetchEmailBody(id),
	"email-body",
);

/**
 * 生成和删除地址的接口已经把最新的收件箱带回来了：直接放进缓存，让正在显示它的地方
 * 重新读一遍，不再为此多发一次请求。
 */
export function adoptInbox(inbox: Inbox): void {
	query.set(getInbox.keyFor(), inbox);
	revalidate(getInbox.key, false);
}

/**
 * 兑换地址恢复链接。成功时把返回的收件箱放进缓存，接着打开首页就不用再取一次。
 * 返回是否成功。
 */
export async function recoverAddress(token: string): Promise<boolean> {
	const inbox = await redeemRecovery(token);
	if (!inbox) {
		return false;
	}
	query.set(getInbox.keyFor(), inbox);
	return true;
}

// 内容页和博客的正文按需加载 content.ts：它带着全站每个 Markdown 文件的分块索引，
// 静态引入会让每个页面（包括首页）都下载它。预渲染的页面里已经内嵌了正文数据，
// 只有站内跳转到内容页时才需要它。
const loadContent = () => import("#/content.ts");

export const getMarkdownPage = query(
	async (locale: Locale, slug: string) =>
		(await loadContent()).loadMarkdownPage(locale, slug),
	"markdown-page",
);

export const getBlogPost = query(
	async (locale: Locale, slug: string) =>
		(await loadContent()).loadBlogPost(locale, slug),
	"blog-post",
);
