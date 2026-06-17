import type { ReactNode } from "react";
import { useAuth } from "../context/AuthContext";
import { UI_TEXT } from "../constants";

interface AuthLayoutProps {
  children: ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  const { deviceId } = useAuth();

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex flex-col">
      <nav className="border-b border-[#1e1e2e] px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 bg-cyan-400 rounded-sm flex items-center justify-center flex-shrink-0">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path
                d="M2 12L7 2L12 12"
                stroke="#0a0a0f"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path d="M4 8.5H10" stroke="#0a0a0f" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
          <span className="font-mono text-sm font-bold tracking-widest text-white uppercase">
            {UI_TEXT.AUTH_LAYOUT.TITLE}
          </span>
          <span className="font-mono text-[10px] text-cyan-400 border border-cyan-400/30 px-2 py-0.5 rounded-sm tracking-wider">
            {UI_TEXT.AUTH_LAYOUT.VERSION}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-mono text-xs text-zinc-500 hidden sm:inline">
            {UI_TEXT.AUTH_LAYOUT.STATUS}
          </span>
        </div>
      </nav>

      <div className="flex flex-1 items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">{children}</div>
      </div>

      <div className="py-4 text-center">
        <p className="font-mono text-[11px] text-zinc-700 tracking-wider">
          DEVICE:{" "}
          <span className="text-zinc-600 uppercase">{deviceId}</span>
        </p>
      </div>
    </div>
  );
}
