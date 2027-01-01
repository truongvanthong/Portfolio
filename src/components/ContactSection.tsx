import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Globe,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { PROFILE } from "../data/portfolio";
import { MagneticButton } from "./MagneticButton";
import { SectionHeading } from "./SectionHeading";
import { SpotlightCard } from "./SpotlightCard";

interface ContactSectionProps {
  onCopy: (text: string, label: string) => void;
}

export function ContactSection({ onCopy }: ContactSectionProps) {
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopyClick = (key: string, value: string, label: string) => {
    onCopy(value, label);
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 1800);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setSubmitting(true);
    setStatus(null);

    try {
      const formData = new FormData(form);
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });
      const result = await response.json();

      if (response.ok && result.success) {
        setStatus({
          type: "success",
          text: "Cảm ơn bạn! Tin nhắn đã được gửi thành công. Mình sẽ phản hồi trong vòng 24 giờ.",
        });
        form.reset();
      } else {
        setStatus({
          type: "error",
          text: result.message || "Không thể gửi tin nhắn lúc này. Vui lòng thử lại sau.",
        });
      }
    } catch {
      setStatus({
        type: "error",
        text: `Lỗi kết nối mạng. Bạn có thể gửi email trực tiếp tới ${PROFILE.email}.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const cards = [
    {
      key: "email",
      title: "Email",
      value: PROFILE.email,
      href: `mailto:${PROFILE.email}`,
      copyValue: PROFILE.email,
      copyLabel: "email",
      icon: Mail,
    },
    {
      key: "phone",
      title: "Số điện thoại",
      value: PROFILE.phone,
      href: `tel:${PROFILE.phoneRaw}`,
      copyValue: PROFILE.phoneRaw,
      copyLabel: "số điện thoại",
      icon: Phone,
    },
    {
      key: "location",
      title: "Khu vực",
      value: PROFILE.location,
      icon: MapPin,
    },
    {
      key: "website",
      title: "Portfolio",
      value: "truongvanthong.is-a.dev/Portfolio",
      href: PROFILE.website,
      icon: Globe,
    },
  ];

  return (
    <section id="contact" className="relative py-22 sm:py-26">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="05 · Kết nối"
          title="Cùng xây dựng điều tuyệt vời"
          subtitle="Mình luôn sẵn sàng trao đổi về vị trí Data Engineer, Python Developer, AI/RAG Engineer hoặc các dự án hợp tác kỹ thuật."
        />

        {/* Contact Info Cards */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c, idx) => {
            const Icon = c.icon;
            const isCopied = copiedKey === c.key;
            return (
              <motion.div
                key={c.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <SpotlightCard className="h-full p-5">
                  <div className="flex items-start justify-between gap-2">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/12 text-indigo-600 dark:bg-indigo-500/20 dark:text-cyan-300">
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    {c.copyValue && (
                      <button
                        type="button"
                        onClick={() => handleCopyClick(c.key, c.copyValue!, c.copyLabel!)}
                        aria-label={`Sao chép ${c.copyLabel}`}
                        title={`Sao chép ${c.copyLabel}`}
                        className={`flex h-8 w-8 items-center justify-center rounded-lg border text-xs transition ${
                          isCopied
                            ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-500"
                            : "border-slate-200 bg-slate-50 text-slate-500 hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
                        }`}
                      >
                        {isCopied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                      </button>
                    )}
                  </div>
                  <div className="mt-3.5 font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {c.title}
                  </div>
                  <div className="mt-1 break-all text-sm font-semibold text-slate-900 dark:text-white">
                    {c.href ? (
                      <a
                        href={c.href}
                        target={c.href.startsWith("http") ? "_blank" : undefined}
                        rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="transition hover:text-indigo-600 dark:hover:text-cyan-400"
                      >
                        {c.value}
                      </a>
                    ) : (
                      c.value
                    )}
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>

        {/* Contact Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <SpotlightCard className="p-6 sm:p-8">
            <div className="mb-6">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Gửi tin nhắn trực tiếp
              </h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Thông tin sẽ gửi trực tiếp vào hộp thư của mình — phản hồi trung bình trong 24h.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <input type="hidden" name="access_key" value={PROFILE.web3FormsKey} />
              <input
                type="checkbox"
                name="botcheck"
                className="sr-only"
                tabIndex={-1}
                autoComplete="off"
              />

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold tracking-wide text-slate-700 uppercase dark:text-slate-300"
                  >
                    Họ và tên
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Nguyễn Văn A"
                    className="w-full rounded-xl border border-slate-300 bg-white/90 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/15 dark:border-slate-700/90 dark:bg-slate-950/70 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-cyan-400 dark:focus:ring-cyan-400/15"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold tracking-wide text-slate-700 uppercase dark:text-slate-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="recruiter@company.com"
                    className="w-full rounded-xl border border-slate-300 bg-white/90 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/15 dark:border-slate-700/90 dark:bg-slate-950/70 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-cyan-400 dark:focus:ring-cyan-400/15"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-semibold tracking-wide text-slate-700 uppercase dark:text-slate-300"
                >
                  Chủ đề
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  placeholder="Cơ hội hợp tác / Tuyển dụng Data & AI Engineer"
                  className="w-full rounded-xl border border-slate-300 bg-white/90 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/15 dark:border-slate-700/90 dark:bg-slate-950/70 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-cyan-400 dark:focus:ring-cyan-400/15"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold tracking-wide text-slate-700 uppercase dark:text-slate-300"
                >
                  Nội dung
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Nhập nội dung tin nhắn của bạn..."
                  className="w-full resize-y rounded-xl border border-slate-300 bg-white/90 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/15 dark:border-slate-700/90 dark:bg-slate-950/70 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-cyan-400 dark:focus:ring-cyan-400/15"
                />
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <MagneticButton
                  type="submit"
                  disabled={submitting}
                  className="btn-sheen inline-flex h-12 items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 px-6 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:brightness-110 disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Đang gửi...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Gửi tin nhắn</span>
                    </>
                  )}
                </MagneticButton>

                {status && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium ${
                      status.type === "success"
                        ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                        : "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300"
                    }`}
                  >
                    {status.type === "success" ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                    ) : (
                      <AlertCircle className="h-4 w-4 shrink-0" />
                    )}
                    <span>{status.text}</span>
                  </div>
                )}
              </div>
            </form>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
