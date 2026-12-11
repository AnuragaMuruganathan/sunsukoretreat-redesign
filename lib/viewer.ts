// One photo viewer for the whole page. Any component can open it with a list of photos and a start index.
export type ViewerItem = { name: string; alt: string };

export const VIEWER_EVENT = "viewer:open";

export function openViewer(items: ViewerItem[], index: number) {
  window.dispatchEvent(new CustomEvent(VIEWER_EVENT, { detail: { items, index } }));
}
