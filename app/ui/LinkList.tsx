import * as stylex from "@stylexjs/stylex";
import { For } from "solid-js";

import { base } from "./base.ts";
import { Icon } from "./Icon.tsx";
import {
	color,
	media,
	motion,
	radius,
	space,
	text,
	weight,
} from "./tokens.stylex.ts";

const styles = stylex.create({
	list: {
		// 抵掉第一行和最后一行的内边距：文字和旁边、上面的标题对齐。
		marginBlock: "-0.625rem",
		marginInline: 0,
		padding: 0,
		listStyleType: "none",
	},
	// 放在页面正文里，宽度够时排成两列。
	wide: {
		display: "grid",
		gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 26rem), 1fr))",
		columnGap: space.xxl,
	},
	link: {
		display: "flex",
		alignItems: "center",
		justifyContent: "space-between",
		gap: space.lg,
		paddingBlock: "0.625rem",
		paddingInline: space.md,
		// 底色向两边多铺一点，文字仍然和上面的标题对齐。
		marginInline: `calc(-1 * ${space.md})`,
		borderRadius: radius.row,
		backgroundColor: {
			default: "transparent",
			":active": color.active,
			":hover:not(:active)": { default: null, [media.hover]: color.hover },
		},
		color: color.text,
		textDecoration: "none",
		transitionDuration: motion.quick,
		transitionProperty: "background-color",
	},
	body: { display: "grid", gap: space.xxs, minWidth: 0 },
	label: {
		fontWeight: weight.medium,
		lineHeight: 1.4,
		wordBreak: "keep-all",
		overflowWrap: "anywhere",
	},
	meta: {
		color: color.muted,
		fontSize: text.sm,
		fontVariantNumeric: "tabular-nums",
	},
	arrow: { display: "grid", flexShrink: 0, color: color.muted },
});

type LinkListItem = { href: string; label: string; meta?: string };

// 一组整行可点的链接：指南、相关文章这类“去别处看”的入口。默认是一列；`wide` 在宽度够时排成两列。
export function LinkList(props: { items: LinkListItem[]; wide?: boolean }) {
	return (
		<ul {...stylex.attrs(styles.list, props.wide && styles.wide)}>
			<For each={props.items} keyed={(item) => item.href}>
				{(item) => (
					<li>
						<a
							href={item().href}
							{...stylex.attrs(
								styles.link,

								base.focusRing,
							)}
						>
							<span {...stylex.attrs(styles.body)}>
								{item().meta && (
									<span {...stylex.attrs(styles.meta)}>{item().meta}</span>
								)}
								<span {...stylex.attrs(styles.label)}>{item().label}</span>
							</span>
							<span {...stylex.attrs(styles.arrow)}>
								<Icon name="forward" size={16} />
							</span>
						</a>
					</li>
				)}
			</For>
		</ul>
	);
}
