import { useCallback, useEffect, useRef, useState } from 'react';
import FallingStickers from './components/FallingStickers';
import Header, { type NavSectionId } from './components/Header';
import IntroSection from './components/IntroSection';
import ProjectsSection from './components/ProjectsSection';
import ReflectionSection from './components/ReflectionSection';
import { DEFAULT_PORTFOLIO_STATE } from './data/defaultPortfolio';
import {
  PROFILE_PHOTO_KEY,
  clearAllMediaBlobs,
  deleteMediaBlob,
  getAssignmentPdfKey,
  getMediaBlob,
  loadPortfolioState,
  saveMediaBlob,
  savePortfolioState,
} from './lib/storage';
import type {
  AssignmentData,
  PortfolioState,
  ProfileData,
  ReflectionData,
} from './types/portfolio';

function readPageFromHash(): NavSectionId {
  const hash = window.location.hash.replace('#', '');
  if (hash === 'du-an' || hash === 'tong-ket' || hash === 'gioi-thieu') {
    return hash;
  }
  return 'gioi-thieu';
}

export default function App() {
  const [state, setState] = useState<PortfolioState>(() => loadPortfolioState());
  const [activePage, setActivePage] = useState<NavSectionId>(() => readPageFromHash());
  const [selectedAssignmentId, setSelectedAssignmentId] = useState<number>(1);
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [pdfBlobs, setPdfBlobs] = useState<Record<number, Blob | null>>({});
  const [toast, setToast] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const objectUrlsRef = useRef<Set<string>>(new Set());
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 3200);
  }, []);

  const trackUrl = useCallback((blob: Blob): string => {
    const url = URL.createObjectURL(blob);
    objectUrlsRef.current.add(url);
    return url;
  }, []);

  const revokeUrl = useCallback((url: string | null | undefined) => {
    if (!url) return;
    URL.revokeObjectURL(url);
    objectUrlsRef.current.delete(url);
  }, []);

  useEffect(() => {
    savePortfolioState(state);
  }, [state]);

  useEffect(() => {
    let active = true;

    async function hydrateMedia() {
      const photoBlob = await getMediaBlob(PROFILE_PHOTO_KEY);
      if (active && photoBlob) {
        setPhotoUrl(trackUrl(photoBlob));
      }

      const nextPdfs: Record<number, Blob | null> = {};
      for (const assignment of state.assignments) {
        if (assignment.pdfMeta) {
          const pdfBlob = await getMediaBlob(getAssignmentPdfKey(assignment.id));
          nextPdfs[assignment.id] = pdfBlob;
        }
      }
      if (active) {
        setPdfBlobs(nextPdfs);
      }
    }

    void hydrateMedia();

    return () => {
      active = false;
      objectUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
      objectUrlsRef.current.clear();
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
    // Hydrate once on initial mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      setActivePage(readPageFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateToPage = useCallback((id: NavSectionId) => {
    setActivePage(id);
    if (window.location.hash !== `#${id}`) {
      window.history.pushState(null, '', `#${id}`);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleSelectAssignmentAndOpen = useCallback(
    (id: number) => {
      setSelectedAssignmentId(id);
      navigateToPage('du-an');
    },
    [navigateToPage],
  );

  const handleUpdateProfile = useCallback((patch: Partial<ProfileData>) => {
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, ...patch },
    }));
  }, []);

  const handleUploadPhoto = useCallback(
    async (file: File) => {
      setPhotoUrl((prevUrl) => {
        revokeUrl(prevUrl);
        return trackUrl(file);
      });
      setState((prev) => ({
        ...prev,
        profile: {
          ...prev.profile,
          photoName: file.name,
          photoUpdatedAt: new Date().toISOString(),
        },
      }));

      try {
        await saveMediaBlob(PROFILE_PHOTO_KEY, file);
        showToast('Đã cập nhật ảnh thẻ cá nhân.');
      } catch {
        showToast('Đang hiển thị ảnh thẻ (lưu tạm trong phiên hiện tại).');
      }
    },
    [revokeUrl, trackUrl, showToast],
  );

  const handleRemovePhoto = useCallback(async () => {
    await deleteMediaBlob(PROFILE_PHOTO_KEY);
    setPhotoUrl((prevUrl) => {
      revokeUrl(prevUrl);
      return null;
    });
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        photoName: undefined,
        photoUpdatedAt: undefined,
      },
    }));
    showToast('Đã xóa ảnh thẻ cá nhân.');
  }, [revokeUrl, showToast]);

  const handleUpdateAssignment = useCallback((id: number, patch: Partial<AssignmentData>) => {
    setState((prev) => ({
      ...prev,
      assignments: prev.assignments.map((item) =>
        item.id === id ? { ...item, ...patch, updatedAt: new Date().toISOString() } : item,
      ),
    }));
  }, []);

  const handleUploadPdf = useCallback(
    async (id: number, file: File) => {
      setPdfBlobs((prev) => ({ ...prev, [id]: file }));
      setState((prev) => ({
        ...prev,
        assignments: prev.assignments.map((item) =>
          item.id === id
            ? {
                ...item,
                pdfMeta: {
                  fileName: file.name,
                  fileSize: file.size,
                  uploadedAt: new Date().toISOString(),
                },
                updatedAt: new Date().toISOString(),
              }
            : item,
        ),
      }));

      try {
        await saveMediaBlob(getAssignmentPdfKey(id), file);
        showToast(`Đã đính kèm tệp ${file.name}.`);
      } catch {
        showToast(`Đang hiển thị ${file.name} (lưu tạm trong phiên hiện tại).`);
      }
    },
    [showToast],
  );

  const handleRemovePdf = useCallback(
    async (id: number) => {
      await deleteMediaBlob(getAssignmentPdfKey(id));
      setPdfBlobs((prev) => ({ ...prev, [id]: null }));
      setState((prev) => ({
        ...prev,
        assignments: prev.assignments.map((item) =>
          item.id === id
            ? {
                ...item,
                pdfMeta: null,
                updatedAt: new Date().toISOString(),
              }
            : item,
        ),
      }));
      showToast('Đã xóa tệp PDF khỏi bài tập.');
    },
    [showToast],
  );

  const handleUpdateReflection = useCallback((patch: Partial<ReflectionData>) => {
    setState((prev) => ({
      ...prev,
      reflection: { ...prev.reflection, ...patch },
    }));
  }, []);

  const handleResetAll = useCallback(async () => {
    await clearAllMediaBlobs();
    objectUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    objectUrlsRef.current.clear();
    setPhotoUrl(null);
    setPdfBlobs({});
    setState({
      ...DEFAULT_PORTFOLIO_STATE,
      lastSavedAt: new Date().toISOString(),
    });
    setConfirmReset(false);
    showToast('Đã khôi phục nội dung mẫu ban đầu.');
  }, [showToast]);

  return (
    <div className="relative min-h-screen bg-paper text-ink">
      <FallingStickers />

      <Header activePage={activePage} onNavigate={navigateToPage} />

      <main className="relative z-10">
        {activePage === 'gioi-thieu' && (
          <IntroSection
            profile={state.profile}
            photoUrl={photoUrl}
            assignments={state.assignments}
            onUpdateProfile={handleUpdateProfile}
            onUploadPhoto={handleUploadPhoto}
            onRemovePhoto={handleRemovePhoto}
            onSelectAssignment={handleSelectAssignmentAndOpen}
            onViewProjects={() => navigateToPage('du-an')}
          />
        )}

        {activePage === 'du-an' && (
          <ProjectsSection
            assignments={state.assignments}
            selectedId={selectedAssignmentId}
            pdfBlobs={pdfBlobs}
            onSelectId={setSelectedAssignmentId}
            onUpdateAssignment={handleUpdateAssignment}
            onUploadPdf={handleUploadPdf}
            onRemovePdf={handleRemovePdf}
          />
        )}

        {activePage === 'tong-ket' && (
          <ReflectionSection
            reflection={state.reflection}
            assignments={state.assignments}
            onUpdateReflection={handleUpdateReflection}
            onSelectAssignment={handleSelectAssignmentAndOpen}
          />
        )}
      </main>

      <footer className="relative z-10 border-t border-line bg-paper/80">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm text-ink-secondary lg:px-8">
          <p>
            {state.profile.fullName}
            <span className="mx-2" aria-hidden="true">·</span>
            <span>Portfolio</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>Mọi thay đổi được lưu tự động trên trình duyệt của bạn</span>
          </p>

          <div className="flex items-center gap-3">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="text-xs font-medium text-ink-muted underline-offset-4 hover:text-ink hover:underline cursor-pointer"
              >
                Khôi phục mẫu ban đầu
              </button>
            ) : (
              <div className="flex items-center gap-2 text-xs">
                <span className="text-ink-secondary">Đặt lại toàn bộ nội dung?</span>
                <button
                  type="button"
                  onClick={() => void handleResetAll()}
                  className="rounded-full bg-sapoche-red px-3 py-1 font-semibold text-white hover:opacity-90 cursor-pointer"
                >
                  Xác nhận
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="rounded-full border border-line bg-surface px-3 py-1 font-semibold text-ink hover:bg-paper cursor-pointer"
                >
                  Hủy
                </button>
              </div>
            )}
          </div>
        </div>
      </footer>

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 z-40 -translate-x-1/2 rounded-full border border-line bg-ink px-4 py-2 text-sm text-white shadow-lg"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
