"use client";

import { useEffect } from "react";

type ReporterProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorReporter({ error, reset }: ReporterProps) {
  useEffect(() => {
    console.error("Global error caught:", error);
  }, [error]);

  return (
    <html lang="en">
      <body className="min-h-screen bg-[#e4ebe8] text-[#1c2f30] flex items-center justify-center p-4">
        <div className="max-w-md w-full text-center space-y-6">
          <div className="space-y-2">
            <h1 className="text-2xl font-bold">
              Something went wrong!
            </h1>
            <p className="text-[#4b6061]">
              An unexpected error occurred.
            </p>
          </div>
          <div className="space-y-2">
            {process.env.NODE_ENV === "development" && (
              <details className="mt-4 text-left">
                <summary className="cursor-pointer text-sm text-[#4b6061]">
                  Error details
                </summary>
                <pre className="mt-2 text-xs bg-black/5 p-2 rounded overflow-auto">
                  {error.message}
                  {error.stack ? `\n\n${error.stack}` : ""}
                  {error.digest ? `\n\nDigest: ${error.digest}` : ""}
                </pre>
              </details>
            )}
            <button
              type="button"
              onClick={reset}
              className="bg-[#1c2f30] text-white px-4 py-2 rounded"
            >
              Try again
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
