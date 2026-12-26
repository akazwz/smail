import * as stylex from "@stylexjs/stylex";

import { Icon } from "#/ui/Icon.tsx";
import {
	color,
	media,
	radius,
	space,
	text,
	weight,
} from "#/ui/tokens.stylex.ts";

const arrive = stylex.keyframes({
	from: { opacity: 0, transform: "translateY(-0.75rem)" },
});

const styles = stylex.create({
	stage: {
		display: "grid",
		justifyItems: "center",
		alignContent: "start",
		gap: space.sm,
		width: "100%",
		marginBlockStart: space.lg,
		height: { default: "17rem", [media.narrow]: "14rem" },
		paddingBlockStart: { default: space.xxl, [media.narrow]: space.xl },
		paddingInline: space.lg,
		borderRadius: radius.panel,
		backgroundColor: color.surface,
		overflow: "clip",
	},
	card: {
		display: "grid",
		gridTemplateColumns: "auto minmax(0, 1fr) auto",
		alignItems: "center",
		gap: space.md,
		width: "min(100%, 32rem)",
		padding: space.lg,
		borderRadius: radius.panel,
		backgroundColor: color.bg,
	},
	// 刚到的那一封：从上面轻轻落下来，只动一次。
	fresh: {
		animationName: { default: arrive, [media.reducedMotion]: "none" },
		animationDuration: "500ms",
		animationTimingFunction: "cubic-bezier(0.2, 0.8, 0.2, 1)",
		animationFillMode: "backwards",
	},
	// 更早的邮件往下淡出。
	older: { opacity: 0.6 },
	oldest: { opacity: 0.3 },
	mark: {
		display: "grid",
		placeContent: "center",
		width: "2.5rem",
		height: "2.5rem",
		borderRadius: radius.full,
		backgroundColor: color.surface,
		color: color.muted,
	},
	markFresh: { backgroundColor: color.text, color: color.bg },
	lines: { display: "grid", gap: space.sm },
	line: {
		height: "0.5rem",
		borderRadius: radius.full,
		backgroundColor: color.active,
	},
	long: { width: "72%" },
	short: { width: "40%" },
	code: {
		fontSize: { default: "1.75rem", [media.narrow]: text.xl },
		fontWeight: weight.semibold,
		fontVariantNumeric: "tabular-nums",
		letterSpacing: "0.02em",
		lineHeight: 1,
	},
});

// 首屏下面的小画面：一封带验证码的邮件刚到，下面是更早的几封。
// 只是图，读屏器跳过；里面没有文字，不用翻译，也不放地址，免得被当成访客自己的抄走。
export function CodePreview() {
	return (
		<div aria-hidden="true" {...stylex.attrs(styles.stage)}>
			<div {...stylex.attrs(styles.card, styles.fresh)}>
				<span {...stylex.attrs(styles.mark, styles.markFresh)}>
					<Icon name="mail" size={18} />
				</span>
				<span {...stylex.attrs(styles.lines)}>
					<span {...stylex.attrs(styles.line, styles.short)} />
					<span {...stylex.attrs(styles.line, styles.long)} />
				</span>
				<span dir="ltr" {...stylex.attrs(styles.code)}>
					482 913
				</span>
			</div>
			<div {...stylex.attrs(styles.card, styles.older)}>
				<span {...stylex.attrs(styles.mark)} />
				<span {...stylex.attrs(styles.lines)}>
					<span {...stylex.attrs(styles.line, styles.short)} />
					<span {...stylex.attrs(styles.line, styles.long)} />
				</span>
			</div>
			<div {...stylex.attrs(styles.card, styles.oldest)}>
				<span {...stylex.attrs(styles.mark)} />
				<span {...stylex.attrs(styles.lines)}>
					<span {...stylex.attrs(styles.line, styles.short)} />
					<span {...stylex.attrs(styles.line, styles.long)} />
				</span>
			</div>
		</div>
	);
}
