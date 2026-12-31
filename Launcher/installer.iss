#define MyAppName "GTA: Twisted Mayhem 啟動器"
#define MyAppShortName "GTA Twisted Mayhem 啟動器"
#define MyAppVersion "1.2.2"
#define MyAppPublisher "eyudoa"
#define MyAppExeName "GTA-TM-Launcher.exe"

[Setup]
AppId={{C4A1B2D3-5E6F-4A70-9B81-2D3C4E5F6A72}
AppName={#MyAppName}
AppVersion={#MyAppVersion}
AppPublisher={#MyAppPublisher}
DefaultDirName={localappdata}\Programs\GTA-TM Launcher
DefaultGroupName={#MyAppShortName}
DisableProgramGroupPage=yes
DisableStartupPrompt=yes
PrivilegesRequired=lowest
OutputDir=..
OutputBaseFilename=GTA-TM-Launcher-Setup
Compression=lzma2/max
SolidCompression=yes
WizardStyle=modern
ArchitecturesAllowed=x64compatible
ArchitecturesInstallIn64BitMode=x64compatible
UninstallDisplayName={#MyAppName}
SetupLogging=yes
SetupIconFile=icon.ico
UninstallDisplayIcon={app}\{#MyAppExeName}

[Languages]
Name: "cht"; MessagesFile: "compiler:Languages\ChineseTraditional.isl"

[Tasks]
Name: "desktopicon"; Description: "建立桌面捷徑"; GroupDescription: "其他選項:"; Flags: checkedonce

[Files]
Source: "..\GTA-TM-Launcher-Windows\*"; DestDir: "{app}"; Excludes: "launcher-config.json,launcher-workshop.json,debug.log"; Flags: ignoreversion recursesubdirs createallsubdirs

[Icons]
Name: "{autoprograms}\{#MyAppShortName}"; Filename: "{app}\{#MyAppExeName}"
Name: "{autodesktop}\{#MyAppShortName}"; Filename: "{app}\{#MyAppExeName}"; Tasks: desktopicon

[Run]
Filename: "{app}\{#MyAppExeName}"; Description: "啟動 {#MyAppName}"; Flags: nowait postinstall skipifsilent