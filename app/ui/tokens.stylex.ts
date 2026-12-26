import * as stylex from "@stylexjs/stylex";

// 设计变量。组件只引用这里的变量，不写死颜色、间距、圆角；
// 换肤时用 stylex.createTheme() 覆盖其中一组即可。
//
// 视觉基调：安静的中性灰，主操作是墨色填充。层次靠表面的明度、字号和留白，
// 不靠边框和阴影。橙色只出现在标志里；其他有色相的颜色都有含义（成功、危险）。

// 样式里用到的媒体查询。
export const media = stylex.defineConsts({
	narrow: "@media (max-width: 640px)",
	// 放不下左右两栏的宽度：收件窗口一次只显示一栏。
	stacked: "@media (max-width: 860px)",
	// 能悬停的指针。触屏点完之后 :hover 会一直成立，所以悬停样式都写在它里面。
	hover: "@media (hover: hover)",
	// 用手指点的屏幕。
	coarse: "@media (pointer: coarse)",
	reducedMotion: "@media (prefers-reduced-motion: reduce)",
	// Windows 高对比度这类模式：底色会被系统去掉。
	forcedColors: "@media (forced-colors: active)",
});

// 字重只有三档：正文、要被找到的标签、标题。
export const weight = stylex.defineConsts({
	regular: 400,
	medium: 500,
	semibold: 600,
});

// 每个颜色是 light-dark(浅, 深)，跟随根元素的 color-scheme（见 global.css）。
// 注释里的数字是对比度，浅 / 深。文字要 4.5:1，焦点环和输入框边框要 3:1。
export const color = stylex.defineVars({
	// 页面的底，也是最适合读字的表面。
	bg: "light-dark(#ffffff, #161616)",
	// 凹下去的一块：邮箱窗口的外框、卡片。里面装的内容回到 bg。
	surface: "light-dark(#f2f2f2, #242424)",
	// 对话框。它四周有遮罩，不用再靠边框和页面分开。
	dialog: "light-dark(#ffffff, #2b2b2b)",
	scrim: "light-dark(rgb(20 20 20 / 0.4), rgb(0 0 0 / 0.6))",
	// 两级墨，没有第三级：要读的，和需要时才去找的。
	// text 在 bg 上 17.6 / 15.5；muted 在 bg 上 7.0 / 8.6，在 surface 上 6.3 / 7.4。
	text: "light-dark(#191919, #ededed)",
	muted: "light-dark(#595959, #b3b3b3)",
	// 墨色填充（主按钮）悬停和按下时的底色。上面的字用 bg。
	textHover: "light-dark(#383838, #ffffff)",
	textPressed: "light-dark(#4d4d4d, #bdbdbd)",
	// 中性的状态色是半透明的墨，叠在哪种表面上都成立。一档比一档深：悬停、按住、手指按下。
	hover: "light-dark(rgb(0 0 0 / 0.05), rgb(255 255 255 / 0.07))",
	active: "light-dark(rgb(0 0 0 / 0.09), rgb(255 255 255 / 0.11))",
	pressed: "light-dark(rgb(0 0 0 / 0.13), rgb(255 255 255 / 0.16))",
	// 输入框的边框：全站唯一的边框。它是找到输入框的唯一线索，和两边的底色要有 3:1。
	field: "light-dark(#808080, #7d7d7d)",
	// 只用在标志里（未读点、域名里的点）。它在浅色底上不到 3:1，不当文字和线条用。
	accent: "#ff5a1f",
	// 没法撤销的操作（确认框里的确认按钮），两种外观同一个红。上面的文字用 onDanger。
	danger: "#bf2e25",
	dangerHover: "#a3251d",
	dangerPressed: "#8c1f18",
	onDanger: "#ffffff",
	// “正在工作”的状态点。
	live: "light-dark(#2b9a66, #3dd68c)",
	// 表示成功的文字：在 bg 和 surface 上都有 4.5:1。
	liveText: "light-dark(#28612b, #9ccf94)",
	// 邮件正文的底：邮件自带的样式按白底设计，深色模式下也保持白色。
	paper: "#ffffff",
});

export const space = stylex.defineVars({
	xxs: "0.125rem",
	xs: "0.25rem",
	// 框的边到里面的控件或列表行，也是嵌套圆角加的那一份（见 radius.panel）。
	inset: "0.375rem",
	sm: "0.5rem",
	md: "0.75rem",
	lg: "1rem",
	xl: "1.5rem",
	xxl: "2.5rem",
	// 页面大区块之间的距离。
	section: { default: "5rem", [media.narrow]: "3.5rem" },
});

// 页面骨架：全站共用的内容宽度和左右留白，页眉、邮箱窗口、正文、页脚都靠它对齐。
export const frame = stylex.defineVars({
	width: "72rem",
	gutter: { default: "2.5rem", [media.narrow]: "1.25rem" },
});

// 控件的高度。按钮按它定尺寸，占位块也按它画，两边不会对不上。
// 触屏上都是 44px：手指需要这么大。
export const control = stylex.defineVars({
	sm: { default: "2rem", [media.coarse]: "2.75rem" },
	md: { default: "2.5rem", [media.coarse]: "2.75rem" },
	// 一页里最重要的那一个动作（首页的“生成地址”）。
	lg: "3.25rem",
});

// 圆角。单独站着的控件是胶囊（full）。框里装着小圆角的行时，外圆角 = 内圆角 + 内边距，
// 两条弧才同心：panel = row + space.inset。
export const radius = stylex.defineVars({
	xs: "0.375rem",
	row: "0.625rem",
	panel: "1rem",
	dialog: "1.375rem",
	full: "9999px",
});

export const text = stylex.defineVars({
	xs: "0.75rem",
	sm: { default: "0.8125rem", [media.coarse]: "0.875rem" },
	md: "0.9375rem",
	lg: "1.0625rem",
	xl: "1.25rem",
	// 首页各节的标题。
	heading: "clamp(1.375rem, 1.1rem + 1vw, 1.75rem)",
	// 页面主标题，随视口缩放。
	display: "clamp(1.875rem, 1.4rem + 2vw, 2.5rem)",
	// 首页那一句大标题。
	hero: "clamp(2.25rem, 1rem + 5vw, 4.5rem)",
});

export const font = stylex.defineVars({
	// 全站只用这一套系统字体。不要在这里点名中日韩字体：点了名，日语页面里的汉字
	// 会被排在前面的中文字体抢走。不点名时浏览器按页面的 lang 自己挑对应语言的字体。
	body: "system-ui, -apple-system, sans-serif",
});

// 时长。读者要求减少动态效果时是 0。
export const motion = stylex.defineVars({
	quick: { default: "110ms", [media.reducedMotion]: "0s" },
});
