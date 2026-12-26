import type { JSX } from "@solidjs/web";
import * as stylex from "@stylexjs/stylex";
import { omit } from "solid-js";

import { base } from "./base.ts";
import { color, media, radius } from "./tokens.stylex.ts";

const styles = stylex.create({
	link: {
		borderRadius: radius.xs,
		textDecoration: "none",
		whiteSpace: "nowrap",
	},
	idle: {
		color: {
			default: color.muted,
			":hover": { default: null, [media.hover]: color.text },
		},
	},
	active: { color: color.text },
});

type Props = Omit<
	JSX.AnchorHTMLAttributes<HTMLAnchorElement>,
	"class" | "style"
> & {
	// 当前所在的页面：导航里用。
	active?: boolean;
	xstyle?: stylex.StyleXStyles;
};

/** 导航、页脚、返回这类不带下划线的链接。正文里的链接由 Markdown 组件自己处理。 */
export function TextLink(props: Props) {
	const rest = omit(props, "active", "xstyle");
	return (
		<a
			{...rest}
			aria-current={props.active ? "page" : undefined}
			{...stylex.attrs(
				styles.link,
				props.active ? styles.active : styles.idle,
				base.focusRing,
				props.xstyle,
			)}
		/>
	);
}
