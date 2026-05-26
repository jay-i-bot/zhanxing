'use client';

export default function GlobalError({
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background px-8 gap-6">
      <p className="text-lg font-light text-foreground text-center">
        เกิดข้อผิดพลาด กลับมาใหม่นะ 🙏
      </p>
      <button
        onClick={reset}
        className="px-6 py-2 bg-primary text-primary-foreground rounded-full text-base font-medium transition-colors duration-200 hover:brightness-110"
      >
        ลองใหม่
      </button>
    </div>
  );
}
