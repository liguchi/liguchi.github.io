(() => {
  const programs = [
    {name:"Winamp",category:"audio",url:"https://download.winamp.com/winamp/winamp_latest_full.exe",platform:"Windows",license:"No indicada"},
    {name:"VLC Media Player",category:"audio",url:"https://mirror.turbozoneinternet.net.br/videolan/vlc/3.0.24/win64/vlc-3.0.24-win64.exe",version:"3.0.24",platform:"Windows 64 bits",license:"Gratuito"},
    {name:"Audacity",category:"audio",url:"https://github.com/audacity/audacity/releases/download/Audacity-3.6.1/audacity-win-3.6.1-64bit.exe",version:"3.6.1",platform:"Windows 64 bits",license:"Gratuito"},
    {name:"OBS Studio",category:"audio",url:"https://cdn-fastly.obsproject.com/downloads/OBS-Studio-33.0.3-Windows-x64-Installer.exe",version:"33.0.3",platform:"Windows 64 bits",license:"Gratuito"},
    {name:"OBS-ASIO",category:"audio",url:"https://github.com/Andersama/obs-asio/releases/download/v3.2.1f/obs-asio-3.2.1-windows-x64-Installer.exe",version:"3.2.1f",platform:"Windows 64 bits",license:"No indicada",detail:"Complemento ASIO para OBS Studio"},
    {name:"Streamlabs Desktop",category:"audio",url:"https://slobs-cdn.streamlabs.com/Streamlabs+Desktop+Setup+1.21.8.exe",version:"1.21.8",platform:"Windows",license:"No indicada"},
    {name:"CDex",category:"audio",url:"http://mirror.cdex.mu/CDex-2.23.exe",version:"2.23",platform:"Windows",license:"Gratuito"},
    {name:"TuneIn Radio",category:"audio",url:"https://gemini-desktop-prod.s3.us-west-2.amazonaws.com/release/TuneIn+Setup+1.28.0.exe",version:"1.28.0",platform:"Windows",license:"No indicada"},
    {name:"Ultimate Vocal Remover",category:"audio",url:"https://github.com/Anjok07/ultimatevocalremovergui/releases/download/v6.0.2/UVR_v6.0.2_setup.exe",version:"6.0.2",platform:"Windows",license:"Gratuito"},
    {name:"Deezy",category:"audio",url:"https://github.com/PierrunoYT/Deezy/releases/download/v0.2.20/Deezy_0.2.20_x64-setup.exe",version:"0.2.20",platform:"Windows 64 bits",license:"No indicada",detail:"Descarga de música"},
    {name:"Audio Recorder Pro",category:"audio",url:"https://github.com/hxebolax/AudioRecorderPro/releases/download/v1.0.6/AudioRecorderPro_v1.0.6.zip",version:"1.0.6",platform:"No indicada",license:"No indicada"},
    {name:"PotPlayer",category:"audio",url:"https://t1.kakaocdn.net/potplayer/PotPlayer/Version/Latest/PotPlayerSetup.exe",platform:"Windows",license:"No indicada"},
    {name:"iTunes",category:"audio",url:"https://secure-appldnld.apple.com/itunes12/031-69284-20160802-7E7B2D20-552B-11E6-B2B9-696CECD541CE/iTunes64Setup.exe",platform:"Windows 64 bits",license:"Gratuito"},
    {name:"JAWS 2026",category:"accesibilidad",url:"https://software.vfo.digital/JAWS/2026/2026.2510.195.400/07B45BB0-B265-454F-BC1A-BA5326162E4B/J2026.2510.195.400-any.exe",version:"2026",platform:"Windows",license:"Comercial"},
    {name:"NVDA",category:"accesibilidad",url:"https://download.nvaccess.org/releases/2026.3.3/nvda_2026.3.3.exe",version:"2026.3.3",platform:"Windows",license:"Gratuito"},
    {name:"Eloquence para NVDA",category:"accesibilidad",url:"https://github.com/pumper42nickel/eloquence_threshold/releases/download/v0.20250420.01/eloquence.nvda-addon",version:"0.20250420.01",platform:"Complemento para NVDA",license:"No indicada"},
    {name:"Bookworm",category:"accesibilidad",url:"https://github.com/blindpandas/bookworm/releases/download/2026.2/Bookworm-2026.2-x64-setup.exe",version:"2026.2",platform:"Windows 64 bits",license:"No indicada"},
    {name:"Balabolka",category:"accesibilidad",url:"http://balabolka.site/balabolka.zip",version:"2.15.0.757",platform:"Windows",license:"Gratuito"},
    {name:"Sonarpad",category:"accesibilidad",url:"https://github.com/Ambro86/Sonarpad/releases/latest/download/sonarpad_x64-setup.exe",platform:"Windows 64 bits",license:"No indicada"},
    {name:"TeamTalk",category:"comunicacion",url:"https://bearware.dk/teamtalk/v5.23/TeamTalk_v5.23_Setup.exe",version:"5.23",platform:"Windows",license:"No indicada"},
    {name:"WhatsApp",category:"comunicacion",url:"https://apps.microsoft.com/detail/9NKSQGP7F2NH?hl=es&gl=AR&ocid=pdpshare",platform:"Microsoft Store",license:"Gratuito"},
    {name:"Unigram",category:"comunicacion",url:"https://apps.microsoft.com/detail/9N97ZCKPD60Q?hl=es&gl=AR&ocid=pdpshare",platform:"Microsoft Store",license:"Gratuito"},
    {name:"Zoom",category:"comunicacion",url:"https://cdn.zoom.us/prod/7.3.0.55624/x64/ZoomInstallerFull.exe",version:"7.3.0.55624",platform:"Windows 64 bits",license:"Gratuito / planes pagos"},
    {name:"TAccess Portable",category:"comunicacion",url:"https://github.com/mlapps88/t-access-accessible-telegram-client/releases/download/1.3.0/TAccess-portable.zip",version:"1.3.0",platform:"Portable",license:"No indicada"},
    {name:"WinZapp",category:"comunicacion",url:"https://github.com/gabrielhhaber/WinZapp_Python/releases/download/v3.0.1.0/WinZappInstaller.exe",version:"3.0.1.0",platform:"Windows",license:"No indicada"},
    {name:"Firefox",category:"utilidades",url:"https://download-installer.cdn.mozilla.net/pub/firefox/releases/162.0.2/win64/es-ES/Firefox%20Setup%20162.0.2.exe",version:"162.0.2",platform:"Windows 64 bits",license:"Gratuito"},
    {name:"Thunderbird",category:"utilidades",url:"https://download-installer.cdn.mozilla.net/pub/thunderbird/releases/162.0/win64/es-ES/Thunderbird%20Setup%20162.0.exe",version:"162.0",platform:"Windows 64 bits",license:"Gratuito"},
    {name:"7-Zip",category:"utilidades",url:"https://github.com/ip7z/7zip/releases/download/26.06/7z2606-x64.exe",version:"26.06",platform:"Windows 64 bits",license:"Gratuito"},
    {name:"Rufus",category:"utilidades",url:"https://github.com/pbatard/rufus/releases/download/v4.16/rufus-4.16.exe",version:"4.16",platform:"Windows",license:"Gratuito"},
    {name:"Visual Studio Code",category:"utilidades",url:"https://vscode.download.prss.microsoft.com/dbazure/download/stable/5333c1dd678257d8b3d71cbd683e0923ad2d3d0d/VSCodeSetup-x64-1.151.1.exe",version:"1.151.1",platform:"Windows 64 bits",license:"Gratuito"},
    {name:"Git for Windows",category:"utilidades",url:"https://github.com/git-for-windows/git/releases/download/v2.56.1.windows.2/Git-2.56.1.2-64-bit.exe",version:"2.56.1.2",platform:"Windows 64 bits",license:"Gratuito"},
    {name:"Python",category:"utilidades",url:"https://www.python.org/ftp/python/3.15.2/python-3.15.2-amd64.exe",version:"3.15.2",platform:"Windows 64 bits",license:"Gratuito"},
    {name:"Notepad++",category:"utilidades",url:"https://github.com/notepad-plus-plus/notepad-plus-plus/releases/download/v8.9.9.1/npp.8.9.9.1.Installer.x64.exe",version:"8.9.9.1",platform:"Windows 64 bits",license:"Gratuito"},
    {name:"WinSCP",category:"utilidades",url:"https://sourceforge.net/projects/winscp/files/latest/download",platform:"Windows",license:"Gratuito"},
    {name:"LibreOffice",category:"utilidades",url:"https://ftp.osuosl.org/pub/tdf/libreoffice/stable/26.8.3/win/x86_64/LibreOffice_26.8.3_Win_x86-64.msi",version:"26.8.3",platform:"Windows 64 bits",license:"Gratuito"},
    {name:"Brave",category:"utilidades",url:"https://referrals.brave.com/latest/BraveBrowserSetup-BRV010.exe",platform:"Windows",license:"Gratuito"},
    {name:"Ollama",category:"utilidades",url:"https://ollama.com/download/OllamaSetup.exe",platform:"Windows",license:"Gratuito"},
    {name:"MediaInfo GUI",category:"utilidades",url:"https://mediaarea.net/download/binary/mediainfo-gui/25.07/MediaInfo_GUI_25.07_Windows.exe",version:"25.07",platform:"Windows",license:"Gratuito"},
    {name:"Logitech Options+",category:"utilidades",url:"https://download01.logi.com/web/ftp/pub/techsupport/optionsplus/logioptionsplus_installer.exe",platform:"Windows",license:"Gratuito"},
    {name:"Google Drive",category:"utilidades",url:"https://dl.google.com/drive-file-stream/GoogleDriveFSSetup.exe",platform:"Windows",license:"Gratuito"},
    {name:"Geek Uninstaller",category:"utilidades",url:"https://geekuninstaller.com/geek.zip",platform:"Windows",license:"Gratuito"},
    {name:"Air Explorer",category:"utilidades",url:"https://www.airexplorer.net/downloads/AirExplorer-Installer.exe",platform:"Windows",license:"No indicada"},
    {name:"Media Creation Tool",category:"utilidades",url:"https://download.microsoft.com/download/e/c/d/ecd532eb-bed0-465a-9b7a-330066bec3ce/MediaCreationTool_Win11_23H2.exe",version:"Windows 11 23H2",platform:"Windows",license:"Gratuito"}
  ];
  const labels = {audio:"Audio y video",accesibilidad:"Accesibilidad",comunicacion:"Comunicación",seguridad:"Seguridad",utilidades:"Utilidades"};
  const grid=document.getElementById("program-grid");
  const search=document.getElementById("program-search");
  const count=document.getElementById("program-count");
  const total=document.getElementById("program-total");
  const empty=document.getElementById("program-empty");
  const sort=document.getElementById("program-sort");
  const filters=[...document.querySelectorAll("[data-filter]")];
  let activeFilter="todas";
  total.textContent=programs.length;
  const normalize=value=>value.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
  function render(){
    const term=normalize(search.value.trim());
    const visible=programs.filter(p=>(activeFilter==="todas"||p.category===activeFilter)&&normalize([p.name,p.detail||"",p.version||"",p.platform,p.license,labels[p.category]].join(" ")).includes(term));
    visible.sort((a,b)=>sort.value==="category"?(labels[a.category]||"").localeCompare(labels[b.category]||"")||a.name.localeCompare(b.name):a.name.localeCompare(b.name));
    grid.replaceChildren();
    visible.forEach(p=>{
      const card=document.createElement("article");card.className="program-card";
      const top=document.createElement("div");top.className="program-card-top";
      const cat=document.createElement("span");cat.className="program-category";cat.textContent=labels[p.category];
      const license=document.createElement("span");license.className="program-license "+(p.license==="Gratuito"?"is-free":p.license==="Comercial"?"is-paid":"");license.textContent=p.license;
      top.append(cat,license);
      const title=document.createElement("h3");title.textContent=p.name;
      const desc=document.createElement("p");desc.className="program-detail";desc.textContent=p.detail||"Descarga disponible en el enlace del catálogo.";
      const meta=document.createElement("dl");meta.className="program-meta";
      [["Versión",p.version||"No indicada"],["Plataforma",p.platform],["Licencia",p.license]].forEach(([k,v])=>{const wrap=document.createElement("div");const dt=document.createElement("dt");dt.textContent=k;const dd=document.createElement("dd");dd.textContent=v;wrap.append(dt,dd);meta.append(wrap);});
      const link=document.createElement("a");link.className="btn btn-primary program-download";link.href=p.url;link.target="_blank";link.rel="noopener noreferrer";link.textContent="Ir a la descarga ↗";
      card.append(top,title,desc,meta,link);grid.append(card);
    });
    count.textContent=visible.length+(visible.length===1?" programa":" programas");
    empty.hidden=visible.length!==0;grid.hidden=visible.length===0;
  }
  filters.forEach(button=>button.addEventListener("click",()=>{
    activeFilter=button.dataset.filter;
    filters.forEach(item=>{const selected=item===button;item.classList.toggle("active",selected);item.setAttribute("aria-pressed",String(selected));});
    render();
  }));
  search.addEventListener("input",render);sort.addEventListener("change",render);
  document.getElementById("clear-program-filters").addEventListener("click",()=>{
    search.value="";activeFilter="todas";sort.value="name";
    filters.forEach(item=>{const selected=item.dataset.filter==="todas";item.classList.toggle("active",selected);item.setAttribute("aria-pressed",String(selected));});
    render();search.focus();
  });
  render();
})();