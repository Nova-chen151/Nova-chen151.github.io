import React, { useEffect, useRef, useState } from 'react';
import { Sparkles, X, Send, SlidersHorizontal, BookOpen } from 'lucide-react';
import { ChatMessage, Language, LLMConfig, Publication } from '../types/academic';
import { publications } from '../data/publications';
import { getStrings } from '../data/uiStrings';
import { RichMessageText } from './ResearchAssistantSection';

interface AssistantDrawerProps {
  lang: Language;
  isOpen: boolean;
  onClose: () => void;
  messages: ChatMessage[];
  isThinking: boolean;
  focusedPaper: Publication | null;
  onClearFocusedPaper: () => void;
  onSendMessage: (text: string, paperId?: string) => void;
  onOpenSettings: () => void;
  onJumpToPaper: (paperId: string) => void;
}

export const AssistantDrawer: React.FC<AssistantDrawerProps> = ({
  lang,
  isOpen,
  onClose,
  messages,
  isThinking,
  focusedPaper,
  onClearFocusedPaper,
  onSendMessage,
  onOpenSettings,
  onJumpToPaper,
}) => {
  const t = getStrings(lang);
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [isOpen, messages, isThinking]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isThinking) return;
    onSendMessage(input.trim(), focusedPaper?.id);
    setInput('');
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex justify-end bg-slate-950/35 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-[440px] flex-col border-l border-[var(--theme-divider)] bg-[var(--page-bg)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[var(--theme-divider)] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--theme-color-surface)] text-[var(--theme-color)]">
              <Sparkles className="h-4.5 w-4.5" />
            </span>
            <div>
              <h3 className="text-[15.5px] font-semibold text-[var(--text-main)]">
                {t.assistant.aiDrawerTitle}
              </h3>
              <p className="text-[13px] text-[var(--text-muted)]">{t.assistant.aiDrawerSub}</p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={onOpenSettings}
              aria-label={t.assistant.aiSettings}
              className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--theme-color-surface)] hover:text-[var(--theme-color)]"
            >
              <SlidersHorizontal className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close assistant drawer"
              className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--theme-color-surface)] hover:text-[var(--text-main)]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {focusedPaper && (
          <div className="border-b border-[var(--theme-divider)] bg-[var(--theme-color-surface-soft)] px-5 py-3">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[var(--theme-color)]">
                <BookOpen className="h-3.5 w-3.5" />
                <span>
                  {focusedPaper.shortName} ({focusedPaper.venueShort})
                </span>
              </span>
              <button
                type="button"
                onClick={onClearFocusedPaper}
                aria-label="Clear focused paper"
                className="text-[var(--text-muted)] hover:text-[var(--text-main)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {focusedPaper.aiNotes.suggestedQuestions[lang].slice(0, 2).map((sq) => (
                <button
                  key={sq}
                  type="button"
                  onClick={() => onSendMessage(sq, focusedPaper.id)}
                  className="pill-btn rounded-full border border-[var(--theme-divider)] bg-[var(--page-bg)] px-3 py-1 text-left text-[12.5px] text-[var(--text-body)] hover:border-[var(--theme-color)] hover:text-[var(--theme-color)]"
                >
                  {sq}
                </button>
              ))}
            </div>
          </div>
        )}

        <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto p-5">
          {messages.map((msg) => {
            const isUser = msg.role === 'user';
            return (
              <div key={msg.id} className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
                <div
                  className={`max-w-[90%] rounded-2xl px-4 py-3 ${
                    isUser
                      ? 'bg-[var(--theme-color)] text-white dark:text-[#0e141b]'
                      : 'border border-[var(--theme-divider)] bg-[var(--theme-color-surface-soft)] text-[var(--text-body)]'
                  }`}
                >
                  {isUser ? (
                    <p className="text-[14.5px] leading-relaxed">{msg.content}</p>
                  ) : (
                    <RichMessageText content={msg.content} />
                  )}

                  {!isUser && msg.citedPaperIds && msg.citedPaperIds.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5 border-t border-[var(--theme-divider)] pt-2">
                      {msg.citedPaperIds.map((pid) => {
                        const p = publications.find((x) => x.id === pid);
                        if (!p) return null;
                        return (
                          <button
                            key={pid}
                            type="button"
                            onClick={() => {
                              onClose();
                              onJumpToPaper(pid);
                            }}
                            className="rounded-full bg-[var(--page-bg)] px-2.5 py-0.5 text-[12.5px] font-medium text-[var(--theme-color)] ring-1 ring-[var(--theme-color-pale)] hover:ring-[var(--theme-color)]"
                          >
                            {p.shortName}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {!isUser && msg.followUps && msg.followUps.length > 0 && !msg.isStreaming && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {msg.followUps.map((fu) => (
                      <button
                        key={fu}
                        type="button"
                        disabled={isThinking}
                        onClick={() => onSendMessage(fu, focusedPaper?.id)}
                        className="pill-btn rounded-full border border-[var(--theme-divider)] px-3 py-1 text-left text-[12.5px] text-[var(--text-body)] hover:border-[var(--theme-color)] hover:text-[var(--theme-color)]"
                      >
                        {fu}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 border-t border-[var(--theme-divider)] bg-[var(--theme-color-surface-soft)] p-4"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t.assistant.aiPlaceholder}
            className="flex-1 rounded-full border border-[var(--theme-divider)] bg-[var(--page-bg)] px-4 py-2 text-[14px] text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:border-[var(--theme-color)] focus:outline-none"
          />
          <button
            type="submit"
            disabled={!input.trim() || isThinking}
            aria-label="Send"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--theme-color)] text-white hover:bg-[var(--theme-color-hover)] disabled:opacity-45 dark:text-[#0e141b]"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
};

interface LLMSettingsModalProps {
  lang: Language;
  isOpen: boolean;
  config: LLMConfig;
  onClose: () => void;
  onSave: (next: LLMConfig) => void;
}

export const LLMSettingsModal: React.FC<LLMSettingsModalProps> = ({
  lang,
  isOpen,
  config,
  onClose,
  onSave,
}) => {
  const [draft, setDraft] = useState<LLMConfig>(config);

  useEffect(() => {
    setDraft(config);
  }, [config]);

  if (!isOpen) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-[var(--theme-divider)] bg-[var(--page-bg)] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h3 className="text-[17px] font-semibold text-[var(--text-main)]">
            {lang === 'zh' ? '学术助手引擎配置' : 'Research Assistant Settings'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close settings"
            className="rounded-lg p-1 text-[var(--text-muted)] hover:bg-[var(--theme-color-surface)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-2 text-[14px] leading-relaxed text-[var(--text-muted)]">
          {lang === 'zh'
            ? '默认使用纯本地学术知识库（零后端、零 API 费用）。你也可以按需接入任意 OpenAI 兼容接口（密钥仅保存于当前浏览器本地）。'
            : 'Runs 100% locally in your browser by default with zero API cost. Optionally configure any OpenAI-compatible endpoint (stored only in localStorage).'}
        </p>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setDraft((d) => ({ ...d, mode: 'offline' }))}
            className={`rounded-xl border px-3 py-2 text-[13.5px] font-medium ${
              draft.mode === 'offline'
                ? 'border-[var(--theme-color)] bg-[var(--theme-color-surface-strong)] text-[var(--theme-color)]'
                : 'border-[var(--theme-divider)] text-[var(--text-muted)]'
            }`}
          >
            {lang === 'zh' ? '本地知识库' : 'Local Knowledge'}
          </button>
          <button
            type="button"
            onClick={() => setDraft((d) => ({ ...d, mode: 'live' }))}
            className={`rounded-xl border px-3 py-2 text-[13.5px] font-medium ${
              draft.mode === 'live'
                ? 'border-[var(--theme-color)] bg-[var(--theme-color-surface-strong)] text-[var(--theme-color)]'
                : 'border-[var(--theme-divider)] text-[var(--text-muted)]'
            }`}
          >
            {lang === 'zh' ? '自定义 LLM API' : 'Live LLM API'}
          </button>
        </div>

        {draft.mode === 'live' && (
          <div className="mt-4 space-y-3">
            <div>
              <label className="mb-1 block text-[13px] font-medium text-[var(--text-body)]">
                Endpoint URL
              </label>
              <input
                type="text"
                value={draft.baseUrl}
                onChange={(e) => setDraft((d) => ({ ...d, baseUrl: e.target.value }))}
                className="w-full rounded-lg border border-[var(--theme-divider)] bg-[var(--theme-color-surface-soft)] px-3 py-2 font-mono text-[13px] text-[var(--text-main)]"
              />
            </div>
            <div>
              <label className="mb-1 block text-[13px] font-medium text-[var(--text-body)]">
                Model
              </label>
              <input
                type="text"
                value={draft.model}
                onChange={(e) => setDraft((d) => ({ ...d, model: e.target.value }))}
                className="w-full rounded-lg border border-[var(--theme-divider)] bg-[var(--theme-color-surface-soft)] px-3 py-2 font-mono text-[13px] text-[var(--text-main)]"
              />
            </div>
            <div>
              <label className="mb-1 block text-[13px] font-medium text-[var(--text-body)]">
                API Key
              </label>
              <input
                type="password"
                value={draft.apiKey}
                onChange={(e) => setDraft((d) => ({ ...d, apiKey: e.target.value }))}
                placeholder="sk-..."
                className="w-full rounded-lg border border-[var(--theme-divider)] bg-[var(--theme-color-surface-soft)] px-3 py-2 font-mono text-[13px] text-[var(--text-main)]"
              />
            </div>
          </div>
        )}

        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-[var(--theme-divider)] px-4 py-2 text-[13.5px] font-medium text-[var(--text-body)]"
          >
            {lang === 'zh' ? '取消' : 'Cancel'}
          </button>
          <button
            type="button"
            onClick={() => {
              onSave(draft);
              onClose();
            }}
            className="rounded-lg bg-[var(--theme-color)] px-4 py-2 text-[13.5px] font-medium text-white hover:bg-[var(--theme-color-hover)] dark:text-[#0e141b]"
          >
            {lang === 'zh' ? '保存' : 'Save'}
          </button>
        </div>
      </div>
    </div>
  );
};
