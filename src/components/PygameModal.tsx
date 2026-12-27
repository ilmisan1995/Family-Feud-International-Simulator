import { useMemo, useState } from 'react';
import { Check, Code2, Copy, Download, Terminal, X } from 'lucide-react';
import { generatePygameScript } from '../game/pygameExporter';
import type { FastMoneySet, OpeningTheme, SurveyQuestion } from '../game/types';

interface PygameModalProps {
  open: boolean;
  onClose: () => void;
  leftTeamName: string;
  rightTeamName: string;
  openingTheme: OpeningTheme;
  questions: SurveyQuestion[];
  fastMoneySets: FastMoneySet[];
}

const WINDOWS_BUILD_BAT = [
  '@echo off',
  'setlocal',
  'cd /d "%~dp0"',
  '',
  'echo ========================================================',
  'echo   Familiada LED - Build File .EXE (Windows Standalone)',
  'echo ========================================================',
  'echo.',
  '',
  'where python >nul 2>&1',
  'if %errorlevel% neq 0 (',
  '    echo [ERROR] Python tidak ditemukan di PATH.',
  '    echo Unduh Python dari https://www.python.org/downloads/ lalu centang "Add python.exe to PATH".',
  '    pause',
  '    exit /b 1',
  ')',
  '',
  'if not exist "familiada_pygame.py" (',
  '    echo [ERROR] File familiada_pygame.py tidak ditemukan di folder ini.',
  '    pause',
  '    exit /b 1',
  ')',
  '',
  'echo [1/3] Menginstal pygame dan pyinstaller...',
  'python -m pip install --upgrade pip',
  'python -m pip install pygame pyinstaller',
  'if %errorlevel% neq 0 (',
  '    echo [ERROR] Gagal menginstal dependensi Python.',
  '    pause',
  '    exit /b 1',
  ')',
  '',
  'echo.',
  'echo [2/3] Mengompilasi menjadi dist\\FamiliadaLED.exe...',
  'set ADD_DATA_ARGS=',
  'if exist "familiada.ttf" (',
  '    set ADD_DATA_ARGS=%ADD_DATA_ARGS% --add-data "familiada.ttf;."',
  ')',
  'if exist "sfx" (',
  '    set ADD_DATA_ARGS=%ADD_DATA_ARGS% --add-data "sfx;sfx"',
  ')',
  '',
  'python -m PyInstaller --noconfirm --onefile --windowed --name "FamiliadaLED" %ADD_DATA_ARGS% familiada_pygame.py',
  'if %errorlevel% neq 0 (',
  '    echo [ERROR] Proses build .exe gagal.',
  '    pause',
  '    exit /b 1',
  ')',
  '',
  'echo.',
  'echo [3/3] Selesai! File tersedia di %cd%\\dist\\FamiliadaLED.exe',
  'pause',
].join('\r\n');

export function PygameModal({
  open,
  onClose,
  leftTeamName,
  rightTeamName,
  openingTheme,
  questions,
  fastMoneySets,
}: PygameModalProps) {
  const [copied, setCopied] = useState(false);

  const script = useMemo(() => {
    if (!open) return '';
    return generatePygameScript({
      leftTeamName,
      rightTeamName,
      openingTheme,
      questions,
      fastMoneySets,
    });
  }, [open, leftTeamName, rightTeamName, openingTheme, questions, fastMoneySets]);

  if (!open) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(script);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const triggerDownload = (content: string, filename: string, mimeType: string) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleDownload = () => {
    triggerDownload(script, 'familiada_pygame.py', 'text/x-python;charset=utf-8');
  };

  const handleDownloadBat = () => {
    triggerDownload(WINDOWS_BUILD_BAT, 'build_exe.bat', 'application/x-bat;charset=utf-8');
  };

  const lineCount = script ? script.split('\n').length : 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="pygame-modal-title"
        className="w-full max-w-2xl rounded-md border border-[#2c2c22] bg-[#0b0b09] p-5 shadow-2xl space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#22221a] pb-3.5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded border border-[#343427] bg-[#161611] text-[#eeee36]">
              <Code2 className="h-4 w-4" />
            </div>
            <div>
              <h2 id="pygame-modal-title" className="text-sm font-semibold text-neutral-100">
                Ekspor Python Pygame &amp; Build .EXE
              </h2>
              <p className="text-xs text-neutral-400">
                Skrip Pygame lengkap dengan font <span className="font-mono text-neutral-200">familiada.ttf</span>, 9 slot SFX, Editor Tim/Jawaban/Skor, Open/Save JSON, dan siap dikompilasi ke <span className="font-mono text-neutral-200">FamiliadaLED.exe</span>.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup dialog Pygame"
            className="rounded p-1.5 text-neutral-400 hover:bg-[#191913] hover:text-neutral-100 cursor-pointer transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Quick run & build .exe commands */}
        <div className="rounded-md border border-[#26261d] bg-[#0f0f0c] p-3 space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-medium text-[#eeee36]">
            <Terminal className="h-3.5 w-3.5" />
            <span>Cara Menjalankan atau Build ke FamiliadaLED.exe (Windows)</span>
          </div>
          <pre className="text-xs font-mono text-neutral-200 overflow-x-auto leading-relaxed">
{`pip install pygame pyinstaller
pyinstaller --noconfirm --onefile --windowed --name FamiliadaLED --add-data "familiada.ttf;." familiada_pygame.py`}
          </pre>
          <p className="text-[11px] text-neutral-400 leading-relaxed">
            Taruh <span className="font-mono text-neutral-300">familiada_pygame.py</span>,{' '}
            <span className="font-mono text-neutral-300">familiada.ttf</span>, dan{' '}
            <span className="font-mono text-neutral-300">build_exe.bat</span> di folder yang sama di Windows lalu klik dua kali{' '}
            <span className="font-mono text-neutral-300">build_exe.bat</span> (hasilnya di{' '}
            <span className="font-mono text-neutral-300">dist\FamiliadaLED.exe</span>). Pintasan:{' '}
            <span className="font-mono text-neutral-300">Tab</span> ganti layar ·{' '}
            <span className="font-mono text-neutral-300">F2</span> editor ·{' '}
            <span className="font-mono text-neutral-300">F3</span> SFX/font ·{' '}
            <span className="font-mono text-neutral-300">Ctrl+O/S</span> JSON ·{' '}
            <span className="font-mono text-neutral-300">F11</span> layar penuh
          </p>
        </div>

        {/* Code Preview */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs text-neutral-400">
            <span>Pratinjau Kode ({lineCount} baris)</span>
            <span className="font-mono text-[11px] text-neutral-500">
              {leftTeamName} vs {rightTeamName}
            </span>
          </div>
          <pre className="h-56 overflow-auto rounded-md border border-[#22221a] bg-[#060605] p-3 text-[11px] font-mono leading-relaxed text-neutral-300">
            {script}
          </pre>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-end gap-2 pt-1 border-t border-[#1e1e17]">
          <a
            href="/assets/familiada.ttf"
            download="familiada.ttf"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-[#343427] bg-[#161611] hover:bg-[#222219] text-xs font-medium text-[#eeee36] transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            familiada.ttf
          </a>
          <button
            type="button"
            onClick={handleDownloadBat}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-[#343427] bg-[#161611] hover:bg-[#222219] text-xs font-medium text-[#eeee36] transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            build_exe.bat
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-[#343427] bg-[#161611] hover:bg-[#222219] text-xs font-medium text-neutral-200 transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[#eeee36]" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Tersalin!' : 'Salin Kode'}
          </button>
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#eeee36] hover:bg-[#ffff5c] text-black text-xs font-semibold transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Unduh familiada_pygame.py
          </button>
        </div>
      </div>
    </div>
  );
}
