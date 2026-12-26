import type { JSX } from "@solidjs/web";
import * as stylex from "@stylexjs/stylex";
import { createUniqueId } from "solid-js";

import { base } from "./base.ts";
import { Button } from "./Button.tsx";
import { Icon } from "./Icon.tsx";
import { useModal } from "./modal.ts";
import { space, text, weight } from "./tokens.stylex.ts";

const styles = stylex.create({
	dialog: {
		width: "min(46rem, calc(100vw - 2rem))",
		maxHeight: "calc(100dvh - 2rem)",
	},
	body: {
		display: "grid",
		gridTemplateRows: "auto minmax(0, 1fr)",
		maxHeight: "calc(100dvh - 2rem)",
	},
	header: {
		display: "flex",
		alignItems: "center",
		justifyContent: "space-between",
		gap: space.md,
		paddingBlockStart: space.lg,
		paddingInlineStart: space.xl,
		paddingInlineEnd: space.lg,
	},
	title: {
		margin: 0,
		minWidth: 0,
		fontSize: text.lg,
		fontWeight: weight.semibold,
		lineHeight: 1.4,
		overflowWrap: "anywhere",
	},
	content: {
		display: "grid",
		gap: space.lg,
		paddingBlockStart: space.md,
		paddingBlockEnd: space.lg,
		paddingInline: space.lg,
		overflowY: "auto",
	},
});

// 基于原生 <dialog> 的模态框：焦点锁定、背景不可操作、关闭后恢复焦点都由浏览器负责。
// 点背景、按 Esc、点右上角都会关闭；用来看一份内容，不用来做必须回答的确认。
export function Dialog(props: {
	open: boolean;
	title: string;
	closeLabel: string;
	onClose: () => void;
	children: JSX.Element;
}) {
	const modal = useModal(
		() => props.open,
		() => props.onClose(),
	);
	const titleId = createUniqueId();

	return (
		<dialog
			ref={modal.ref}
			aria-labelledby={titleId}
			onPointerDown={modal.onPointerDown}
			onClick={modal.onClick}
			onClose={modal.onClose}
			{...stylex.attrs(base.forcedEdge, base.dialog, styles.dialog)}
		>
			<div {...stylex.attrs(styles.body)}>
				<div {...stylex.attrs(styles.header)}>
					<h2 id={titleId} {...stylex.attrs(styles.title)}>
						{props.title}
					</h2>
					<Button
						variant="quiet"
						size="sm"
						icon
						aria-label={props.closeLabel}
						onClick={() => props.onClose()}
					>
						<Icon name="close" size={16} />
					</Button>
				</div>
				<div {...stylex.attrs(styles.content)}>{props.children}</div>
			</div>
		</dialog>
	);
}
