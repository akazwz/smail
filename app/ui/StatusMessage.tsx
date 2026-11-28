import type { JSX } from "@solidjs/web";
import * as stylex from "@stylexjs/stylex";

import { color, text } from "./tokens.stylex.ts";

const styles = stylex.create({
	root: { margin: 0, color: color.muted, fontSize: text.sm, lineHeight: 1.5 },
	success: { color: color.liveText },
});

// 一个操作的结果（“已发送”“没成功，请重试”），通常放在触发它的按钮旁边。
// 它本身就是读屏器的播报区：要一直放在页面上，只换里面的文字，文字一换就会被读出来。
// `tone="success"` 表示成功。
export function StatusMessage(props: {
	tone?: "muted" | "success";
	// 调用处传入的布局样式（宽度、外边距）。
	xstyle?: stylex.StyleXStyles;
	children?: JSX.Element;
}) {
	return (
		<p
			role="status"
			{...stylex.attrs(
				styles.root,
				props.tone === "success" && styles.success,
				props.xstyle,
			)}
		>
			{props.children}
		</p>
	);
}
