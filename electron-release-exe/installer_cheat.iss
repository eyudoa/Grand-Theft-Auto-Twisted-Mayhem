#define MyAppName "Grand Theft Auto: Twisted Mayhem 作弊版"
#define MyAppShortName "GTA Twisted Mayhem 作弊版"
#define MyAppVersion "1.0.0"
#define MyAppPublisher "eyudoa"
#define MyAppExeName "GTA-TM.exe"

[Setup]
AppId={{F54D1729-EFC3-4121-9B6D-FC1E2B022AC2}
AppName={#MyAppName}
AppVersion={#MyAppVersion}
AppPublisher={#MyAppPublisher}
DefaultDirName={localappdata}\Programs\GTA Twisted Mayhem Cheat
DefaultGroupName={#MyAppShortName}
DisableProgramGroupPage=yes
DisableStartupPrompt=yes
PrivilegesRequired=lowest
OutputDir=..\..\作弊版GTA-TM
OutputBaseFilename=GTA-TM-Setup
Compression=lzma2/max
SolidCompression=yes
WizardStyle=modern
ArchitecturesAllowed=x64compatible
ArchitecturesInstallIn64BitMode=x64compatible
UninstallDisplayName={#MyAppName}
SetupLogging=yes
SetupIconFile=icon.ico
UninstallDisplayIcon={app}\GTA-TM.exe

[Languages]
Name: "cht"; MessagesFile: "compiler:Languages\ChineseTraditional.isl"

[Tasks]
Name: "desktopicon"; Description: "建立桌面捷徑"; GroupDescription: "其他選項:"; Flags: checkedonce

[Files]
Source: "..\..\作弊版GTA-TM\GTA-TM-Windows\*"; DestDir: "{app}"; Flags: ignoreversion recursesubdirs createallsubdirs

[Icons]
Name: "{autoprograms}\{#MyAppShortName}"; Filename: "{app}\{#MyAppExeName}"
Name: "{autodesktop}\{#MyAppShortName}"; Filename: "{app}\{#MyAppExeName}"; Tasks: desktopicon

[Run]
Filename: "{app}\{#MyAppExeName}"; Description: "啟動 {#MyAppName}"; Flags: nowait postinstall skipifsilent