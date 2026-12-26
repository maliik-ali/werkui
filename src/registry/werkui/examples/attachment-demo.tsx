"use client";

import * as React from "react";
import { FileSpreadsheet } from "lucide-react";
import { Attachment, AttachmentList } from "@/registry/werkui/attachment";

const all = ["notes", "sales", "contract", "photo", "logo"];

export default function AttachmentDemo() {
  const [shown, setShown] = React.useState(all);
  const [progress, setProgress] = React.useState(12);
  const [failed, setFailed] = React.useState(true);

  const uploading = progress < 100;
  // Stands in for a real upload.
  React.useEffect(() => {
    if (!uploading) return;
    const id = window.setInterval(() => setProgress((p) => Math.min(100, p + 8)), 350);
    return () => window.clearInterval(id);
  }, [uploading]);

  const remove = (id: string) => () => setShown((s) => s.filter((x) => x !== id));
  const has = (id: string) => shown.includes(id);

  return (
    <div className="flex w-full max-w-[600px] flex-col items-center gap-6">
      <AttachmentList className="w-full justify-center gap-4">
        {has("notes") ? <Attachment key="notes" name="pricing-notes.pdf" meta="PDF · 1.2 MB" onRemove={remove("notes")} /> : null}
        {has("sales") ? (
          <Attachment
            key="sales"
            name="sales-by-region.csv"
            meta="CSV · 340 KB"
            icon={<FileSpreadsheet />}
            status={uploading ? "uploading" : "ready"}
            progress={progress}
            onRemove={remove("sales")}
          />
        ) : null}
        {has("contract") ? (
          <Attachment
            key="contract"
            name="contract-draft.docx"
            meta="DOCX · 88 KB"
            status={failed ? "error" : "ready"}
            onRetry={() => setFailed(false)}
            onRemove={remove("contract")}
          />
        ) : null}
        {has("photo") ? <Attachment key="photo" type="image" name="team-photo.png" onRemove={remove("photo")} /> : null}
        {has("logo") ? (
          <Attachment key="logo" type="image" name="logo.png" status={uploading ? "uploading" : "ready"} progress={progress} onRemove={remove("logo")} />
        ) : null}
      </AttachmentList>
      {shown.length < all.length ? (
        <button
          type="button"
          onClick={() => {
            setShown(all);
            setProgress(12);
            setFailed(true);
          }}
          className="cursor-pointer rounded-full border bg-card px-4 py-2 text-sm font-medium transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          Bring them back
        </button>
      ) : null}
    </div>
  );
}
