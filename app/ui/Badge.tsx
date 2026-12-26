import type { JSX } from "@solidjs/web";
import * as stylex from "@stylexjs/stylex";

import { color, radius, space, text } from "./tokens.stylex.ts";

const styles = stylex.create({
	badge: {
		display: "inline-flex",
		alignItems: "center",
		paddingBlock: space.xs,
		paddingInline: space.md,
		borderRadius: radius.full,
		backgroundColor: color.surface,
		color: color.muted,
		fontSize: text.sm,
		lineHeight: 1.4,
		whiteSpace: "nowrap",
	},
});

// 一枚胶囊形的小标签：一句简短的状态或属性。
export function Badge(props: {
	children: JSX.Element;
	xstyle?: stylex.StyleXStyles;
}) {
	return (
		<span {...stylex.attrs(styles.badge, props.xstyle)}>{props.children}</span>
	);
}
