import type { JSX } from "@solidjs/web";
import * as stylex from "@stylexjs/stylex";
import { createUniqueId } from "solid-js";

import { base } from "./base.ts";
import { Button } from "./Button.tsx";
import { useModal } from "./modal.ts";
import { color, space, text, weight } from "./tokens.stylex.ts";

const styles = stylex.create({
	dialog: { width: "min(26rem, calc(100vw - 2rem))" },
	body: { display: "grid", gap: space.md, padding: space.xl },
	title: {
		margin: 0,
		fontSize: text.lg,
		fontWeight: weight.semibold,
		lineHeight: 1.4,
	},
	description: {
		margin: 0,
		color: color.muted,
		lineHeight: 1.6,
		overflowWrap: "anywhere",
	},
	actions: {
		display: "flex",
		flexWrap: "wrap",
		justifyContent: "flex-end",
		gap: space.sm,
		marginBlockStart: space.sm,
	},
});

// 做一件没法撤销的事之前问一句。标题是问题，`children` 说清后果，两个按钮：取消、确认。
// 取消排在前面，打开时焦点落在它上面——直接按回车不会误触发；按 Esc、点背景也是取消。
// `danger` 把确认按钮标成危险操作。可以撤销的操作不要用它，直接做就行。
export function ConfirmDialog(props: {
	open: boolean;
	title: string;
	confirmLabel: string;
	cancelLabel: string;
	danger?: boolean;
	onConfirm: () => void;
	onCancel: () => void;
	children: JSX.Element;
}) {
	const modal = useModal(
		() => props.open,
		() => props.onCancel(),
	);
	const titleId = createUniqueId();
	const descriptionId = createUniqueId();

	return (
		<dialog
			ref={modal.ref}
			role="alertdialog"
			aria-labelledby={titleId}
			aria-describedby={descriptionId}
			onPointerDown={modal.onPointerDown}
			onClick={modal.onClick}
			onClose={modal.onClose}
			{...stylex.attrs(base.forcedEdge, base.dialog, styles.dialog)}
		>
			<div {...stylex.attrs(styles.body)}>
				<h2 id={titleId} {...stylex.attrs(styles.title)}>
					{props.title}
				</h2>
				<p id={descriptionId} {...stylex.attrs(styles.description)}>
					{props.children}
				</p>
				<div {...stylex.attrs(styles.actions)}>
					<Button variant="soft" size="sm" onClick={() => props.onCancel()}>
						{props.cancelLabel}
					</Button>
					<Button
						variant={props.danger ? "danger" : "solid"}
						size="sm"
						onClick={() => props.onConfirm()}
					>
						{props.confirmLabel}
					</Button>
				</div>
			</div>
		</dialog>
	);
}
