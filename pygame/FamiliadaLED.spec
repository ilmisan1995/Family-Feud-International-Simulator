# -*- mode: python ; coding: utf-8 -*-
import os

block_cipher = None

datas = []
if os.path.isfile("familiada.ttf"):
    datas.append(("familiada.ttf", "."))
if os.path.isdir("sfx"):
    datas.append(("sfx", "sfx"))

a = Analysis(
    ["familiada_pygame.py"],
    pathex=[],
    binaries=[],
    datas=datas,
    hiddenimports=["tkinter", "tkinter.filedialog"],
    hookspath=[],
    hooksconfig={},
    runtime_hooks=[],
    excludes=[],
    win_no_prefer_redirects=False,
    win_private_assemblies=False,
    cipher=block_cipher,
    noarchive=False,
)
pyz = PYZ(a.pure, a.zipped_data, cipher=block_cipher)

exe = EXE(
    pyz,
    a.scripts,
    a.binaries,
    a.zipfiles,
    a.datas,
    [],
    name="FamiliadaLED",
    debug=False,
    bootloader_ignore_signals=False,
    strip=False,
    upx=True,
    upx_exclude=[],
    runtime_tmpdir=None,
    console=False,
    disable_windowed_traceback=False,
    argv_emulation=False,
    target_arch=None,
    codesign_identity=None,
    entitlements_file=None,
)
