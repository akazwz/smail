import * as stylex from "@stylexjs/stylex";

import { base } from "./base.ts";
import { Icon } from "./Icon.tsx";
import { color, media, radius, space, text, weight } from "./tokens.stylex.ts";

const styles = stylex.create({
	card: {
		display: "grid",
		gridTemplateRows: "auto auto 1fr auto",
		gap: space.md,
		height: "100%",
		padding: space.xl,
		borderRadius: radius.panel,
		backgroundColor: color.surface,
		// 悬停色叠在底色上面。
		backgroundImage: {
			default: "none",
			":active": `linear-gradient(${color.active}, ${color.active})`,
			":hover:not(:active)": {
				default: null,
				[media.hover]: `linear-gradient(${color.hover}, ${color.hover})`,
			},
		},
		color: color.text,
		textDecoration: "none",
	},
	meta: {
		color: color.muted,
		fontSize: text.sm,
		fontVariantNumeric: "tabular-nums",
	},
	title: {
		fontSize: text.lg,
		fontWeight: weight.semibold,
		letterSpacing: "-0.01em",
		lineHeight: 1.35,
		textWrap: "balance",
		// 中日韩文字只在标点和空格处换行，不把一个词拆到两行。
		wordBreak: "keep-all",
		overflowWrap: "anywhere",
	},
	note: { color: color.muted, lineHeight: 1.6 },
	action: {
		display: "inline-flex",
		alignItems: "center",
		gap: space.xxs,
		fontSize: text.sm,
		fontWeight: weight.medium,
	},
});

// 整张都是链接的卡片：文章列表这类“标题 + 摘要”的条目。
// 一行里的几张卡片等高，`action` 始终贴在底部。
export function CardLink(props: {
	href: string;
	title: string;
	meta?: string;
	note?: string;
	action?: string;
}) {
	return (
		<a
			href={props.href}
			{...stylex.attrs(base.forcedEdge, styles.card, base.focusRing)}
		>
			<span {...stylex.attrs(styles.meta)}>{props.meta}</span>
			<span {...stylex.attrs(styles.title)}>{props.title}</span>
			<span {...stylex.attrs(styles.note)}>{props.note}</span>
			{props.action && (
				<span {...stylex.attrs(styles.action)}>
					{props.action}
					<Icon name="forward" size={14} />
				</span>
			)}
		</a>
	);
}
