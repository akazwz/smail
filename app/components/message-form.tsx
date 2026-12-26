import * as stylex from "@stylexjs/stylex";
import { createSignal, Show } from "solid-js";

import { sendMessage } from "#/api.ts";
import { useDictionary } from "#/i18n/dictionary.ts";
import { base } from "#/ui/base.ts";
import { Button } from "#/ui/Button.tsx";
import { Card } from "#/ui/Card.tsx";
import { Icon } from "#/ui/Icon.tsx";
import { StatusMessage } from "#/ui/StatusMessage.tsx";
import { TextField } from "#/ui/TextField.tsx";
import { space, text, weight } from "#/ui/tokens.stylex.ts";
import { useLocale } from "#/utils/locale.ts";
import { CONTACT_MAX_LENGTH, MESSAGE_MAX_LENGTH } from "#contract";

const styles = stylex.create({
	form: { display: "grid", gap: space.lg },
	title: {
		margin: 0,
		fontSize: text.lg,
		fontWeight: weight.semibold,
		lineHeight: 1.4,
	},
	footer: {
		display: "flex",
		flexWrap: "wrap",
		alignItems: "center",
		gap: space.md,
	},
});

type Status = "idle" | "sending" | "sent" | "too_many" | "failed";

// 联系页的留言表单：一段留言，外加一个选填的联系方式。留言存在数据库里，站长定期查看。
export function MessageForm() {
	const locale = useLocale();
	const { contact: copy } = useDictionary();
	const [message, setMessage] = createSignal("");
	const [contact, setContact] = createSignal("");
	// 陷阱字段：页面上看不见，人不会填；自动填表的机器人填了，Worker 就把这条留言丢掉。
	const [extra, setExtra] = createSignal("");
	const [status, setStatus] = createSignal<Status>("idle");

	const feedback = () => {
		switch (status()) {
			case "sent":
				return copy.sent;
			case "too_many":
				return copy.tooMany;
			case "failed":
				return copy.failed;
			default:
				return "";
		}
	};

	const submit = async (event: SubmitEvent) => {
		event.preventDefault();
		if (status() === "sending") {
			return;
		}
		// 只有空格也算没填。清掉之后交给浏览器：它会把焦点放回留言框，并说明这一项必填。
		if (message().trim() === "") {
			const form = event.currentTarget as HTMLFormElement;
			form.querySelector("textarea")!.value = "";
			setMessage("");
			form.reportValidity();
			return;
		}
		setStatus("sending");
		try {
			const outcome = await sendMessage({
				message: message(),
				contact: contact(),
				locale: locale(),
				extra: extra(),
			});
			if (outcome === "sent") {
				setMessage("");
				setContact("");
			}
			setStatus(outcome);
		} catch {
			setStatus("failed");
		}
	};

	return (
		<Card>
			<form onSubmit={submit} {...stylex.attrs(styles.form)}>
				<h2 {...stylex.attrs(styles.title)}>{copy.formTitle}</h2>
				<TextField
					multiline
					required
					label={copy.messageLabel}
					placeholder={copy.messagePlaceholder}
					maxLength={MESSAGE_MAX_LENGTH}
					value={message()}
					onInput={setMessage}
				/>
				<TextField
					label={copy.contactLabel}
					hint={copy.contactHint}
					maxLength={CONTACT_MAX_LENGTH}
					autocomplete="email"
					inputmode="email"
					value={contact()}
					onInput={setContact}
				/>
				<div aria-hidden="true" {...stylex.attrs(base.visuallyHidden)}>
					<label>
						Extra
						<input
							type="text"
							name="extra"
							tabindex="-1"
							autocomplete="off"
							value={extra()}
							onInput={(event) => setExtra(event.currentTarget.value)}
						/>
					</label>
				</div>
				<div {...stylex.attrs(styles.footer)}>
					{/* 留言没填也能点：点了由浏览器说明哪一项必填。禁用的按钮键盘够不着，也不说为什么。 */}
					<Button type="submit" busy={status() === "sending"}>
						<Show
							when={status() === "sent"}
							fallback={<Icon name="mail" size={16} />}
						>
							<Icon name="check" size={16} />
						</Show>
						{status() === "sending" ? copy.sending : copy.send}
					</Button>
					<StatusMessage tone={status() === "sent" ? "success" : "muted"}>
						{feedback()}
					</StatusMessage>
				</div>
			</form>
		</Card>
	);
}
