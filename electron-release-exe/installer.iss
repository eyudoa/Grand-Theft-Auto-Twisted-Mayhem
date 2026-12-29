#define MyAppName "Grand Theft Auto: Twisted Mayhem"
#define MyAppShortName "GTA Twisted Mayhem"
#define MyAppVersion "1.1.0"
#define MyAppPublisher "eyudoa"
#define MyAppExeName "GTA-TM.exe"

[Setup]
AppId={{8F3D2C71-6A4B-4E9D-B1C2-7D5A9E0F4A11}
AppName={#MyAppName}
AppVersion={#MyAppVersion}
AppPublisher={#MyAppPublisher}
DefaultDirName={localappdata}\Programs\GTA Twisted Mayhem
DefaultGroupName={#MyAppShortName}
DisableProgramGroupPage=yes
DisableStartupPrompt=yes
PrivilegesRequired=lowest
OutputDir=..\..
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
Source: "..\..\GTA-TM-Windows\*"; DestDir: "{app}"; Excludes: "SAV\*,debug.log"; Flags: ignoreversion recursesubdirs createallsubdirs

[Icons]
Name: "{autoprograms}\{#MyAppShortName}"; Filename: "{app}\{#MyAppExeName}"
Name: "{autodesktop}\{#MyAppShortName}"; Filename: "{app}\{#MyAppExeName}"; Tasks: desktopicon

[Run]
Filename: "{app}\{#MyAppExeName}"; Description: "啟動 {#MyAppName}"; Flags: nowait postinstall skipifsilent