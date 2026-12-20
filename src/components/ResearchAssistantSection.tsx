import React, { useEffect, useRef, useState } from 'react';
import {
  Sparkles,
  Send,
  Mail,
  SlidersHorizontal,
  RotateCcw,
  BookOpen,
} from 'lucide-react';
import { ChatMessage, Language, LLMConfig } from '../types/academic';
import { publications } from '../data/publications';
import { profile } from '../data/profile';
import { getStrings } from '../data/uiStrings';

interface ResearchAssistantSectionProps {
  lang: Language;
  messages: ChatMessage[];
  isThinking: boolean;
  llmConfig: LLMConfig;
  onSendMessage: (text: string) => void;
  onResetChat: () => void;
  onOpenSettings: () => void;
  onJumpToPaper: (paperId: string) => void;
}

export const RichMessageText: React.FC<{ content: string }> = ({ content }) => {
  const blocks = content.split(/(```[\s\S]*?```)/g);
  return (
    <div className="space-y-2 text-[14.5px] leading-relaxed">
      {blocks.map((block, i) => {
        if (block.startsWith('```') && block.endsWith('```')) {
          const code = block.replace(/^```[a-zA-Z]*\n?/, '').replace(/\n?```$/, '');
          return (
            <pre
              key={i}
              className="overflow-x-auto rounded-lg border border-[var(--theme-divider)] bg-[var(--theme-color-surface)] p-3 font-mono text-[13px] text-[var(--text-main)]"
            >
              {code}
            </pre>
          );
        }
        return (
          <div key={i} className="space-y-1.5">
            {block
              .split('\n')
              .filter((line) => line.trim() !== '')
              .map((line, j) => (
                <p key={j}>{formatInline(line)}</p>
              ))}
          </div>
        );
      })}
    </div>
  );
};

function formatInline(line: string): React.ReactNode[] {
  const parts = line.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-[var(--text-main)]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return (
        <em key={idx} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={idx}
          className="rounded bg-[var(--theme-color-surface-strong)] px-1.5 py-0.5 font-mono text-[13px] text-[var(--theme-color)]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export const ResearchAssistantSection: React.FC<ResearchAssistantSectionProps> = ({
  lang,
  messages,
  isThinking,
  llmConfig,
  onSendMessage,
  onResetChat,
  onOpenSettings,
  onJumpToPaper,
}) => {
  const t = getStrings(lang);
  const [chatInput, setChatInput] = useState('');
  const chatScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [messages, isThinking]);

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || isThinking) return;
    onSendMessage(chatInput.trim());
    setChatInput('');
  };

  return (
    <section id="assistant" className="mt-14 scroll-mt-24">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="section-heading">{t.sections.assistant}</h2>
          <p className="mt-1.5 text-[14.5px] leading-relaxed text-[var(--text-muted)]">
            {t.assistant.subtitle}{' '}
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-1 font-medium text-[var(--theme-color)] underline-offset-4 hover:underline"
            >
              <Mail className="h-3.5 w-3.5" />
              {profile.email}
            </a>
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenSettings}
            className="pill-btn inline-flex items-center gap-1.5 rounded-full border border-[var(--theme-divider)] bg-[var(--page-bg)] px-3 py-1 text-[13px] font-medium text-[var(--text-muted)] hover:border-[var(--theme-color)] hover:text-[var(--theme-color)]"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>{t.assistant.aiSettings}</span>
          </button>
          <button
            type="button"
            onClick={onResetChat}
            className="pill-btn inline-flex items-center gap-1.5 rounded-full border border-[var(--theme-divider)] bg-[var(--page-bg)] px-3 py-1 text-[13px] font-medium text-[var(--text-muted)] hover:border-[var(--theme-color)] hover:text-[var(--theme-color)]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{t.assistant.aiReset}</span>
          </button>
        </div>
      </div>

      {/* Focused Research Assistant Card */}
      <div className="overflow-hidden rounded-2xl border border-[var(--theme-divider)] bg-[var(--page-bg)] shadow-[0_2px_12px_rgba(24,24,24,0.03)]">
        {/* Status Bar */}
        <div className="flex items-center gap-2 border-b border-[var(--theme-divider)] bg-[var(--theme-color-surface-soft)] px-4 py-2.5">
          <Sparkles className="h-3.5 w-3.5 text-[var(--theme-color)]" />
          <span className="font-mono text-[12px] text-[var(--text-muted)]">
            {llmConfig.mode === 'live'
              ? t.assistant.aiEngineLive
              : t.assistant.aiEngineOffline}{' '}
            · SIM-CDPT · DriveAudit · VAST-Sim · OnSite
          </span>
        </div>

        {/* Messages */}
        <div ref={chatScrollRef} className="max-h-[380px] min-h-[260px] space-y-4 overflow-y-auto p-5">
          {messages.map((msg) => {
            const isUser = msg.role === 'user';
            return (
              <div key={msg.id} className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
                <div
                  className={`max-w-[88%] rounded-2xl px-4 py-3 ${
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
                    <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[var(--theme-divider)] pt-2.5">
                      {msg.citedPaperIds.map((pid) => {
                        const p = publications.find((x) => x.id === pid);
                        if (!p) return null;
                        return (
                          <button
                            key={pid}
                            type="button"
                            onClick={() => onJumpToPaper(pid)}
                            className="pill-btn inline-flex items-center gap-1 rounded-full bg-[var(--page-bg)] px-2.5 py-0.5 text-[12.5px] font-medium text-[var(--theme-color)] ring-1 ring-[var(--theme-color-pale)] hover:ring-[var(--theme-color)]"
                          >
                            <BookOpen className="h-3 w-3" />
                            <span>{p.shortName}</span>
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
                        onClick={() => onSendMessage(fu)}
                        className="pill-btn rounded-full border border-[var(--theme-divider)] bg-[var(--page-bg)] px-3 py-1 text-[13px] text-[var(--text-body)] hover:border-[var(--theme-color)] hover:text-[var(--theme-color)]"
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

        {/* Input */}
        <form
          onSubmit={handleChatSubmit}
          className="flex items-center gap-2 border-t border-[var(--theme-divider)] bg-[var(--theme-color-surface-soft)] p-3.5"
        >
          <input
            type="text"
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            placeholder={t.assistant.aiPlaceholder}
            className="flex-1 rounded-full border border-[var(--theme-divider)] bg-[var(--page-bg)] px-4 py-2 text-[14px] text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:border-[var(--theme-color)] focus:outline-none"
          />
          <button
            type="submit"
            disabled={!chatInput.trim() || isThinking}
            className="pill-btn inline-flex items-center gap-1.5 rounded-full bg-[var(--theme-color)] px-4 py-2 text-[14px] font-medium text-white hover:bg-[var(--theme-color-hover)] disabled:opacity-45 dark:text-[#0e141b]"
          >
            <span>{t.assistant.send}</span>
            <Send className="h-3.5 w-3.5" />
          </button>
        </form>
      </div>
    </section>
  );
};
