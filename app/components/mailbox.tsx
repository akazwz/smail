import type { JSX } from "@solidjs/web";
import * as stylex from "@stylexjs/stylex";
import {
	createEffect,
	createMemo,
	createSignal,
	onCleanup,
	onFlush,
	Show,
} from "solid-js";

import { CodePreview } from "#/components/code-preview.tsx";
import { EmailList, EmailListSkeleton } from "#/components/email-list.tsx";
import { EmailView } from "#/components/email-view.tsx";
import { type Locale, toIntlLocale } from "#/i18n/config.ts";
import { useDictionary } from "#/i18n/dictionary.ts";
import { base } from "#/ui/base.ts";
import { Button } from "#/ui/Button.tsx";
import { ConfirmDialog } from "#/ui/ConfirmDialog.tsx";
import { Dot } from "#/ui/Dot.tsx";
import { EmptyState } from "#/ui/EmptyState.tsx";
import { Icon } from "#/ui/Icon.tsx";
import { Skeleton } from "#/ui/Skeleton.tsx";
import {
	color,
	control,
	media,
	radius,
	space,
	text,
	weight,
} from "#/ui/tokens.stylex.ts";
import type { InboxController } from "#/utils/inbox.ts";
import { useLocale } from "#/utils/locale.ts";
import { fillTemplate } from "#/utils/template.ts";

const spin = stylex.keyframes({ to: { transform: "rotate(360deg)" } });

const styles = stylex.create({
	root: {
		display: "grid",
		gridTemplateColumns: "minmax(0, 1fr)",
		gap: space.md,
	},

	// 没有地址时的首屏：一句话、唯一的动作，下面一个小画面说明会发生什么。
	welcome: {
		display: "grid",
		gridTemplateColumns: "minmax(0, 1fr)",
		justifyItems: "center",
		gap: space.xl,
		paddingBlockStart: { default: "4rem", [media.narrow]: space.xl },
		textAlign: "center",
	},
	start: { marginBlockStart: space.sm },
	hint: {
		justifySelf: "center",
		margin: 0,
		maxWidth: "36rem",
		color: color.muted,
		fontSize: text.sm,
		lineHeight: 1.6,
		textAlign: "center",
		textWrap: "balance",
		wordBreak: "keep-all",
		overflowWrap: "anywhere",
	},

	// 有地址时的收件窗口：和上面的地址一起占满首屏。左栏是邮件列表，右栏是打开的邮件。
	// 高度只由屏幕决定：正在取、空收件箱、很多邮件、打开一封，窗口都一样高，内容在里面滚动。
	// 减掉的是页眉、地址栏和上下的留白。
	window: {
		display: "grid",
		gridTemplateColumns: {
			default: "22rem minmax(0, 1fr)",
			[media.stacked]: "minmax(0, 1fr)",
		},
		gridTemplateRows: "minmax(0, 1fr)",
		gap: space.inset,
		height: {
			default: "clamp(26rem, calc(100svh - 10.5rem), 52rem)",
			[media.stacked]: "clamp(24rem, calc(100svh - 13.5rem), 52rem)",
		},
		padding: space.inset,
		borderRadius: radius.panel,
		backgroundColor: color.surface,
	},
	// 窄屏上收件箱还是空的：标题行在上，说明在下。
	windowEmpty: {
		gridTemplateRows: {
			default: "minmax(0, 1fr)",
			[media.stacked]: "auto minmax(0, 1fr)",
		},
	},
	side: {
		display: "flex",
		flexDirection: "column",
		minWidth: 0,
		minHeight: 0,
	},
	// 右栏回到页面的底色，圆角和外框同心。
	pane: {
		display: "grid",
		gridTemplateColumns: "minmax(0, 1fr)",
		minWidth: 0,
		minHeight: 0,
		borderRadius: radius.row,
		backgroundColor: color.bg,
		overflow: "clip",
	},
	// 窄屏一次只显示一栏：看列表时没有右栏，看邮件时没有左栏。
	// 默认值要照原样重写一遍：写 null 会把前面的 display 清掉。
	sideAway: { display: { default: "flex", [media.stacked]: "none" } },
	paneAway: { display: { default: "grid", [media.stacked]: "none" } },

	// 地址是这一页的标题，直接放在页面上。复制紧跟着它，更换和删除在另一头，不容易点错。
	// 窄屏上地址独占一行，按钮在下面。
	bar: {
		display: "flex",
		flexDirection: { default: "row", [media.stacked]: "column" },
		alignItems: { default: "center", [media.stacked]: "stretch" },
		gap: { default: space.lg, [media.stacked]: space.md },
		paddingBlockStart: { default: space.lg, [media.stacked]: space.xs },
		paddingBlockEnd: space.xs,
	},
	// 地址的位置。窄屏上它是一个尺寸容器，里面那一行的字号按它的宽度算；宽屏一定放得下。
	slot: {
		containerType: { default: "normal", [media.stacked]: "inline-size" },
		minWidth: 0,
	},
	// 地址这一行。字号跟着可用宽度缩放，保证地址排成一行不折行——折行会让地址栏变高，
	// 而占位块只有一行，刷新时下面的内容就会跳一下。
	// 19 是量出来的：新生成的地址最宽约 18em（见 worker/src/address.ts 里对名字长度的限制）。
	// 里面放的是地址、提示语还是占位块，这一行都一样高。
	line: {
		display: "flex",
		alignItems: "center",
		minWidth: 0,
		// 取整到像素：不取整时，空着的行和有字的行会差不到 1px，页面高度跟着差 1px。
		minHeight: "round(up, 1.3em, 1px)",
		fontSize: {
			default: text.xl,
			[media.stacked]: "clamp(0.8125rem, calc(100cqi / 19), 1.25rem)",
		},
	},
	address: {
		minWidth: 0,
		margin: 0,
		fontWeight: weight.semibold,
		letterSpacing: "-0.01em",
		lineHeight: 1.3,
		// 早先生成的地址可能更长，实在放不下才折行。
		overflowWrap: "anywhere",
		userSelect: "all",
	},
	domain: { color: color.muted },
	placeholder: {
		minWidth: 0,
		margin: 0,
		overflow: "hidden",
		color: color.muted,
		fontSize: "min(0.9375rem, 1em)",
		lineHeight: 1.3,
		textOverflow: "ellipsis",
		whiteSpace: "nowrap",
	},
	actions: {
		display: "flex",
		alignItems: "center",
		flexGrow: 1,
		gap: space.xs,
		minHeight: control.sm,
	},
	copy: { marginInlineEnd: "auto" },
	ghostAddress: { width: "13em", maxWidth: "100%", height: "0.8em" },
	ghostCopy: { width: "5.25rem", height: control.sm, marginInlineEnd: "auto" },
	ghostIcon: { width: control.sm, height: control.sm },
	toolbar: {
		display: "flex",
		alignItems: "center",
		justifyContent: "space-between",
		gap: space.md,
		minHeight: control.md,
		paddingInlineStart: space.md,
		paddingInlineEnd: space.xs,
	},
	heading: {
		display: "flex",
		alignItems: "center",
		gap: space.sm,
		minWidth: 0,
	},
	// 标题不折行，放不下就省略：折成两行会让这一行变高。
	title: {
		minWidth: 0,
		margin: 0,
		overflow: "hidden",
		color: color.muted,
		fontSize: text.sm,
		fontWeight: weight.medium,
		textOverflow: "ellipsis",
		whiteSpace: "nowrap",
	},
	tools: {
		display: "flex",
		flexShrink: 0,
		alignItems: "center",
		gap: space.xs,
	},
	time: {
		color: color.muted,
		fontSize: text.sm,
		fontVariantNumeric: "tabular-nums",
		whiteSpace: "nowrap",
	},
	list: { flexGrow: 1, minHeight: 0, overflowY: "auto" },
	ghostList: { flexGrow: 1, minHeight: 0, overflow: "hidden" },
	still: { display: "grid" },
	spinning: {
		animationName: { default: spin, [media.reducedMotion]: "none" },
		animationDuration: "800ms",
		animationIterationCount: "infinite",
		animationTimingFunction: "linear",
	},
	// 操作没成功时的一句话。浮在屏幕顶上、不占位置，页面不会因为它跳。
	notice: {
		position: "fixed",
		insetBlockStart: space.lg,
		insetInline: space.lg,
		zIndex: 1,
		width: "fit-content",
		maxWidth: `calc(100% - 2 * ${space.lg})`,
		marginBlock: 0,
		marginInline: "auto",
		paddingBlock: space.sm,
		paddingInline: space.lg,
		borderRadius: radius.full,
		backgroundColor: color.text,
		color: color.bg,
		fontSize: text.sm,
		lineHeight: 1.4,
		textAlign: "center",
	},
});

// 把焦点交给一个刚换上来的按钮。原来按着的按钮被换掉时焦点会落回页面开头，
// 键盘和读屏用户就不知道自己在哪了。在换按钮的那次更新里直接调用：这时新按钮已经
// 在页面上，旧按钮可能还没移走。焦点还在邮箱里，或者已经掉回页面开头时才移；
// 用户已经把焦点移到别处就不动。
function focusReplacement(
	area: HTMLElement | undefined,
	target: HTMLElement | undefined,
) {
	const active = document.activeElement;
	if (
		!active ||
		active === document.body ||
		!active.isConnected ||
		area?.contains(active)
	) {
		target?.focus();
	}
}

// 读屏器播报的间隔：同一句话要再读一遍时，先清空、隔一会儿再放回去。
const ANNOUNCE_DELAY_MS = 100;

function formatRefreshTime(timestamp: number, locale: Locale): string {
	// 访客自己的时区。收件箱只在浏览器里取，没有“服务端渲染的时间和浏览器对不上”的问题。
	return new Date(timestamp).toLocaleTimeString(toIntlLocale(locale), {
		hour: "2-digit",
		minute: "2-digit",
	});
}

// 首页的主角。没有地址时是一块首屏（`children` 是标题和介绍，下面是“生成地址”）；
// 有地址时换成收件窗口，占满首屏。状态和操作都来自 `inbox`（见 app/utils/inbox.ts）。
//
// 首页是同一份静态 HTML，里面是“没有地址”的样子。已有地址的访客在收件箱取回之前看到的
// 是占位的窗口：带 data-guest 的是首屏，带 data-pending 的是占位窗口，
// 两者由 <html> 上的 data-inbox 二选一（见 global.css）。
// 占位窗口和真正的窗口一样大，拿到收件箱时页面不会跳。
export function Mailbox(props: {
	inbox: InboxController;
	// 有地址时页面标题不显示，只给读屏器。
	title: string;
	children: JSX.Element;
}) {
	const locale = useLocale();
	const { home: copy, common } = useDictionary();
	const [copied, setCopied] = createSignal(false);
	// 正在等用户确认的那个不可撤销的操作。
	const [confirming, setConfirming] = createSignal<"replace" | "delete" | null>(
		null,
	);

	const { inbox, address, live, refreshing, pending, failed } = props.inbox;
	const busy = () => pending() !== null;
	// 没取到不等于没有地址：这时也是窗口，只给重试，不给“生成”，免得把原来的地址顶掉。
	const windowed = () => Boolean(address()) || inbox().status === "failed";
	let root: HTMLElement | undefined;
	let copyButton: HTMLButtonElement | undefined;
	let generateButton: HTMLButtonElement | undefined;

	// 只给读屏器听的一句话（“已复制”“新邮件：2 封”）。看得见的界面已经说明了这些。
	const [announcement, setAnnouncement] = createSignal("");
	let announceTimer: ReturnType<typeof setTimeout> | undefined;
	const announce = (message: string) => {
		setAnnouncement("");
		clearTimeout(announceTimer);
		announceTimer = setTimeout(
			() => setAnnouncement(message),
			ANNOUNCE_DELAY_MS,
		);
	};
	onCleanup(() => clearTimeout(announceTimer));

	// 同一个地址下多出来的邮件就是新到的。第一次取到、换了地址时不算。
	// 等验证码的人不用反复去读列表。
	createEffect(
		() => ({
			address: address(),
			ids: inbox().emails.map((email) => email.id),
		}),
		(current, previous) => {
			if (!current.address || previous?.address !== current.address) return;
			const seen = new Set(previous.ids);
			const count = current.ids.filter((id) => !seen.has(id)).length;
			if (count > 0) {
				announce(fillTemplate(copy.newEmails, { count: String(count) }));
			}
		},
	);

	const copyAddress = async (value: string) => {
		try {
			await navigator.clipboard.writeText(value);
			setCopied(true);
			announce(copy.copied);
			setTimeout(() => setCopied(false), 1500);
		} catch {
			// 剪贴板不可用时地址本身仍然可以手动选中
		}
	};

	// 生成、删除地址会把按着的按钮整个换掉：地址真的变了（新按钮已经换上）之后，
	// 把焦点交给新按钮。没成功时地址不变，按钮还在，焦点也还在它上面。
	let focusAfterChange: (() => HTMLElement | undefined) | null = null;
	// effect 不比较新旧值，收件箱每重算一次都会跑；包一层 memo，地址真的变了才往下走。
	const currentAddress = createMemo(address);
	createEffect(currentAddress, () => {
		const target = focusAfterChange;
		focusAfterChange = null;
		if (target) focusReplacement(root, target());
	});
	const expectChange = async (
		run: () => Promise<boolean>,
		target: () => HTMLElement | undefined,
	) => {
		focusAfterChange = target;
		if (!(await run())) focusAfterChange = null;
	};

	const confirm = () => {
		const intent = confirming();
		// 确认框马上关：不跟着下面的操作一起等到请求结束。它一关，焦点就回到打开它的按钮上。
		onFlush(() => setConfirming(null));
		if (intent === "replace") {
			// 更换按钮还在原处，确认框关上时焦点就回到它上面了。
			void props.inbox.replace();
		} else if (intent === "delete") {
			void expectChange(props.inbox.remove, () => generateButton);
		}
	};

	// 打开的是哪一封。那封不在收件箱里了（换了、删了地址）就等于没打开。
	const [picked, setPicked] = createSignal<string>();
	const selected = createMemo(() =>
		inbox().emails.find((email) => email.id === picked()),
	);
	const selectedId = createMemo(() => selected()?.id);
	const hasEmails = createMemo(() => inbox().emails.length > 0);
	const reading = createMemo(() => selectedId() !== undefined);
	// 有邮件但没打开哪一封：右栏只有一句提示，窄屏上不显示。
	const browsing = createMemo(() => hasEmails() && !reading());
	// 打开时焦点放到邮件标题上，关上时还给列表里的那一行。
	createEffect(selectedId, (current, previous) => {
		const target = current
			? "[data-reader-title]"
			: previous && `[data-email="${previous}"]`;
		if (!target) return;
		root?.querySelector<HTMLElement>(target)?.focus({ preventScroll: true });
	});

	return (
		<section
			ref={(node) => {
				root = node;
			}}
			{...stylex.attrs(styles.root)}
		>
			<Show
				when={windowed()}
				fallback={
					<>
						<div data-guest="" {...stylex.attrs(styles.welcome)}>
							{props.children}
							<Button
								ref={(node: HTMLButtonElement) => {
									generateButton = node;
								}}
								size="lg"
								busy={busy()}
								xstyle={styles.start}
								onClick={() =>
									void expectChange(props.inbox.generate, () => copyButton)
								}
							>
								<Icon name="plus" size={18} />
								{pending() === "generate"
									? copy.generating
									: copy.generateAddress}
							</Button>
							<p {...stylex.attrs(styles.hint)}>{copy.safetyHint}</p>
							<CodePreview />
						</div>
						<MailboxSkeleton
							heading={props.title}
							title={copy.inboxTitle}
							hint={copy.safetyHint}
						/>
					</>
				}
			>
				<h1 {...stylex.attrs(base.visuallyHidden)}>{props.title}</h1>
				<div {...stylex.attrs(styles.bar)}>
					<div {...stylex.attrs(styles.slot)}>
						<div {...stylex.attrs(styles.line)}>
							<Show
								when={address()}
								fallback={
									<p {...stylex.attrs(styles.placeholder)}>
										{copy.loadFailedTitle}
									</p>
								}
							>
								{(current) => (
									<p {...stylex.attrs(styles.address)}>
										{current().slice(0, current().lastIndexOf("@"))}
										<span {...stylex.attrs(styles.domain)}>
											{current().slice(current().lastIndexOf("@"))}
										</span>
									</p>
								)}
							</Show>
						</div>
					</div>
					<div {...stylex.attrs(styles.actions)}>
						<Show when={address()}>
							{(current) => (
								<>
									<Button
										ref={(node: HTMLButtonElement) => {
											copyButton = node;
										}}
										size="sm"
										xstyle={styles.copy}
										onClick={() => copyAddress(current())}
									>
										<Icon name={copied() ? "check" : "copy"} size={14} />
										{copied() ? copy.copied : copy.copy}
									</Button>
									{/* 换地址和删地址都没法撤销：先问一句，确认了才做。 */}
									<Button
										variant="soft"
										size="sm"
										icon
										aria-label={copy.replaceAddress}
										title={copy.replaceAddress}
										busy={busy()}
										onClick={() => setConfirming("replace")}
									>
										<Icon name="shuffle" size={16} />
									</Button>
									<Button
										variant="soft"
										size="sm"
										icon
										aria-label={copy.deleteAddress}
										title={copy.deleteAddress}
										busy={busy()}
										onClick={() => setConfirming("delete")}
									>
										<Icon name="trash" size={16} />
									</Button>
								</>
							)}
						</Show>
					</div>
				</div>
				<div
					onKeyDown={(event) => {
						if (event.key === "Escape") setPicked(undefined);
					}}
					{...stylex.attrs(
						base.forcedEdge,
						styles.window,
						!hasEmails() && styles.windowEmpty,
					)}
				>
					<div {...stylex.attrs(styles.side, reading() && styles.sideAway)}>
						<div {...stylex.attrs(styles.toolbar)}>
							<div {...stylex.attrs(styles.heading)}>
								<h2 {...stylex.attrs(styles.title)}>{copy.inboxTitle}</h2>
								<Show when={live() !== "pending"}>
									<Dot
										tone={live() === "live" ? "live" : "off"}
										label={live() === "live" ? copy.liveOn : copy.liveOff}
									/>
								</Show>
							</div>
							<Show when={address()}>
								<div {...stylex.attrs(styles.tools)}>
									<span {...stylex.attrs(styles.time)}>
										{formatRefreshTime(inbox().renderedAt, locale())}
									</span>
									<Button
										variant="quiet"
										size="sm"
										icon
										aria-label={
											refreshing() ? copy.refreshingInbox : copy.refreshInbox
										}
										title={copy.refreshInbox}
										busy={refreshing()}
										onClick={() => props.inbox.refresh()}
									>
										<span
											{...stylex.attrs(
												styles.still,
												refreshing() && styles.spinning,
											)}
										>
											<Icon name="refresh" size={16} />
										</span>
									</Button>
								</div>
							</Show>
						</div>
						<Show when={hasEmails()}>
							<div {...stylex.attrs(styles.list)}>
								<EmailList
									emails={inbox().emails}
									locale={locale()}
									now={inbox().renderedAt}
									current={selectedId()}
									onOpen={setPicked}
								/>
							</div>
						</Show>
					</div>
					<div {...stylex.attrs(styles.pane, browsing() && styles.paneAway)}>
						{/* 换一封就整个重来：不能让上一封的正文留在下一封的标题下面。 */}
						<Show
							when={selectedId()}
							keyed
							fallback={
								<Show
									when={address()}
									fallback={
										<EmptyState
											icon="inbox"
											action={
												<Button
													variant="soft"
													size="sm"
													busy={refreshing()}
													onClick={() => props.inbox.refresh()}
												>
													<Icon name="refresh" size={14} />
													{refreshing()
														? copy.refreshingInbox
														: copy.refreshInbox}
												</Button>
											}
										>
											{copy.loadFailedDescription}
										</EmptyState>
									}
								>
									<Show
										when={hasEmails()}
										fallback={
											<EmptyState icon="inbox" title={copy.emptyInboxTitle}>
												{copy.emptyInboxDescription}
											</EmptyState>
										}
									>
										<EmptyState icon="mail">{copy.modal.title}</EmptyState>
									</Show>
								</Show>
							}
						>
							<Show when={selected()}>
								{(email) => (
									<EmailView
										email={email()}
										onClose={() => setPicked(undefined)}
									/>
								)}
							</Show>
						</Show>
					</div>
				</div>
				<p {...stylex.attrs(styles.hint)}>{copy.safetyHint}</p>
			</Show>

			<div role="status" aria-live="polite">
				<Show when={failed()}>
					<p {...stylex.attrs(styles.notice)}>{copy.actionFailed}</p>
				</Show>
			</div>
			<div role="status" {...stylex.attrs(base.visuallyHidden)}>
				{announcement()}
			</div>

			<ConfirmDialog
				open={confirming() !== null}
				title={
					confirming() === "delete"
						? copy.deleteConfirmTitle
						: copy.replaceConfirmTitle
				}
				confirmLabel={
					confirming() === "delete" ? copy.deleteAddress : copy.replaceAddress
				}
				cancelLabel={common.cancel}
				danger
				onCancel={() => setConfirming(null)}
				onConfirm={confirm}
			>
				{fillTemplate(copy.confirmBody, { address: address() ?? "" })}
			</ConfirmDialog>
		</section>
	);
}

// 收件箱还没取回来时的窗口：和真正的窗口同一套结构和尺寸，下面的提示也一样。
// 静态 HTML 里已经有一个 h1（首屏的标题），这里用 role 给读屏器一个等价的标题。
function MailboxSkeleton(props: {
	heading: string;
	title: string;
	hint: string;
}) {
	return (
		<div data-pending="" {...stylex.attrs(styles.root)}>
			<div role="heading" aria-level="1" {...stylex.attrs(base.visuallyHidden)}>
				{props.heading}
			</div>
			<div {...stylex.attrs(styles.bar)}>
				<div {...stylex.attrs(styles.slot)}>
					<div {...stylex.attrs(styles.line)}>
						<Skeleton xstyle={styles.ghostAddress} />
					</div>
				</div>
				<div {...stylex.attrs(styles.actions)}>
					<Skeleton shape="round" xstyle={styles.ghostCopy} />
					<Skeleton shape="round" xstyle={styles.ghostIcon} />
					<Skeleton shape="round" xstyle={styles.ghostIcon} />
				</div>
			</div>
			<div {...stylex.attrs(base.forcedEdge, styles.window)}>
				<div {...stylex.attrs(styles.side)}>
					<div {...stylex.attrs(styles.toolbar)}>
						<span {...stylex.attrs(styles.title)}>{props.title}</span>
					</div>
					<div {...stylex.attrs(styles.ghostList)}>
						<EmailListSkeleton />
					</div>
				</div>
				<div {...stylex.attrs(styles.pane, styles.paneAway)} />
			</div>
			<p {...stylex.attrs(styles.hint)}>{props.hint}</p>
		</div>
	);
}
