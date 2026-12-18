import { draftMode } from "next/headers";
import { VisualEditing } from "next-sanity/visual-editing";

/**
 * Shown only while previewing drafts from the Studio: a banner with a way out, and the bridge
 * that refreshes the page as Prue types. Visitors never see it.
 */
export async function PreviewBar() {
  if (!(await draftMode()).isEnabled) return null;
  return (
    <>
      <form
        action="/api/draft-mode/disable"
        method="post"
        className="fixed inset-x-0 bottom-0 z-50 flex items-center justify-center gap-4 bg-navy-900 px-4 py-3 text-sm text-white"
      >
        <span>Preview: you are seeing drafts and scheduled articles.</span>
        <button type="submit" className="rounded-md border border-white/40 px-3 py-1.5 font-semibold hover:border-white">
          Leave preview
        </button>
      </form>
      <VisualEditing />
    </>
  );
}
