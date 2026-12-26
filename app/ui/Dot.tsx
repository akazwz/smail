import * as stylex from "@stylexjs/stylex";

import { color, radius } from "./tokens.stylex.ts";

const styles = stylex.create({
	dot: {
		display: "inline-block",
		flexShrink: 0,
		width: "0.5rem",
		height: "0.5rem",
		borderRadius: radius.full,
		// 高对比度模式会去掉底色，实心点就看不见了，这里保留它自己的颜色。
		forcedColorAdjust: "none",
	},
	live: { backgroundColor: color.live },
	// 停下了：空心的灰圈。形状和“正在工作”的实心点不同，不只靠颜色区分。
	off: {
		borderWidth: "1.5px",
		borderStyle: "solid",
		borderColor: color.muted,
	},
});

// 一个状态点：`live` 表示此刻正在工作，`off` 表示停下了。`label` 说明它的意思，
// 给读屏器读，也是悬停提示。它是静止的：一直开着的页面上不放停不下来的动画。
export function Dot(props: { label: string; tone: "live" | "off" }) {
	return (
		<span
			role="img"
			aria-label={props.label}
			title={props.label}
			{...stylex.attrs(styles.dot, styles[props.tone])}
		/>
	);
}
