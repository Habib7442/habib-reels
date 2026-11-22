import { create } from "zustand";

/** One photo the user picked. `url` is a local object URL for the live preview (nothing is uploaded yet). */
export type EditorPhoto = {
  id: string;
  file: File;
  url: string;
};

type EditorState = {
  /** template id, matches the Remotion composition id, e.g. "t01-summer-grid" */
  templateId: string | null;
  photos: EditorPhoto[];
  /** switching to a different template clears the photos */
  setTemplate: (id: string) => void;
  /** adds photos up to `max`; returns how many were dropped because the limit was reached */
  addPhotos: (files: File[], max: number) => number;
  removePhoto: (id: string) => void;
  /** move a photo one place left (-1) or right (+1) */
  movePhoto: (id: string, dir: -1 | 1) => void;
  reset: () => void;
};

const revokeAll = (photos: EditorPhoto[]): void => photos.forEach((p) => URL.revokeObjectURL(p.url));

export const useEditorStore = create<EditorState>()((set, get) => ({
  templateId: null,
  photos: [],
  setTemplate: (id) =>
    set((s) => {
      if (s.templateId === id) return s;
      revokeAll(s.photos);
      return { templateId: id, photos: [] };
    }),
  addPhotos: (files, max) => {
    const room = Math.max(0, max - get().photos.length);
    const kept = files.slice(0, room);
    set((s) => ({
      photos: [
        ...s.photos,
        ...kept.map((file) => ({ id: crypto.randomUUID(), file, url: URL.createObjectURL(file) })),
      ],
    }));
    return files.length - kept.length;
  },
  removePhoto: (id) =>
    set((s) => {
      const p = s.photos.find((x) => x.id === id);
      if (p) URL.revokeObjectURL(p.url);
      return { photos: s.photos.filter((x) => x.id !== id) };
    }),
  movePhoto: (id, dir) =>
    set((s) => {
      const from = s.photos.findIndex((x) => x.id === id);
      const to = from + dir;
      if (from < 0 || to < 0 || to >= s.photos.length) return s;
      const photos = [...s.photos];
      [photos[from], photos[to]] = [photos[to], photos[from]];
      return { photos };
    }),
  reset: () =>
    set((s) => {
      revokeAll(s.photos);
      return { templateId: null, photos: [] };
    }),
}));
