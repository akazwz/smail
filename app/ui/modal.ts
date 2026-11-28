import { createEffect } from "solid-js";

/**
 * 原生 <dialog> 的模态行为，Dialog 和 ConfirmDialog 共用：`open` 变了就打开或关上；
 * 点背景、按 Esc 都调用 `onDismiss`。焦点锁定、背景不可操作、关闭后把焦点还给打开它的
 * 按钮，都由浏览器负责。返回的几项原样放到 <dialog> 上。
 */
export function useModal(open: () => boolean, onDismiss: () => void) {
	let element: HTMLDialogElement | undefined;
	// 这次按下是否始于背景。从对话框里开始拖选文字、在背景上松开，也会触发 dialog 的 click，
	// 那不算点背景。
	let pressedBackdrop = false;

	createEffect(open, (isOpen) => {
		if (!element) return;
		if (isOpen && !element.open) element.showModal();
		else if (!isOpen && element.open) element.close();
	});

	return {
		ref: (node: HTMLDialogElement) => {
			element = node;
		},
		onPointerDown: (event: PointerEvent) => {
			pressedBackdrop = event.target === element;
		},
		onClick: (event: MouseEvent) => {
			// 对话框的盒子被里面的内容填满，落在 dialog 元素本身上的点击就是点在背景上。
			if (event.target === element && pressedBackdrop) onDismiss();
			pressedBackdrop = false;
		},
		onClose: () => {
			// Esc 关闭：浏览器已经关了，只需告诉调用方。
			if (open()) onDismiss();
		},
	};
}
