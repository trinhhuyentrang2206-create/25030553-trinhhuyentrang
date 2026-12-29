import { ArrowDownRight, Camera, Check, Edit3, Plus, Trash2, Upload, X } from 'lucide-react';
import { type DragEvent, useRef, useState } from 'react';
import type { AssignmentData, ProfileData } from '../types/portfolio';
import BouncyText from './BouncyText';
import {
  CaterpillarSticker,
  CurvedArrowSticker,
  MushroomSticker,
  OvalRingDoodle,
  SapocheFruitSticker,
  SparkleSticker,
  SquiggleUnderline,
  WashiTape,
} from './Stickers';

interface IntroSectionProps {
  profile: ProfileData;
  photoUrl: string | null;
  assignments: AssignmentData[];
  onUpdateProfile: (patch: Partial<ProfileData>) => void;
  onUploadPhoto: (file: File) => Promise<void>;
  onRemovePhoto: () => Promise<void>;
  onSelectAssignment: (id: number) => void;
  onViewProjects: () => void;
}

export default function IntroSection({
  profile,
  photoUrl,
  assignments,
  onUpdateProfile,
  onUploadPhoto,
  onRemovePhoto,
  onSelectAssignment,
  onViewProjects,
}: IntroSectionProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [isDraggingPhoto, setIsDraggingPhoto] = useState(false);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [newPurposeText, setNewPurposeText] = useState('');
  const [caterpillarWiggle, setCaterpillarWiggle] = useState(false);
  const photoInputRef = useRef<HTMLInputElement | null>(null);

  const submittedCount = assignments.filter(
    (a) => Boolean(a.pdfMeta) || a.links.length > 0,
  ).length;

  const triggerWiggle = () => {
    setCaterpillarWiggle(false);
    window.setTimeout(() => setCaterpillarWiggle(true), 10);
    window.setTimeout(() => setCaterpillarWiggle(false), 600);
  };

  const handlePhotoFile = async (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setPhotoError('Vui lòng chọn tệp hình ảnh (JPG, PNG, WebP).');
      return;
    }
    if (file.size > 12 * 1024 * 1024) {
      setPhotoError('Dung lượng ảnh vượt quá 12 MB. Vui lòng chọn ảnh nhẹ hơn.');
      return;
    }
    setPhotoError(null);
    await onUploadPhoto(file);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDraggingPhoto(false);
    const file = e.dataTransfer.files?.[0];
    void handlePhotoFile(file);
  };

  const handleAddPurpose = () => {
    const trimmed = newPurposeText.trim();
    if (!trimmed) return;
    onUpdateProfile({
      portfolioPurpose: [...profile.portfolioPurpose, trimmed],
    });
    setNewPurposeText('');
  };

  const handleUpdatePurpose = (index: number, value: string) => {
    const next = [...profile.portfolioPurpose];
    next[index] = value;
    onUpdateProfile({ portfolioPurpose: next });
  };

  const handleRemovePurpose = (index: number) => {
    onUpdateProfile({
      portfolioPurpose: profile.portfolioPurpose.filter((_, i) => i !== index),
    });
  };

  return (
    <section id="gioi-thieu" className="scroll-mt-16 overflow-x-clip border-b border-line">
      <div className="mx-auto max-w-6xl px-6 pt-10 pb-16 sm:pt-14 sm:pb-20 lg:px-8">
        {/* Playful Sticker Hero Banner inspired by reference */}
        <div className="relative flex flex-col items-center justify-center pb-10 pt-2 text-center sm:pb-12">
          <div className="pointer-events-none hidden sm:block absolute left-4 top-4 -rotate-12 animate-float-slow lg:left-10">
            <SapocheFruitSticker className="w-16 lg:w-20" />
          </div>

          <div className="pointer-events-none hidden sm:block absolute right-6 top-2 rotate-12 lg:right-14">
            <SparkleSticker color="#f2ca38" className="w-9 h-9 lg:w-11 lg:h-11" />
          </div>

          <div className="pointer-events-none hidden md:block absolute right-14 bottom-2 rotate-6 lg:right-24">
            <MushroomSticker className="w-16 lg:w-20" />
          </div>

          <p className="mb-2 text-sm font-medium text-ink-secondary">
            Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo
          </p>

          <div className="relative inline-flex flex-wrap items-center justify-center gap-4">
            <h1 className="font-serif text-[clamp(3.6rem,11vw,7.25rem)] leading-[0.95] font-extrabold tracking-[-0.02em]">
              <BouncyText
                text="Pôrtfoliô"
                className="sticker-title justify-center"
                restingTilts={[-4, 2, -2, 3, -3, 2, -2, 3, -4]}
              />
            </h1>

            <span
              className="sticker-cut-sm inline-block rotate-6 font-serif text-[clamp(2rem,4vw,3.1rem)] font-extrabold leading-none text-sapoche-caramel"
            >
              <BouncyText
                text="2026"
                restingTilts={[-4, 3, -2, 5]}
              />
            </span>
          </div>

          <div className="pointer-events-none mt-2 hidden sm:block self-center translate-x-28">
            <CurvedArrowSticker color="#a45e08" className="w-10 rotate-12" />
          </div>
        </div>

        {/* Profile Intro + ID Photo Card 3x4 */}
        <div className="mt-4 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <div className="inline-flex flex-col items-start">
              <h2 className="font-serif text-4xl font-extrabold leading-tight text-sapoche-leaf sm:text-[42px]">
                <BouncyText text="Giới thiệu" />
              </h2>
              <SquiggleUnderline color="#f2ca38" className="mt-1 h-3 w-44" />
            </div>

            {!isEditing ? (
              <>
                <div className="mt-6">
                  <p className="font-serif text-2xl font-extrabold text-sapoche-caramel sm:text-[28px]">
                    {profile.fullName}
                  </p>
                  <p className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-medium text-ink-secondary">
                    <span className="font-mono text-[13px] tabular-nums">{profile.studentId}</span>
                    <span aria-hidden="true">·</span>
                    <span>{profile.major}</span>
                    <span aria-hidden="true">·</span>
                    <span>{profile.className}</span>
                  </p>
                </div>

                <p className="mt-5 max-w-2xl text-[15.5px] leading-[1.8] text-ink-secondary">
                  {profile.introSummary}
                </p>

                <dl className="mt-6 grid gap-5 border-t border-line pt-5 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs font-semibold text-sapoche-leaf">Sở thích</dt>
                    <dd className="mt-1 leading-relaxed text-ink">{profile.hobbies}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-sapoche-leaf">Liên hệ học tập</dt>
                    <dd className="mt-1 leading-relaxed text-ink">{profile.email}</dd>
                  </div>
                </dl>
              </>
            ) : (
              <div className="mt-6 space-y-4 rounded-xl border-2 border-ink bg-surface p-5 shadow-[4px_4px_0px_rgba(30,25,21,0.12)]">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-xs font-semibold text-ink-secondary">Họ và tên</span>
                    <input
                      type="text"
                      value={profile.fullName}
                      onChange={(e) => onUpdateProfile({ fullName: e.target.value })}
                      className="mt-1.5 w-full rounded-md border border-line bg-paper px-3 py-2 text-sm text-ink focus:border-sapoche-caramel focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-semibold text-ink-secondary">Mã số sinh viên</span>
                    <input
                      type="text"
                      value={profile.studentId}
                      onChange={(e) => onUpdateProfile({ studentId: e.target.value })}
                      className="mt-1.5 w-full rounded-md border border-line bg-paper px-3 py-2 text-sm text-ink focus:border-sapoche-caramel focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-semibold text-ink-secondary">Ngành học</span>
                    <input
                      type="text"
                      value={profile.major}
                      onChange={(e) => onUpdateProfile({ major: e.target.value })}
                      className="mt-1.5 w-full rounded-md border border-line bg-paper px-3 py-2 text-sm text-ink focus:border-sapoche-caramel focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-semibold text-ink-secondary">Lớp học phần</span>
                    <input
                      type="text"
                      value={profile.className}
                      onChange={(e) => onUpdateProfile({ className: e.target.value })}
                      className="mt-1.5 w-full rounded-md border border-line bg-paper px-3 py-2 text-sm text-ink focus:border-sapoche-caramel focus:outline-none"
                    />
                  </label>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-xs font-semibold text-ink-secondary">Sở thích</span>
                    <input
                      type="text"
                      value={profile.hobbies}
                      onChange={(e) => onUpdateProfile({ hobbies: e.target.value })}
                      className="mt-1.5 w-full rounded-md border border-line bg-paper px-3 py-2 text-sm text-ink focus:border-sapoche-caramel focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-semibold text-ink-secondary">Email sinh viên</span>
                    <input
                      type="email"
                      value={profile.email}
                      onChange={(e) => onUpdateProfile({ email: e.target.value })}
                      className="mt-1.5 w-full rounded-md border border-line bg-paper px-3 py-2 text-sm text-ink focus:border-sapoche-caramel focus:outline-none"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="text-xs font-semibold text-ink-secondary">Đoạn giới thiệu bản thân</span>
                  <textarea
                    rows={3}
                    value={profile.introSummary}
                    onChange={(e) => onUpdateProfile({ introSummary: e.target.value })}
                    className="mt-1.5 w-full rounded-md border border-line bg-paper px-3 py-2 text-sm leading-relaxed text-ink focus:border-sapoche-caramel focus:outline-none"
                  />
                </label>
              </div>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onViewProjects}
                className="inline-flex items-center gap-2 rounded-full bg-sapoche-caramel px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-transform duration-150 hover:-translate-y-0.5 hover:bg-forest-dark cursor-pointer"
              >
                <span>Xem 6 bài tập dự án</span>
                <ArrowDownRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => setIsEditing((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-full border-2 border-sapoche-leaf bg-surface px-4 py-2 text-sm font-semibold text-sapoche-leaf whitespace-nowrap transition-colors duration-150 hover:bg-[#e8f6ea] cursor-pointer"
              >
                {isEditing ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Lưu thông tin</span>
                  </>
                ) : (
                  <>
                    <Edit3 className="h-4 w-4" />
                    <span>Chỉnh sửa giới thiệu</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Taped ID Card Portrait Frame 3x4 with Caterpillar Sticker */}
          <div className="flex flex-col items-center lg:col-span-4 lg:items-end">
            <input
              ref={photoInputRef}
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={(e) => {
                void handlePhotoFile(e.target.files?.[0]);
                e.target.value = '';
              }}
            />

            <div className="relative mt-6 w-full max-w-[290px] rotate-1">
              {/* Washi tape sticker at top */}
              <div className="pointer-events-none absolute -top-3.5 left-1/2 z-20 -translate-x-1/2 -rotate-3">
                <WashiTape className="h-6 w-24" />
              </div>

              {/* Cute green caterpillar sitting playfully on top-left corner */}
              <button
                type="button"
                onClick={triggerWiggle}
                title="Chạm vào chú sâu xanh"
                className={`absolute -top-8 -left-4 z-20 -rotate-12 cursor-pointer transition-transform hover:scale-110 ${
                  caterpillarWiggle ? 'animate-wiggle' : ''
                }`}
              >
                <CaterpillarSticker className="h-auto w-16" />
              </button>

              {/* Sparkle sticker bottom-right */}
              <div className="pointer-events-none absolute -right-4 -bottom-3 z-20 rotate-12">
                <SparkleSticker color="#f2ca38" className="h-8 w-8" />
              </div>

              <div className="rounded-xl border-2 border-sapoche-caramel bg-surface p-3.5 shadow-[6px_7px_0px_rgba(164,94,8,0.16)]">
                <div className="mb-2.5 flex items-center justify-between gap-2">
                  <span className="font-serif text-sm font-bold text-sapoche-caramel">
                    Ảnh thẻ cá nhân
                  </span>
                  <span className="font-mono text-[11px] font-medium text-ink-muted tabular-nums">
                    3 × 4
                  </span>
                </div>

                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDraggingPhoto(true);
                  }}
                  onDragLeave={() => setIsDraggingPhoto(false)}
                  onDrop={handleDrop}
                  className={`group relative aspect-3/4 w-full overflow-hidden rounded-lg border-2 transition-colors duration-150 ${
                    isDraggingPhoto
                      ? 'border-dashed border-sapoche-leaf bg-[#e8f6ea]'
                      : photoUrl
                        ? 'border-line bg-linen'
                        : 'border-dashed border-sapoche-caramel/50 bg-paper hover:border-sapoche-caramel hover:bg-forest-soft/50'
                  }`}
                >
                  {photoUrl ? (
                    <img
                      src={photoUrl}
                      alt={`Ảnh thẻ cá nhân của ${profile.fullName}`}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => photoInputRef.current?.click()}
                      className="flex h-full w-full flex-col items-center justify-center p-5 text-center cursor-pointer"
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-sapoche-caramel/40 bg-surface text-sapoche-caramel transition-transform duration-200 group-hover:scale-105">
                        <Camera className="h-5 w-5" />
                      </div>
                      <p className="mt-3.5 font-serif text-lg font-bold text-ink">
                        Chèn ảnh thẻ 3×4
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                        Kéo thả ảnh hoặc bấm để chọn từ máy tính
                      </p>
                      <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border-2 border-sapoche-caramel bg-surface px-3.5 py-1.5 text-xs font-semibold text-sapoche-caramel">
                        <Upload className="h-3.5 w-3.5" />
                        <span>Tải ảnh lên</span>
                      </span>
                    </button>
                  )}
                </div>

                {photoUrl && (
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <span className="truncate text-[11px] text-ink-muted">
                      {profile.photoName || 'Ảnh thẻ'}
                    </span>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => photoInputRef.current?.click()}
                        className="inline-flex items-center gap-1 rounded-full border border-sapoche-caramel px-2.5 py-1 text-xs font-semibold text-sapoche-caramel transition-colors hover:bg-forest-soft cursor-pointer"
                      >
                        <Upload className="h-3 w-3" />
                        <span>Thay ảnh</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => void onRemovePhoto()}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-line text-sapoche-red transition-colors hover:bg-red-50 cursor-pointer"
                        aria-label="Xóa ảnh thẻ cá nhân"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                )}

                {photoError && (
                  <p className="mt-2.5 text-xs font-medium text-sapoche-red">{photoError}</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Goals & Purpose Row with Oval Ring Doodle */}
        <div className="mt-16 grid gap-10 border-t border-line pt-12 md:grid-cols-3">
          <div>
            <div className="relative inline-block px-4 py-1.5">
              <OvalRingDoodle
                color="#8f7208"
                className="absolute inset-0 h-full w-full"
              />
              <h2 className="relative font-serif text-2xl font-extrabold text-sapoche-olive">
                <BouncyText text="Mục tiêu học tập" />
              </h2>
            </div>
            {!isEditing ? (
              <p className="mt-4 text-sm leading-[1.75] text-ink-secondary">
                {profile.learningGoals}
              </p>
            ) : (
              <textarea
                rows={4}
                value={profile.learningGoals}
                onChange={(e) => onUpdateProfile({ learningGoals: e.target.value })}
                className="mt-4 w-full rounded-md border border-line bg-surface px-3 py-2 text-sm leading-relaxed text-ink focus:border-sapoche-olive focus:outline-none"
              />
            )}
          </div>

          <div>
            <div className="relative inline-block px-4 py-1.5">
              <OvalRingDoodle
                color="#a32619"
                className="absolute inset-0 h-full w-full"
              />
              <h2 className="relative font-serif text-2xl font-extrabold text-sapoche-red">
                <BouncyText text="Định hướng phát triển" />
              </h2>
            </div>
            {!isEditing ? (
              <p className="mt-4 text-sm leading-[1.75] text-ink-secondary">
                {profile.careerDirection}
              </p>
            ) : (
              <textarea
                rows={4}
                value={profile.careerDirection}
                onChange={(e) => onUpdateProfile({ careerDirection: e.target.value })}
                className="mt-4 w-full rounded-md border border-line bg-surface px-3 py-2 text-sm leading-relaxed text-ink focus:border-sapoche-red focus:outline-none"
              />
            )}
          </div>

          <div>
            <div className="relative inline-block px-4 py-1.5">
              <OvalRingDoodle
                color="#183088"
                className="absolute inset-0 h-full w-full"
              />
              <h2 className="relative font-serif text-2xl font-extrabold text-sapoche-blue">
                <BouncyText text="Mục tiêu Portfolio" />
              </h2>
            </div>
            {!isEditing ? (
              <ul className="mt-4 space-y-2.5 text-sm leading-[1.68] text-ink-secondary">
                {profile.portfolioPurpose.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-2 w-2 shrink-0 rounded-full bg-sapoche-blue"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-4 space-y-2">
                {profile.portfolioPurpose.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={item}
                      onChange={(e) => handleUpdatePurpose(idx, e.target.value)}
                      className="flex-1 rounded-md border border-line bg-surface px-2.5 py-1.5 text-sm text-ink focus:border-sapoche-blue focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemovePurpose(idx)}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md text-ink-muted hover:bg-red-50 hover:text-sapoche-red cursor-pointer"
                      aria-label="Xóa mục tiêu"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="text"
                    value={newPurposeText}
                    onChange={(e) => setNewPurposeText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddPurpose();
                      }
                    }}
                    placeholder="Thêm mục tiêu mới..."
                    className="flex-1 rounded-md border border-line bg-surface px-2.5 py-1.5 text-sm text-ink placeholder:text-ink-muted focus:border-sapoche-blue focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleAddPurpose}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-line bg-surface text-sapoche-blue hover:bg-blue-50 cursor-pointer"
                    aria-label="Thêm mục tiêu"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Rounded Sticker-Outline Progress Chips matching reference */}
        <div className="mt-12 rounded-xl border border-line bg-surface p-5 sm:p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-line pb-3.5">
            <h3 className="font-serif text-lg font-bold text-ink">
              Mục lục 6 bài tập thành phần
            </h3>
            <p className="font-mono text-xs font-medium text-sapoche-caramel tabular-nums">
              {submittedCount} / {assignments.length} bài đã đính kèm
            </p>
          </div>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {assignments.map((item) => {
              const hasAttachment = Boolean(item.pdfMeta) || item.links.length > 0;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectAssignment(item.id)}
                  className={`inline-flex items-center gap-2 rounded-full border-2 px-4 py-2 text-xs font-semibold transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer ${
                    hasAttachment
                      ? 'border-sapoche-leaf bg-[#e8f6ea] text-sapoche-leaf'
                      : 'border-sapoche-caramel bg-paper text-sapoche-caramel hover:bg-forest-soft'
                  }`}
                >
                  <span>{item.code}</span>
                  <span aria-hidden="true">·</span>
                  <span className="max-w-[170px] truncate">{item.moduleTitle}</span>
                  {hasAttachment && <Check className="h-3.5 w-3.5 shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
