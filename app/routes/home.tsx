import * as stylex from "@stylexjs/stylex";
import { For } from "solid-js";

import { JsonLd } from "#/components/json-ld.tsx";
import { Mailbox } from "#/components/mailbox.tsx";
import { Page, Section } from "#/components/page.tsx";
import { type Locale, toLocalePath } from "#/i18n/config.ts";
import { useDictionary } from "#/i18n/dictionary.ts";
import {
	BASE_URL,
	LOGO_URL,
	ORGANIZATION_ID,
	SITE_NAME,
	SITE_SHORT_NAME,
} from "#/seo.config.ts";
import { Badge } from "#/ui/Badge.tsx";
import { base } from "#/ui/base.ts";
import { Icon, type IconName } from "#/ui/Icon.tsx";
import { LinkList } from "#/ui/LinkList.tsx";
import {
	color,
	media,
	radius,
	space,
	text,
	weight,
} from "#/ui/tokens.stylex.ts";
import { usePageHead } from "#/utils/head.ts";
import { useInbox } from "#/utils/inbox.ts";
import { useLocale } from "#/utils/locale.ts";

const styles = stylex.create({
	title: {
		margin: 0,
		maxWidth: "56rem",
		fontSize: text.hero,
		fontWeight: weight.semibold,
		letterSpacing: "-0.035em",
		lineHeight: 1.08,
		textWrap: "balance",
		// 中日韩文字只在标点和空格处换行，不把一个词拆到两行；实在放不下再强行断开。
		wordBreak: "keep-all",
		overflowWrap: "anywhere",
	},
	lead: {
		margin: 0,
		maxWidth: "36rem",
		color: color.muted,
		fontSize: text.lg,
		lineHeight: 1.6,
		textWrap: "balance",
		wordBreak: "keep-all",
		overflowWrap: "anywhere",
	},
	note: {
		margin: 0,
		maxWidth: "44rem",
		color: color.muted,
		fontSize: text.lg,
		lineHeight: 1.65,
		textWrap: "pretty",
	},
	// 宽屏四个一排，再窄两个一排，手机上一个一行。
	points: {
		display: "grid",
		gridTemplateColumns: {
			default: "repeat(4, minmax(0, 1fr))",
			[media.stacked]: "repeat(2, minmax(0, 1fr))",
			[media.narrow]: "minmax(0, 1fr)",
		},
		gap: space.sm,
		margin: 0,
		marginBlockStart: space.lg,
		padding: 0,
		lineHeight: 1.55,
		listStyleType: "none",
	},
	// 图标在上、文字在下，四张卡片一样高。手机上图标和文字排成一行。
	point: {
		display: "grid",
		gridTemplateColumns: {
			default: "minmax(0, 1fr)",
			[media.narrow]: "auto minmax(0, 1fr)",
		},
		alignContent: "start",
		alignItems: { default: "start", [media.narrow]: "center" },
		gap: { default: space.xl, [media.narrow]: space.md },
		padding: { default: "1.25rem", [media.narrow]: space.lg },
		borderRadius: radius.panel,
		backgroundColor: color.surface,
		fontWeight: weight.medium,
	},
	pointMark: {
		display: "grid",
		placeContent: "center",
		width: "2.5rem",
		height: "2.5rem",
		borderRadius: radius.full,
		backgroundColor: color.bg,
	},
});

// 四条要点各自的图标，和文案的顺序对应（各语言顺序相同）：
// 收验证码、不用注册、自动到达、重要账号别用。
const POINT_ICONS: IconName[] = ["mail", "check", "bolt", "shield"];

function getHomeJsonLd(locale: Locale, description: string) {
	const localizedHomeUrl = `${BASE_URL}${toLocalePath("/", locale)}`;

	return {
		"@context": "https://schema.org",
		"@graph": [
			// 站点本身：Google 据此决定搜索结果里显示的站点名称。url 是整个站点的根地址，
			// 各语言首页都一样。
			{
				"@type": "WebSite",
				name: SITE_NAME,
				alternateName: SITE_SHORT_NAME,
				url: `${BASE_URL}/`,
				inLanguage: locale,
				publisher: { "@id": ORGANIZATION_ID },
			},
			// 发布者：搜索结果里的站点标志来自这里。博客文章引用它的 @id。
			{
				"@type": "Organization",
				"@id": ORGANIZATION_ID,
				name: SITE_NAME,
				url: `${BASE_URL}/`,
				logo: {
					"@type": "ImageObject",
					url: LOGO_URL,
					width: 180,
					height: 180,
				},
			},
			{
				"@type": "WebApplication",
				name: SITE_NAME,
				url: localizedHomeUrl,
				applicationCategory: "UtilitiesApplication",
				operatingSystem: "Web",
				inLanguage: locale,
				description,
				offers: {
					"@type": "Offer",
					price: "0",
					priceCurrency: "USD",
				},
			},
		],
	};
}

export default function Home() {
	const locale = useLocale();
	const { home: copy, guides } = useDictionary();
	const mailbox = useInbox();

	usePageHead(() => ({
		title: copy.title,
		description: copy.description,
		keywords: copy.keywords,
		robots: "index, follow",
	}));

	return (
		<Page raised>
			<JsonLd data={getHomeJsonLd(locale(), copy.jsonLdDescription)} />

			<Mailbox inbox={mailbox} title={copy.heroTitle}>
				<Badge>{copy.badge}</Badge>
				<h1 {...stylex.attrs(styles.title)}>{copy.heroTitle}</h1>
				<p {...stylex.attrs(styles.lead)}>{copy.heroDescription}</p>
			</Mailbox>

			<Section title={copy.narrative.title}>
				<p {...stylex.attrs(styles.note)}>{copy.narrative.description}</p>
				<ul {...stylex.attrs(styles.points)}>
					<For each={copy.narrative.points}>
						{(point, index) => (
							<li {...stylex.attrs(base.forcedEdge, styles.point)}>
								<span {...stylex.attrs(styles.pointMark)}>
									<Icon name={POINT_ICONS[index()] ?? "check"} size={18} />
								</span>
								{point}
							</li>
						)}
					</For>
				</ul>
			</Section>

			<Section title={guides.title}>
				<LinkList
					wide
					items={guides.items.map((item) => ({
						href: toLocalePath(item.path, locale()),
						label: item.label,
					}))}
				/>
			</Section>
		</Page>
	);
}
