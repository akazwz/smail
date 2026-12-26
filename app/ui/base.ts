import * as stylex from "@stylexjs/stylex";

import { color, media, radius } from "./tokens.stylex.ts";

// 多个组件共用的样式，和组件自己的样式并排使用：
// stylex.attrs(styles.item, base.focusRing)
export const base = stylex.create({
	// 所有可交互元素（包括链接）的键盘焦点环。墨色，和元素之间空出 2px，
	// 在墨色按钮外面也看得清。
	focusRing: {
		outlineColor: color.text,
		outlineOffset: "2px",
		outlineStyle: { default: "none", ":focus-visible": "solid" },
		outlineWidth: "2px",
	},
	// 画在里面的焦点环：元素贴着会裁切的容器边时用。
	focusRingInset: {
		outlineColor: color.text,
		outlineOffset: "-2px",
		outlineStyle: { default: "none", ":focus-visible": "solid" },
		outlineWidth: "2px",
	},
	// 靠底色区分的表面，在高对比度模式下底色会被去掉，这时用一条细边兜底。平时不占位置。
	forcedEdge: {
		borderWidth: { default: 0, [media.forcedColors]: "1px" },
		borderStyle: "solid",
		borderColor: "transparent",
	},
	// 对话框（Dialog、ConfirmDialog）的外壳。宽度由各自决定。
	// 布局写在里面的元素上：给 dialog 本身设 display 会让它关着也显示。
	dialog: {
		padding: 0,
		borderRadius: radius.dialog,
		backgroundColor: color.dialog,
		color: color.text,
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
