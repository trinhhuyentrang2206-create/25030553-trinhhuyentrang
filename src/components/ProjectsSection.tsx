import {
  Check,
  Download,
  Edit3,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  FileUp,
  Globe,
  Link2,
  PlayCircle,
  Plus,
  RefreshCw,
  Trash2,
  Upload,
} from 'lucide-react';
import { type DragEvent, useEffect, useMemo, useRef, useState } from 'react';
import { formatFileSize, formatVietnameseDate } from '../lib/storage';
import type { AssignmentData, ExternalLinkItem } from '../types/portfolio';
import BouncyText from './BouncyText';

interface ProjectsSectionProps {
  assignments: AssignmentData[];
  selectedId: number;
  pdfBlobs: Record<number, Blob | null>;
  onSelectId: (id: number) => void;
  onUpdateAssignment: (id: number, patch: Partial<AssignmentData>) => void;
  onUploadPdf: (id: number, file: File) => Promise<void>;
  onRemovePdf: (id: number) => Promise<void>;
}

function normalizeUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

function getLinkKindMeta(kind: ExternalLinkItem['kind']) {
  switch (kind) {
    case 'video':
      return { label: 'Video', Icon: PlayCircle };
    case 'drive':
      return { label: 'Google Drive / Docs', Icon: FileText };
    case 'website':
      return { label: 'Trang web / Tài liệu', Icon: Globe };
    default:
      return { label: 'Liên kết', Icon: Link2 };
  }
}

export default function ProjectsSection({
  assignments,
  selectedId,
  pdfBlobs,
  onSelectId,
  onUpdateAssignment,
  onUploadPdf,
  onRemovePdf,
}: ProjectsSectionProps) {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showLinkForm, setShowLinkForm] = useState(false);
  const [linkTitle, setLinkTitle] = useState('');
  const [linkUrl, setLinkUrl] = useState('');
  const [linkNote, setLinkNote] = useState('');
  const [linkError, setLinkError] = useState<string | null>(null);

  const [isDraggingPdf, setIsDraggingPdf] = useState(false);
  const [pdfError, setPdfError] = useState<string | null>(null);
  const [showPdfPreview, setShowPdfPreview] = useState(true);
  const pdfInputRef = useRef<HTMLInputElement | null>(null);

  const current = assignments.find((item) => item.id === selectedId) || assignments[0];
  const currentPdfBlob = pdfBlobs[current.id] || null;
  const isEditing = editingId === current.id;

  const pdfObjectUrl = useMemo(() => {
    if (!currentPdfBlob) return null;
    const typedBlob =
      currentPdfBlob.type === 'application/pdf'
        ? currentPdfBlob
        : new Blob([currentPdfBlob], { type: 'application/pdf' });
    return URL.createObjectURL(typedBlob);
  }, [currentPdfBlob]);

  useEffect(() => {
    return () => {
      if (pdfObjectUrl) URL.revokeObjectURL(pdfObjectUrl);
    };
  }, [pdfObjectUrl]);

  const handlePdfFile = async (file: File | undefined) => {
    if (!file) return;
    const isPdf =
      file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
    if (!isPdf) {
      setPdfError('Vui lòng chọn đúng tệp định dạng PDF (.pdf).');
      return;
    }
    if (file.size > 40 * 1024 * 1024) {
      setPdfError('Dung lượng tệp PDF vượt quá 40 MB. Vui lòng nén tệp trước khi tải lên.');
      return;
    }
    setPdfError(null);
    setShowPdfPreview(true);
    await onUploadPdf(current.id, file);
  };

  const handlePdfDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDraggingPdf(false);
    void handlePdfFile(e.dataTransfer.files?.[0]);
  };

  const handleAddLink = () => {
    const cleanTitle = linkTitle.trim();
    const cleanUrl = normalizeUrl(linkUrl);
    if (!cleanTitle || !cleanUrl) {
      setLinkError('Vui lòng nhập đủ tên sản phẩm và đường dẫn URL.');
      return;
    }

    try {
      const parsed = new URL(cleanUrl);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        throw new Error('Invalid protocol');
      }
    } catch {
      setLinkError('Đường dẫn URL không hợp lệ. Ví dụ: https://drive.google.com/...');
      return;
    }

    let kind: ExternalLinkItem['kind'] = 'website';
    if (/youtube\.com|youtu\.be|vimeo\.com|tiktok\.com/i.test(cleanUrl)) {
      kind = 'video';
    } else if (/drive\.google\.com|docs\.google\.com|onedrive|dropbox/i.test(cleanUrl)) {
      kind = 'drive';
    }

    const newLink: ExternalLinkItem = {
      id: `${Date.now()}`,
      title: cleanTitle,
      url: cleanUrl,
      kind,
      note: linkNote.trim() || undefined,
    };

    onUpdateAssignment(current.id, {
      links: [...current.links, newLink],
    });
    setLinkTitle('');
    setLinkUrl('');
    setLinkNote('');
    setLinkError(null);
    setShowLinkForm(false);
  };

  const handleRemoveLink = (linkId: string) => {
    onUpdateAssignment(current.id, {
      links: current.links.filter((l) => l.id !== linkId),
    });
  };

  return (
    <section id="du-an" className="min-h-[calc(100vh-4rem)] bg-surface/70">
      <div className="mx-auto max-w-6xl px-6 py-12 sm:py-16 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <h1 className="font-serif text-4xl font-extrabold tracking-tight text-sapoche-red sm:text-[46px]">
              <BouncyText text="Dự án" />
            </h1>
            <div className="mt-3 flex items-start gap-3">
              <div className="mt-1 flex flex-col items-center" aria-hidden="true">
                <span className="h-3 w-3 rounded-full bg-sapoche-red" />
                <span className="h-7 w-0.5 bg-sapoche-red/70" />
              </div>
              <p className="text-[15px] leading-relaxed text-ink-secondary">
                Chọn từng bài tập để xem mục tiêu, tóm tắt quá trình thực hiện, đính kèm tệp PDF hoặc gắn đường link sản phẩm (Google Drive, Canva, Notion, YouTube...) để người xem mở trực tiếp.
              </p>
            </div>
          </div>
        </div>

        <div
          className="mt-9 flex gap-2 overflow-x-auto border-b border-line pb-px"
          role="tablist"
          aria-label="Danh sách 6 bài tập"
        >
          {assignments.map((item) => {
            const isActive = item.id === current.id;
            const hasAttachment = Boolean(item.pdfMeta) || item.links.length > 0;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  onSelectId(item.id);
                  setShowLinkForm(false);
                  setLinkError(null);
                  setPdfError(null);
                }}
                className={`relative flex shrink-0 flex-col items-start px-4 py-3 text-left transition-colors duration-150 cursor-pointer ${
                  isActive ? 'text-sapoche-red' : 'text-ink-secondary hover:text-ink'
                }`}
              >
                <span className="flex items-center gap-1.5 text-sm font-bold whitespace-nowrap">
                  <span>{item.code}</span>
                  {hasAttachment && (
                    <Check
                      className="h-3.5 w-3.5 text-sapoche-leaf"
                      aria-label="Đã đính kèm bài làm"
                    />
                  )}
                </span>
                <span className="mt-0.5 max-w-[140px] truncate text-xs text-ink-muted">
                  {item.moduleTitle}
                </span>
                <span
                  aria-hidden="true"
                  className={`absolute right-0 bottom-0 left-0 h-0.5 bg-sapoche-red transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </div>

        <div className="mt-10">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-3xl">
              <p className="text-sm text-ink-secondary">
                <span className="font-semibold text-sapoche-red">{current.sectionCode}</span>
                <span className="mx-2" aria-hidden="true">·</span>
                <span>{current.moduleTitle}</span>
              </p>
              <h2 className="mt-2 font-serif text-2xl font-bold tracking-tight text-ink sm:text-[30px]">
                {current.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                {current.promptRequirement}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setEditingId(isEditing ? null : current.id)}
              className="inline-flex items-center gap-2 rounded-full border-2 border-sapoche-red bg-paper px-4 py-2 text-sm font-semibold text-sapoche-red whitespace-nowrap transition-colors hover:bg-red-50 cursor-pointer"
            >
              {isEditing ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>Xong</span>
                </>
              ) : (
                <>
                  <Edit3 className="h-4 w-4" />
                  <span>Chỉnh sửa mô tả</span>
                </>
              )}
            </button>
          </div>

          <div className="mt-8 grid gap-8 border-t border-line pt-8 lg:grid-cols-2">
            <div>
              <h3 className="font-serif text-lg font-bold text-ink">Mục tiêu bài tập</h3>
              {!isEditing ? (
                <p className="mt-2 text-sm leading-[1.75] text-ink-secondary">
                  {current.objective}
                </p>
              ) : (
                <textarea
                  rows={4}
                  value={current.objective}
                  onChange={(e) =>
                    onUpdateAssignment(current.id, { objective: e.target.value })
                  }
                  className="mt-2 w-full rounded-md border border-line bg-paper px-3 py-2 text-sm leading-relaxed text-ink focus:border-sapoche-red focus:outline-none"
                />
              )}
            </div>

            <div>
              <h3 className="font-serif text-lg font-bold text-ink">
                Tóm tắt quá trình thực hiện
              </h3>
              {!isEditing ? (
                <p className="mt-2 text-sm leading-[1.75] text-ink-secondary">
                  {current.processSummary}
                </p>
              ) : (
                <textarea
                  rows={4}
                  value={current.processSummary}
                  onChange={(e) =>
                    onUpdateAssignment(current.id, { processSummary: e.target.value })
                  }
                  className="mt-2 w-full rounded-md border border-line bg-paper px-3 py-2 text-sm leading-relaxed text-ink focus:border-sapoche-red focus:outline-none"
                />
              )}
            </div>
          </div>

          <div className="mt-6 rounded-lg border border-line bg-paper px-5 py-4">
            <p className="text-xs font-semibold text-ink">
              Gợi ý nội dung cần có trong sản phẩm của {current.code}:
            </p>
            <ul className="mt-2 grid gap-1.5 text-sm text-ink-secondary sm:grid-cols-3 sm:gap-4">
              {current.checklistHint.map((hint, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sapoche-red"
                    aria-hidden="true"
                  />
                  <span>{hint}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* PDF Upload & Attach Section */}
          <div className="mt-10 rounded-xl border-2 border-sapoche-red/80 bg-paper p-6 shadow-[5px_6px_0px_rgba(163,38,25,0.1)]">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4">
              <div>
                <h3 className="font-serif text-2xl font-bold text-sapoche-red">
                  Tệp PDF bài làm
                </h3>
                <p className="mt-1 text-sm text-ink-secondary">
                  Tải lên tệp .pdf của {current.code} để đính kèm, mở xem hoặc tải xuống ngay trên trang.
                </p>
              </div>

              <input
                ref={pdfInputRef}
                type="file"
                accept="application/pdf,.pdf"
                className="sr-only"
                onChange={(e) => {
                  void handlePdfFile(e.target.files?.[0]);
                  e.target.value = '';
                }}
              />

              <button
                type="button"
                onClick={() => pdfInputRef.current?.click()}
                className="inline-flex items-center gap-2 rounded-full bg-sapoche-red px-4 py-2 text-sm font-semibold text-white whitespace-nowrap transition-transform duration-150 hover:-translate-y-0.5 hover:opacity-90 cursor-pointer"
              >
                {current.pdfMeta ? (
                  <>
                    <RefreshCw className="h-4 w-4" />
                    <span>Thay tệp PDF</span>
                  </>
                ) : (
                  <>
                    <Upload className="h-4 w-4" />
                    <span>Tải lên PDF</span>
                  </>
                )}
              </button>
            </div>

            {pdfError && (
              <p className="mt-4 rounded-md border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-800">
                {pdfError}
              </p>
            )}

            {current.pdfMeta && pdfObjectUrl ? (
              <div className="mt-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-line bg-surface px-4 py-3.5">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-50 text-sapoche-red">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-serif text-base font-bold text-ink">
                        {current.pdfMeta.fileName}
                      </p>
                      <p className="text-xs text-ink-muted tabular-nums">
                        {formatFileSize(current.pdfMeta.fileSize)}
                        {current.pdfMeta.uploadedAt
                          ? ` · Tải lên ${formatVietnameseDate(current.pdfMeta.uploadedAt)}`
                          : ''}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setShowPdfPreview((prev) => !prev)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper px-3 py-1.5 text-xs font-semibold text-ink whitespace-nowrap hover:bg-linen cursor-pointer"
                    >
                      {showPdfPreview ? (
                        <>
                          <EyeOff className="h-3.5 w-3.5" />
                          <span>Ẩn khung xem</span>
                        </>
                      ) : (
                        <>
                          <Eye className="h-3.5 w-3.5" />
                          <span>Xem trước</span>
                        </>
                      )}
                    </button>

                    <a
                      href={pdfObjectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-sapoche-red bg-paper px-3 py-1.5 text-xs font-semibold text-sapoche-red whitespace-nowrap hover:bg-sapoche-red hover:text-white transition-colors"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Mở tab mới</span>
                    </a>

                    <a
                      href={pdfObjectUrl}
                      download={current.pdfMeta.fileName}
                      className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper px-3 py-1.5 text-xs font-semibold text-ink whitespace-nowrap hover:bg-linen"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Tải xuống</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => void onRemovePdf(current.id)}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line bg-paper text-sapoche-red hover:bg-red-50 cursor-pointer"
                      aria-label="Xóa tệp PDF"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {showPdfPreview && (
                  <div className="overflow-hidden rounded-lg border border-line bg-linen">
                    <object
                      data={`${pdfObjectUrl}#toolbar=1&navpanes=0`}
                      type="application/pdf"
                      className="block h-[540px] w-full bg-white"
                      aria-label={`Xem PDF ${current.pdfMeta.fileName}`}
                    >
                      <iframe
                        src={`${pdfObjectUrl}#toolbar=1&navpanes=0`}
                        title={`Xem PDF ${current.pdfMeta.fileName}`}
                        className="block h-[540px] w-full border-0 bg-white"
                      />
                    </object>
                  </div>
                )}
              </div>
            ) : current.pdfMeta ? (
              <div className="mt-5 flex flex-col items-center justify-center rounded-lg border border-dashed border-sapoche-red/40 bg-surface px-6 py-8 text-center">
                <p className="font-serif text-base font-bold text-ink">
                  Chưa nạp lại được tệp “{current.pdfMeta.fileName}”
                </p>
                <p className="mt-1 max-w-md text-xs text-ink-secondary">
                  Trình duyệt vừa làm mới bộ nhớ đệm cục bộ. Bạn bấm nút “Thay tệp PDF” phía trên để chọn lại tệp nhé.
                </p>
                <button
                  type="button"
                  onClick={() => void onRemovePdf(current.id)}
                  className="mt-3 rounded-full border border-line bg-paper px-3.5 py-1.5 text-xs font-semibold text-ink hover:bg-linen cursor-pointer"
                >
                  Gỡ thông tin cũ
                </button>
              </div>
            ) : (
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDraggingPdf(true);
                }}
                onDragLeave={() => setIsDraggingPdf(false)}
                onDrop={handlePdfDrop}
                className={`mt-5 flex flex-col items-center justify-center rounded-lg border border-dashed px-6 py-10 text-center transition-colors ${
                  isDraggingPdf
                    ? 'border-sapoche-red bg-red-50/70'
                    : 'border-sapoche-red/40 bg-surface hover:border-sapoche-red'
                }`}
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-paper text-sapoche-red">
                  <FileUp className="h-5 w-5" />
                </div>
                <p className="mt-3 font-serif text-lg font-bold text-ink">
                  Kéo thả tệp PDF vào đây
                </p>
                <p className="mt-1 max-w-md text-sm text-ink-secondary">
                  Hoặc bấm để chọn tệp .pdf từ máy tính (tối đa 40 MB).
                </p>
                <button
                  type="button"
                  onClick={() => pdfInputRef.current?.click()}
                  className="mt-4 inline-flex items-center gap-2 rounded-full border-2 border-sapoche-red bg-paper px-4 py-1.5 text-xs font-semibold text-sapoche-red hover:bg-sapoche-red hover:text-white transition-colors cursor-pointer"
                >
                  <Upload className="h-3.5 w-3.5" />
                  <span>Chọn tệp PDF</span>
                </button>
              </div>
            )}
          </div>

          {/* Product Links Section */}
          <div className="mt-8 rounded-xl border-2 border-sapoche-caramel bg-paper p-6 shadow-[5px_6px_0px_rgba(164,94,8,0.12)]">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4">
              <div>
                <h3 className="font-serif text-2xl font-bold text-sapoche-caramel">
                  Đường link sản phẩm ({current.links.length})
                </h3>
                <p className="mt-1 text-sm text-ink-secondary">
                  Người xem ấn trực tiếp vào liên kết bên dưới để mở xem bài làm (Google Drive, Canva, Notion, YouTube, trang web...).
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setShowLinkForm((prev) => !prev);
                  setLinkError(null);
                }}
                className="inline-flex items-center gap-2 rounded-full bg-sapoche-caramel px-4 py-2 text-sm font-semibold text-white whitespace-nowrap transition-transform duration-150 hover:-translate-y-0.5 hover:bg-forest-dark cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>Thêm đường link</span>
              </button>
            </div>

            {showLinkForm && (
              <div className="mt-5 space-y-3 rounded-lg border border-line bg-surface p-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-xs font-semibold text-ink-secondary">
                      Tên sản phẩm / bài nộp
                    </span>
                    <input
                      type="text"
                      value={linkTitle}
                      onChange={(e) => setLinkTitle(e.target.value)}
                      placeholder="Ví dụ: Báo cáo trên Google Drive"
                      className="mt-1 w-full rounded-md border border-line bg-paper px-3 py-2 text-sm text-ink placeholder:text-ink-muted focus:border-sapoche-caramel focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-semibold text-ink-secondary">
                      Đường dẫn URL
                    </span>
                    <input
                      type="url"
                      value={linkUrl}
                      onChange={(e) => setLinkUrl(e.target.value)}
                      placeholder="https://drive.google.com/..."
                      className="mt-1 w-full rounded-md border border-line bg-paper px-3 py-2 text-sm text-ink placeholder:text-ink-muted focus:border-sapoche-caramel focus:outline-none"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="text-xs font-semibold text-ink-secondary">
                    Ghi chú ngắn (không bắt buộc)
                  </span>
                  <input
                    type="text"
                    value={linkNote}
                    onChange={(e) => setLinkNote(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddLink();
                      }
                    }}
                    placeholder="Ví dụ: Bản hoàn chỉnh đã bật quyền ai có đường liên kết đều xem được"
                    className="mt-1 w-full rounded-md border border-line bg-paper px-3 py-2 text-sm text-ink placeholder:text-ink-muted focus:border-sapoche-caramel focus:outline-none"
                  />
                </label>

                {linkError && (
                  <p className="text-xs font-medium text-sapoche-red">{linkError}</p>
                )}

                <div className="flex items-center justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setShowLinkForm(false);
                      setLinkError(null);
                    }}
                    className="rounded-full px-4 py-1.5 text-xs font-semibold text-ink-secondary hover:text-ink cursor-pointer"
                  >
                    Hủy
                  </button>
                  <button
                    type="button"
                    onClick={handleAddLink}
                    className="rounded-full bg-sapoche-caramel px-4 py-1.5 text-xs font-semibold text-white hover:bg-forest-dark cursor-pointer"
                  >
                    Lưu liên kết
                  </button>
                </div>
              </div>
            )}

            {current.links.length === 0 ? (
              <div className="mt-6 flex flex-col items-center justify-center rounded-lg border border-dashed border-sapoche-caramel/40 bg-surface px-6 py-8 text-center">
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-paper text-sapoche-caramel">
                  <Link2 className="h-5 w-5" />
                </div>
                <p className="mt-3 font-serif text-lg font-bold text-ink">
                  Chưa có đường link nào cho {current.code}
                </p>
                <p className="mt-1 max-w-md text-sm text-ink-secondary">
                  Bấm nút “Thêm đường link” phía trên để dán link Google Drive, Canva, YouTube hoặc tài liệu bài làm cho người xem mở trực tiếp.
                </p>
              </div>
            ) : (
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {current.links.map((link) => {
                  const { label, Icon } = getLinkKindMeta(link.kind);
                  return (
                    <div
                      key={link.id}
                      className="flex flex-col justify-between gap-4 rounded-lg border border-line bg-surface p-4 transition-colors hover:border-sapoche-caramel"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex min-w-0 items-start gap-3">
                          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-forest-soft text-sapoche-caramel">
                            <Icon className="h-4 w-4" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-medium text-ink-muted">{label}</p>
                            <h4 className="mt-0.5 font-serif text-base font-bold text-ink">
                              {link.title}
                            </h4>
                            {link.note && (
                              <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                                {link.note}
                              </p>
                            )}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleRemoveLink(link.id)}
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-red-50 hover:text-sapoche-red cursor-pointer"
                          aria-label={`Xóa liên kết ${link.title}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-3 border-t border-line pt-3">
                        <span className="min-w-0 truncate font-mono text-[11px] text-ink-muted">
                          {link.url}
                        </span>
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border-2 border-sapoche-caramel bg-paper px-3.5 py-1.5 text-xs font-semibold text-sapoche-caramel whitespace-nowrap transition-colors hover:bg-sapoche-caramel hover:text-white"
                        >
                          <span>Mở xem</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
