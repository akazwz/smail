import * as stylex from "@stylexjs/stylex";

import { color, radius, shadow } from "./tokens.stylex.ts";

// 多个组件共用的样式，和组件自己的样式并排使用：
// stylex.attrs(styles.item, base.focusRing)
export const base = stylex.create({
	// 所有可交互元素（包括链接）的键盘焦点环。
	focusRing: {
		outlineColor: color.focus,
		outlineOffset: "2px",
		outlineStyle: { default: "none", ":focus-visible": "solid" },
		outlineWidth: "2px",
	},
	// 对话框（Dialog、ConfirmDialog）的外壳。宽度由各自决定。
	// 布局写在里面的元素上：给 dialog 本身设 display 会让它关着也显示。
	dialog: {
		padding: 0,
		borderWidth: 0,
		borderRadius: radius.md,
		backgroundColor: color.raised,
		color: color.text,
		boxShadow: shadow.raised,
		"::backdrop": { backgroundColor: color.scrim },
	},
	// 只给读屏器读、不显示。
	visuallyHidden: {
		position: "absolute",
		width: "1px",
		height: "1px",
		overflow: "hidden",
		clipPath: "inset(50%)",
		whiteSpace: "nowrap",
	},
});
