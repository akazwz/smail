import * as stylex from "@stylexjs/stylex";

import { color, radius, text, weight } from "./tokens.stylex.ts";

const styles = stylex.create({
	avatar: {
		display: "grid",
		flexShrink: 0,
		placeContent: "center",
		width: "2.5rem",
		height: "2.5rem",
		borderRadius: radius.full,
		// 半透明的墨：放在哪种表面上都看得见。
		backgroundColor: color.active,
		color: color.muted,
		fontSize: text.md,
		fontWeight: weight.semibold,
		lineHeight: 1,
		textTransform: "uppercase",
		userSelect: "none",
	},
});

// 用名字的首字母代表一个人或一个发件方。
// 纯装饰：旁边总有名字，所以对读屏器隐藏。
export function Avatar(props: { name: string }) {
	const initial = () => [...props.name.trim()][0] ?? "?";
	return (
		<span aria-hidden="true" {...stylex.attrs(styles.avatar)}>
			{initial()}
		</span>
	);
}
