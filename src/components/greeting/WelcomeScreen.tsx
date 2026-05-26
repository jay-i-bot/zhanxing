'use client';

interface WelcomeScreenProps {
  onStart: () => void;
}

export function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  return (
    <div className="bg-background flex flex-col items-center justify-center min-h-screen px-8">
      <div className="flex flex-col items-center gap-0">
        <h1 className="text-3xl font-light text-foreground text-center tracking-wide animate-fade-in">
          เหนื่อยไหม？
        </h1>

        <p
          className="text-base font-light text-muted-foreground text-center mt-4 opacity-0 animate-fade-in [animation-delay:800ms] [animation-fill-mode:forwards]"
        >
          ไม่ต้องบอกใครก็ได้ บอกฉันได้เลย
        </p>

        <button
          onClick={onStart}
          className="mt-12 px-8 py-3 bg-primary text-primary-foreground rounded-full text-lg font-medium transition-colors duration-250 hover:brightness-110 active:brightness-90 opacity-0 animate-fade-in [animation-delay:1500ms] [animation-fill-mode:forwards]"
        >
          ระบาย ➜
        </button>
      </div>
    </div>
  );
}
