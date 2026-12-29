import { ArrowUpRight, Check, Edit3 } from 'lucide-react';
import { useState } from 'react';
import type { AssignmentData, ReflectionData } from '../types/portfolio';
import BouncyText from './BouncyText';
import { NotebookSticker, SparkleSticker } from './Stickers';

interface ReflectionSectionProps {
  reflection: ReflectionData;
  assignments: AssignmentData[];
  onUpdateReflection: (patch: Partial<ReflectionData>) => void;
  onSelectAssignment: (id: number) => void;
}

export default function ReflectionSection({
  reflection,
  assignments,
  onUpdateReflection,
  onSelectAssignment,
}: ReflectionSectionProps) {
  const [isEditing, setIsEditing] = useState(false);

  return (
    <section id="tong-ket" className="min-h-[calc(100vh-4rem)] bg-paper/65">
      <div className="mx-auto max-w-6xl px-6 py-12 sm:py-16 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex items-center gap-4">
            <div>
              <h1 className="font-serif text-4xl font-extrabold tracking-tight text-sapoche-blue sm:text-[46px]">
                <BouncyText text="Tổng kết" />
              </h1>
              <p className="mt-1.5 text-[15px] text-ink-secondary">
                Trải nghiệm, bài học và hành trình hoàn thiện Portfolio cá nhân.
              </p>
            </div>
            <NotebookSticker className="hidden h-auto w-12 rotate-6 sm:block" />
          </div>

          <button
            type="button"
            onClick={() => setIsEditing((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-full border-2 border-sapoche-blue bg-surface px-4 py-2 text-sm font-semibold text-sapoche-blue whitespace-nowrap transition-colors hover:bg-[#e8edfa] cursor-pointer"
          >
            {isEditing ? (
              <>
                <Check className="h-4 w-4" />
                <span>Lưu tổng kết</span>
              </>
            ) : (
              <>
                <Edit3 className="h-4 w-4" />
                <span>Chỉnh sửa tổng kết</span>
              </>
            )}
          </button>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <div className="border-t border-line pt-6">
              <h2 className="font-serif text-xl font-bold text-sapoche-blue">
                01. Trải nghiệm và cảm nhận cá nhân
              </h2>
              {!isEditing ? (
                <p className="mt-3 text-[15px] leading-[1.78] text-ink-secondary">
                  {reflection.experienceAndFeelings}
                </p>
              ) : (
                <textarea
                  rows={4}
                  value={reflection.experienceAndFeelings}
                  onChange={(e) =>
                    onUpdateReflection({ experienceAndFeelings: e.target.value })
                  }
                  className="mt-3 w-full rounded-md border border-line bg-surface px-3 py-2 text-sm leading-relaxed text-ink focus:border-sapoche-blue focus:outline-none"
                />
              )}
            </div>

            <div className="border-t border-line pt-6">
              <h2 className="font-serif text-xl font-bold text-sapoche-blue">
                02. Kiến thức và kỹ năng quan trọng nhất đã học được
              </h2>
              {!isEditing ? (
                <p className="mt-3 text-[15px] leading-[1.78] text-ink-secondary">
                  {reflection.keySkillsLearned}
                </p>
              ) : (
                <textarea
                  rows={4}
                  value={reflection.keySkillsLearned}
                  onChange={(e) =>
                    onUpdateReflection({ keySkillsLearned: e.target.value })
                  }
                  className="mt-3 w-full rounded-md border border-line bg-surface px-3 py-2 text-sm leading-relaxed text-ink focus:border-sapoche-blue focus:outline-none"
                />
              )}
            </div>

            <div className="border-t border-line pt-6">
              <h2 className="font-serif text-xl font-bold text-sapoche-blue">
                03. Điểm tâm đắc nhất và những thách thức đã gặp phải
              </h2>
              {!isEditing ? (
                <p className="mt-3 text-[15px] leading-[1.78] text-ink-secondary">
                  {reflection.highlightsAndChallenges}
                </p>
              ) : (
                <textarea
                  rows={4}
                  value={reflection.highlightsAndChallenges}
                  onChange={(e) =>
                    onUpdateReflection({ highlightsAndChallenges: e.target.value })
                  }
                  className="mt-3 w-full rounded-md border border-line bg-surface px-3 py-2 text-sm leading-relaxed text-ink focus:border-sapoche-blue focus:outline-none"
                />
              )}
            </div>

            <div className="border-t border-line pt-6">
              <h2 className="font-serif text-xl font-bold text-sapoche-blue">
                04. Hướng phát triển tiếp theo
              </h2>
              {!isEditing ? (
                <p className="mt-3 text-[15px] leading-[1.78] text-ink-secondary">
                  {reflection.nextSteps}
                </p>
              ) : (
                <textarea
                  rows={3}
                  value={reflection.nextSteps}
                  onChange={(e) => onUpdateReflection({ nextSteps: e.target.value })}
                  className="mt-3 w-full rounded-md border border-line bg-surface px-3 py-2 text-sm leading-relaxed text-ink focus:border-sapoche-blue focus:outline-none"
                />
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-xl border-2 border-sapoche-blue bg-surface p-6 shadow-[5px_6px_0px_rgba(24,48,136,0.12)]">
              <div className="pointer-events-none absolute -top-4 -right-3 rotate-12">
                <SparkleSticker color="#f2ca38" className="h-8 w-8" />
              </div>

              <h2 className="font-serif text-xl font-bold text-sapoche-blue">
                Liên kết nhanh 6 bài tập
              </h2>
              <p className="mt-1 text-sm text-ink-secondary">
                Nhấn vào từng bài để chuyển sang trang Dự án xem PDF và đường link sản phẩm.
              </p>

              <ul className="mt-5 divide-y divide-line border-t border-line">
                {assignments.map((item) => {
                  const parts: string[] = [];
                  if (item.pdfMeta) parts.push('Đã đính kèm PDF');
                  if (item.links.length > 0) parts.push(`${item.links.length} đường link`);
                  const statusText = parts.length > 0 ? parts.join(' · ') : 'Chưa đính kèm';

                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => onSelectAssignment(item.id)}
                        className="group flex w-full items-start justify-between gap-3 py-3.5 text-left transition-colors cursor-pointer"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-ink group-hover:text-sapoche-blue">
                            {item.code} — {item.title}
                          </p>
                          <p className="mt-1 text-xs text-ink-muted tabular-nums">
                            {item.moduleTitle}
                            {' · '}
                            {statusText}
                          </p>
                        </div>
                        <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-sapoche-blue transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
