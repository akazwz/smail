import type { JSX } from "@solidjs/web";
import * as stylex from "@stylexjs/stylex";
import { omit } from "solid-js";

import { base } from "./base.ts";
import {
	color,
	control,
	media,
	motion,
	radius,
	space,
	text,
	weight,
} from "./tokens.stylex.ts";

// 悬停和按下只给能用的按钮：禁用的（disabled）和忙着的（aria-disabled）都不变。
// 几个选择器互斥，不会同时命中，不用管谁盖过谁。
const HOVER = ":hover:not(:active):not(:disabled):not([aria-disabled=true])";
const ACTIVE = ":active:not(:disabled):not([aria-disabled=true])";
const BUSY = "[aria-disabled=true]";

const styles = stylex.create({
	base: {
		display: "inline-flex",
		flexShrink: 0,
		alignItems: "center",
		justifyContent: "center",
		gap: space.sm,
		borderRadius: radius.full,
		fontFamily: "inherit",
		fontWeight: weight.medium,
		lineHeight: 1.25,
		textDecoration: "none",
		// 按钮文字不换行：挤的时候让旁边的文字让位。
		whiteSpace: "nowrap",
		cursor: { default: "pointer", ":disabled": "default", [BUSY]: "default" },
		transitionDuration: motion.quick,
		transitionProperty: "background-color, color",
		// 按下有自己的样子，不要手机浏览器再叠一层灰。
		WebkitTapHighlightColor: "transparent",
	},
	md: {
		minHeight: control.md,
		paddingBlock: 0,
		paddingInline: "1.25rem",
		fontSize: text.md,
	},
	lg: {
		minHeight: control.lg,
		paddingBlock: 0,
		paddingInline: "1.75rem",
		fontSize: text.lg,
	},
	sm: {
		minHeight: control.sm,
		paddingBlock: 0,
		paddingInline: "0.875rem",
		fontSize: text.sm,
	},
	// 只放一个图标的圆形按钮。必须给 aria-label。
	iconMd: { width: control.md, height: control.md, paddingInline: 0 },
	iconSm: { width: control.sm, height: control.sm, paddingInline: 0 },
	// 墨色实心：一组里最多一个。
	// 不能用的时候换颜色，不降透明度：降透明度会让文字淡到读不清。
	solid: {
		backgroundColor: {
			default: color.text,
			[HOVER]: { default: null, [media.hover]: color.textHover },
			[ACTIVE]: color.textPressed,
			":disabled": color.hover,
			[BUSY]: color.hover,
		},
		color: { default: color.bg, ":disabled": color.muted, [BUSY]: color.muted },
	},
	// 没法撤销的操作，只用在确认框里。
	danger: {
		backgroundColor: {
			default: color.danger,
			[HOVER]: { default: null, [media.hover]: color.dangerHover },
			[ACTIVE]: color.dangerPressed,
			":disabled": color.hover,
			[BUSY]: color.hover,
		},
		color: {
			default: color.onDanger,
			":disabled": color.muted,
			[BUSY]: color.muted,
		},
	},
	soft: {
		backgroundColor: {
			default: color.hover,
			[HOVER]: { default: null, [media.hover]: color.active },
			[ACTIVE]: color.pressed,
		},
		color: {
			default: color.text,
			":disabled": color.muted,
			[BUSY]: color.muted,
		},
	},
	quiet: {
		backgroundColor: {
			default: "transparent",
			[HOVER]: { default: null, [media.hover]: color.hover },
			[ACTIVE]: color.active,
		},
		color: {
			default: color.text,
			":disabled": color.muted,
			[BUSY]: color.muted,
		},
	},
});

type Variant = "solid" | "danger" | "soft" | "quiet";
type Size = "lg" | "md" | "sm";

type Own = {
	// 强调程度：solid 是主操作，soft 是普通操作（浅灰底），quiet 是最不重要的（指针移上去才有底色）；danger 是没法撤销的操作。
	variant?: Variant;
	size?: Size;
	// 只有图标：圆形、没有文字内边距。
	icon?: boolean;
	// 调用处传入的布局样式（位置、尺寸、外边距），优先级高于变体。
	xstyle?: stylex.StyleXStyles;
};

type BusyProps = {
	// 它触发的事正在进行：看起来和禁用一样、点了没反应，但仍然可以聚焦。
	// 正在做的事用它，不用 disabled：按钮一禁用，按着它的键盘焦点就丢了，读屏器也找不到它了。
	busy?: boolean;
};

function shape(props: Own) {
	const size = props.size ?? "md";
	if (!props.icon) return styles[size];
	return size === "sm" ? styles.iconSm : styles.iconMd;
}

type ButtonProps = Omit<
	JSX.ButtonHTMLAttributes<HTMLButtonElement>,
	"class" | "style"
> &
	Own &
	BusyProps;

// 按钮。文字前后可以放一个 <Icon>；只有图标时加 `icon` 并给 aria-label。
// 正在进行的操作用 `busy`，真的不能用（条件不满足）才用 `disabled`。
export function Button(props: ButtonProps) {
	const rest = omit(
		props,
		"variant",
		"size",
		"icon",
		"xstyle",
		"busy",
		"onClick",
	);
	return (
		<button
			type="button"
			{...rest}
			aria-disabled={props.busy ? "true" : undefined}
			onClick={(event) => {
				if (props.busy) {
					// 忙着的提交按钮也不能提交表单。
					event.preventDefault();
					return;
				}
				const handler = props.onClick;
				if (typeof handler === "function") handler(event);
				else if (Array.isArray(handler)) handler[0](handler[1], event);
			}}
			{...stylex.attrs(
				base.forcedEdge,
				styles.base,
				base.focusRing,
				shape(props),
				styles[props.variant ?? "solid"],
				props.xstyle,
			)}
		/>
	);
}

type ButtonLinkProps = Omit<
	JSX.AnchorHTMLAttributes<HTMLAnchorElement>,
	"class" | "style"
> &
	Own;

// 外观是按钮、行为是链接：去往另一个页面的主要入口。
export function ButtonLink(props: ButtonLinkProps) {
	const rest = omit(props, "variant", "size", "icon", "xstyle");
	return (
		<a
			{...rest}
			{...stylex.attrs(
				base.forcedEdge,
				styles.base,
				base.focusRing,
				shape(props),
				styles[props.variant ?? "soft"],
				props.xstyle,
			)}
		/>
	);
}
