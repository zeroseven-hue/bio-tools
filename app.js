
// --- 🌓 大廳三 主題切換邏輯 ---
function initHall3Theme() {
  const saved = localStorage.getItem('bio_hall3_theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
}
function toggleHall3Theme() {
  const cur = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', cur);
  localStorage.setItem('bio_hall3_theme', cur);
}
initHall3Theme();

// bio-tools Main Lobby JavaScript (大廳三) - V2.0 Categorized Collapsible Logic
document.addEventListener('DOMContentLoaded', () => {
  const LOCAL_STORAGE_COLLAPSE_KEY = 'bio_tools_collapsed_categories';

  // DOM Elements for QR Dispatch
  const selectTool = document.getElementById('selectTool');
  const btnGenerateQR = document.getElementById('btnGenerateQR');
  const btnCopyUrl = document.getElementById('btnCopyUrl');
  const qrResultArea = document.getElementById('qrResultArea');
  const qrcodeContainer = document.getElementById('qrcode');
  const generatedUrlInput = document.getElementById('generatedUrlInput');
  const btnDirectLaunch = document.getElementById('btnDirectLaunch');

  // DOM Elements for Collapsible Categories
  const categorySections = document.querySelectorAll('.category-section');
  const btnExpandAll = document.getElementById('btnExpandAll');
  const btnCollapseAll = document.getElementById('btnCollapseAll');

  let qrInstance = null;

  // --- Collapsible Category Logic ---
  function loadCollapseState() {
    try {
      const raw = localStorage.getItem(LOCAL_STORAGE_COLLAPSE_KEY);
      if (raw) {
        const collapsedState = JSON.parse(raw);
        categorySections.forEach(sec => {
          const catKey = sec.dataset.cat;
          if (collapsedState[catKey] === true) {
            sec.classList.add('collapsed');
            updateHeaderToggleUI(sec);
          }
        });
      }
    } catch (e) {
      console.error('Failed to load collapse state', e);
    }
  }

  function saveCollapseState() {
    const collapsedState = {};
    categorySections.forEach(sec => {
      const catKey = sec.dataset.cat;
      collapsedState[catKey] = sec.classList.contains('collapsed');
    });
    localStorage.setItem(LOCAL_STORAGE_COLLAPSE_KEY, JSON.stringify(collapsedState));
  }

  function updateHeaderToggleUI(sec) {
    const textSpan = sec.querySelector('.toggle-text');
    const isCollapsed = sec.classList.contains('collapsed');
    if (textSpan) {
      textSpan.textContent = isCollapsed ? '▼ 點擊展開' : '▲ 折疊收合';
    }
  }

  function toggleSection(sec) {
    sec.classList.toggle('collapsed');
    updateHeaderToggleUI(sec);
    saveCollapseState();
  }

  categorySections.forEach(sec => {
    const header = sec.querySelector('.category-header');
    if (header) {
      header.addEventListener('click', () => toggleSection(sec));
    }
  });

  if (btnExpandAll) {
    btnExpandAll.addEventListener('click', () => {
      categorySections.forEach(sec => {
        sec.classList.remove('collapsed');
        updateHeaderToggleUI(sec);
      });
      saveCollapseState();
    });
  }

  if (btnCollapseAll) {
    btnCollapseAll.addEventListener('click', () => {
      categorySections.forEach(sec => {
        sec.classList.add('collapsed');
        updateHeaderToggleUI(sec);
      });
      saveCollapseState();
    });
  }

  // --- 📱 Smart Dispatcher (Auto Appends ?dispatch=true to hide return buttons) ---
  function getTargetUrl() {
    const relativePath = selectTool.value;
    const baseUrl = window.location.href.substring(0, window.location.href.lastIndexOf('/') + 1);
    const separator = relativePath.includes('?') ? '&' : '?';
    return baseUrl + relativePath + separator + 'dispatch=true';
  }

  btnGenerateQR.addEventListener('click', () => {
    const fullUrl = getTargetUrl();
    qrResultArea.classList.remove('hidden');
    generatedUrlInput.value = fullUrl;
    btnDirectLaunch.href = fullUrl;

    qrcodeContainer.innerHTML = '';
    qrInstance = new QRCode(qrcodeContainer, {
      text: fullUrl,
      width: 180,
      height: 180,
      colorDark: '#0f172a',
      colorLight: '#ffffff',
      correctLevel: QRCode.CorrectLevel.H
    });
  });

  btnCopyUrl.addEventListener('click', () => {
    const fullUrl = getTargetUrl();
    navigator.clipboard.writeText(fullUrl).then(() => {
      alert('✅ 派發網址已成功複製到剪貼簿！');
    }).catch(() => {
      alert('複製失敗，請手動選取複製：\n' + fullUrl);
    });
  });

  // Initialize collapse states from LocalStorage
  loadCollapseState();
});

// 🔒 大廳三 教師安全鎖 (預設 8088，無提示洩漏)
function toggleTeacherPinLock() {
    const cur = localStorage.getItem('teacher_global_pin') || '8088';
    const pwd = prompt('🔒 請輸入教師管理解鎖密碼：');
    if (pwd === cur) {
        alert('✅ 密碼正確，已解鎖教師管理工具！');
    } else if (pwd !== null) {
        alert('❌ 密碼錯誤！');
    }
}


// ==================== 🔒 教師安全驗證門禁系統 (預設8088，無洩漏) ====================
(function initGlobalHallGatekeeper() {
  const SESSION_AUTH_KEY = 'bio_teacher_auth_passed';
  const PIN_KEY = 'teacher_global_pin';
  const DEFAULT_PIN = '8088';

  function isAuthed() {
    return sessionStorage.getItem(SESSION_AUTH_KEY) === 'true';
  }

  function setAuthed() {
    sessionStorage.setItem(SESSION_AUTH_KEY, 'true');
  }

  function setup() {
    const modal = document.getElementById('pinLockModal');
    const pinInput = document.getElementById('pinInput');
    const btnSubmit = document.getElementById('btnSubmitPin');
    const errMsg = document.getElementById('pinErrorMsg');

    if (!modal) return;

    if (isAuthed()) {
      document.documentElement.classList.remove('pin-locked');
      modal.classList.add('hidden');
      document.body.style.overflow = 'auto';
      return;
    }

      // 未驗證：強制鎖定大廳首頁
      document.documentElement.classList.add('pin-locked');
      modal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
      if (pinInput) setTimeout(() => pinInput.focus(), 200);

    function verifyPin() {
      const entered = (pinInput ? pinInput.value.trim() : '');
      const validPin = localStorage.getItem(PIN_KEY) || localStorage.getItem('bio_classroom_teacher_pin') || DEFAULT_PIN;
      if (entered === validPin) {
        setAuthed();
        document.documentElement.classList.remove('pin-locked');
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
        if (pinInput) pinInput.value = '';
        if (errMsg) errMsg.textContent = '';
      } else {
        if (errMsg) errMsg.textContent = '❌ 密碼不正確，請重新輸入！';
        if (pinInput) {
          pinInput.value = '';
          pinInput.focus();
        }
      }
    }

    if (btnSubmit) {
      btnSubmit.onclick = verifyPin;
    }
    if (pinInput) {
      pinInput.onkeydown = (e) => {
        if (e.key === 'Enter') verifyPin();
      };
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setup);
  } else {
    setup();
  }
})();

document.addEventListener('DOMContentLoaded',()=>{
 const dialog=document.getElementById('electionDispatch')
 const copy=document.getElementById('copyElectionLink')
 document.getElementById('electionShare').onclick=()=>{
  copy.textContent='複製學生網址'
  dialog.showModal()
 }
 document.getElementById('dismissElection').onclick=()=>dialog.close()
 copy.onclick=async()=>{
  const field=dialog.querySelector('input')
  try{await navigator.clipboard.writeText(field.value);copy.textContent='已複製'}
  catch{field.select();copy.textContent='請手動複製'}
 }
})
