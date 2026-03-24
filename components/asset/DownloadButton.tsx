import type { AssetFile } from "@/lib/types";

interface DownloadButtonProps {
  files: AssetFile[];
}

export default function DownloadButton({ files }: DownloadButtonProps) {
  if (files.length === 0) return null;

  if (files.length === 1) {
    return (
      <a
        href={files[0].path}
        download
        className="inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
      >
        Download {files[0].format}
      </a>
    );
  }

  return (
    <div className="space-y-2">
      <p className="text-sm font-medium text-gray-700">Download format:</p>
      <div className="flex flex-wrap gap-2">
        {files.map((file) => (
          <a
            key={file.format}
            href={file.path}
            download
            className="rounded-lg border border-brand px-4 py-2 text-sm font-semibold text-brand transition-colors hover:bg-brand-tint"
          >
            {file.format}
          </a>
        ))}
      </div>
    </div>
  );
}
