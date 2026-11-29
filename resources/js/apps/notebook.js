Core.apps.notebook = {
  cls: 'gn-phone',
  create: function (data, core) {
    var I = core.icon;
    var C = core.legacy + 'img/common/';
    var B = data.imgBase ? core.src(data.imgBase) : '';
    var SVG = {
      nbSource: '<svg viewBox="0 0 24 24"><path d="M3.2 5.7A1.6 1.6 0 014.8 4.1h4.4l2 2.1h8A1.6 1.6 0 0121 7.8v10.5a1.6 1.6 0 01-1.6 1.6H4.8a1.6 1.6 0 01-1.6-1.6z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M7.5 11.2h9M7.5 14.9h5.6" stroke="currentColor" stroke-width="1.7" stroke-linecap="square"/></svg>',
      nbSourceOn: '<svg viewBox="0 0 24 24"><path fill-rule="evenodd" d="M3.2 5.7A1.6 1.6 0 014.8 4.1h4.4l2 2.1h8A1.6 1.6 0 0121 7.8v10.5a1.6 1.6 0 01-1.6 1.6H4.8a1.6 1.6 0 01-1.6-1.6zM7.2 10.4v1.7h9.6v-1.7zM7.2 14v1.7h5.6V14z" fill="currentColor"/></svg>',
      nbChat: '<svg viewBox="0 0 24 24"><path d="M3.4 4.6A1.6 1.6 0 015 3h9.4A1.6 1.6 0 0116 4.6v5.2a1.6 1.6 0 01-1.6 1.6H7.6l-4.2 3.8z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M18 8h1.4A1.6 1.6 0 0121 9.6v10.8l-3.8-3.4H9.6A1.6 1.6 0 018 15.4v-1.9h6.4A3.6 3.6 0 0018 9.9z" fill="currentColor"/></svg>',
      nbChatOn: '<svg viewBox="0 0 24 24"><path d="M3.4 4.6A1.6 1.6 0 015 3h9.4A1.6 1.6 0 0116 4.6v5.2a1.6 1.6 0 01-1.6 1.6H7.6l-4.2 3.8z" fill="currentColor"/><path d="M18 8h1.4A1.6 1.6 0 0121 9.6v10.8l-3.8-3.4H9.6A1.6 1.6 0 018 15.4v-1.9h6.4A3.6 3.6 0 0018 9.9z" fill="currentColor"/></svg>',
      nbStudio: '<svg viewBox="0 0 24 24"><path fill-rule="evenodd" d="M4.1 19.9a1.2 1.2 0 010-1.7L12.6 9.7a2 2 0 012.8 0l.9.9a2 2 0 010 2.8l-8.5 8.5a1.2 1.2 0 01-1.7 0zM12 12.4l-1.9 1.9 1.1 1.1 1.9-1.9z" fill="currentColor"/><path d="M18.4 2.6l1.1 2.5 2.5 1.1-2.5 1.1-1.1 2.5-1.1-2.5-2.5-1.1 2.5-1.1zM6.4 3.6l.9.9-.9.9-.9-.9zM18 14.4l.9.9-.9.9-.9-.9z" fill="currentColor"/></svg>',
      nbAudio: '<svg viewBox="0 0 24 24"><path d="M3 11.3v1.4M6.4 9v6M9.8 5.5v13M13.2 8.4v7.2M16.4 10.6v2.8"/><path d="M18.6 2.6l1 2.3 2.3 1-2.3 1-1 2.3-1-2.3-2.3-1 2.3-1z" fill="currentColor" stroke="none"/></svg>',
      nbVideo: '<svg viewBox="0 0 24 24"><path d="M8.4 3.2h7.2M6.4 5.6h11.2"/><rect x="3" y="8.2" width="18" height="12" rx="2.2"/><path d="M10.2 11.4v5.6l4.8-2.8z" fill="currentColor" stroke="none"/></svg>',
      nbCard: '<svg viewBox="0 0 24 24"><path d="M5 7.2l.7 9.9a2 2 0 002 1.9l10.7-.9"/><rect x="8" y="3.7" width="12" height="12" rx="2.2"/><path d="M14 7.6l.9 1.9 2.1.3-1.5 1.5.4 2.1-1.9-1-1.9 1 .4-2.1-1.5-1.5 2.1-.3z" fill="currentColor" stroke="none"/></svg>',
      nbQuiz: '<svg viewBox="0 0 24 24"><path d="M6.4 5.7H6A2.2 2.2 0 003.8 7.9v10a2.2 2.2 0 002.2 2.2h11.8"/><rect x="6.9" y="3.8" width="13.3" height="12.7" rx="2.2"/><path d="M11.5 8.6a2.3 2.3 0 014.4.8c0 1.7-2.2 1.9-2.2 3.6M13.7 14.6v.1"/></svg>',
      nbInfo: '<svg viewBox="0 0 24 24"><path d="M3.4 8.4h3.1V20H3.4zM9 11.6h3V20H9zM14.4 14.2h3V20h-3z" fill="currentColor" stroke="none"/><path d="M3.4 4.4h3.1v2.2H3.4zM9 7.8h3V10H9zM14.4 10.4h3v2.2h-3z" fill="currentColor" stroke="none"/></svg>',
      nbReport: '<svg viewBox="0 0 24 24"><path d="M6.4 5.7H6A2.2 2.2 0 003.8 7.9v10a2.2 2.2 0 002.2 2.2h11.8"/><path d="M11.7 3.8H9.2A2.2 2.2 0 007 6v8.4a2.2 2.2 0 002.2 2.2h9.1a2.2 2.2 0 002.2-2.2v-2.2"/><path d="M17.6 3.5l1 2.7 2.7 1-2.7 1-1 2.7-1-2.7-2.7-1 2.7-1z" fill="currentColor" stroke="none"/></svg>',
      nbFnSlide: '<svg viewBox="0 0 44 44"><rect x="4" y="9" width="36" height="26" rx="2"/><rect x="8" y="13" width="28" height="18"/></svg>',
      nbFnInfo: '<svg viewBox="0 0 44 44"><path d="M10 10v24M10 10h4v24M22 18v16M22 18h4v16M33 24v10M33 24h4v10"/></svg>',
      nbFnReport: '<svg viewBox="0 0 44 44"><path d="M8 14v24h22M14 8h16l4 4v18H14z"/><path d="M34 4l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/></svg>',
      nbFnAudio: '<svg viewBox="0 0 44 44"><path d="M8 20v4M14 14v16M20 8v28M26 16v12M32 12v20"/><path d="M38 6l1.5 3.5L43 11l-3.5 1.5L38 16l-1.5-3.5L33 11l3.5-1.5z"/></svg>',
      film: '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="1.7"/><path d="M6.2 6v12M17.8 6v12"/></svg>',
      wandS: '<svg viewBox="0 0 24 24"><g fill="currentColor" stroke="none"><path d="M7 2.8c.3 2.4 1.8 3.9 4.2 4.2-2.4.3-3.9 1.8-4.2 4.2-.3-2.4-1.8-3.9-4.2-4.2 2.4-.3 3.9-1.8 4.2-4.2z"/><path d="M3.6 15.6L5 17l-1.4 1.4L2.2 17zM17.5 3.6L18.9 5l-1.4 1.4L16.1 5z"/></g><path transform="translate(2.5 2.5)" d="M18.5 9.5l-9 9L6 19l.5-3.5 9-9z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>'
    };
    var refs = {};
    var av = data.avatar || { bg: '#5a9a2f', label: 'Y' };
    var shareIcon = data.shareIcon ? '<img class="gn-ico" src="' + B + data.shareIcon + '" alt="공유">' : I('share');
    var barIcons = {
      back: data.textIcons ? '<span>←</span>' : I('back'),
      share: '<span>' + shareIcon + '</span>',
      more: data.textIcons ? '<span>⋮</span>' : I('dotsV')
    };
    var TILES = [
      ['audio', SVG.nbAudio, 'AI 오디오 오버뷰'],
      ['video', SVG.nbVideo, 'AI 동영상 오버뷰'],
      ['slide', SVG.film, '슬라이드 자료'],
      ['card', SVG.nbCard, '플래시카드'],
      ['quiz', SVG.nbQuiz, '퀴즈'],
      ['info', SVG.nbInfo, '인포그래픽'],
      ['report', SVG.nbReport, '보고서']
    ].map(function (t) {
      return '<button type="button" class="gn-tile is-' + t[0] + '"' + (t[0] === 'slide' ? ' data-hit="slide"' : '') + '>' + t[1] + t[2] + '</button>';
    }).join('');
    var TOOLS = '<div class="gn-tools">' + I('copy') + I('thumbUp') + I('thumbDown') + '</div>';

    function topbar(title, idAttr) {
      return '<div class="gn-bar">' + barIcons.back + '<em' + (idAttr ? ' id="' + idAttr + '"' : '') + '>' + title + '</em>' + barIcons.share + barIcons.more + '</div>';
    }
    function tabsHtml(on, chatHit) {
      if (data.imgTabs) {
        return '<div class="gn-tabs">' +
          '<div' + (on === 'source' ? ' class="is-on"' : '') + '><img class="gn-tab-ico is-src" src="' + C + 'gn_tab_source.png" alt="">소스</div>' +
          '<div' + (on === 'chat' ? ' class="is-on is-cur"' : '') + (chatHit ? ' data-hit="chat"' : '') + '><img class="gn-tab-ico" src="' + C + 'gn_tab_chat.png" alt="">채팅</div>' +
          '<div' + (on === 'studio' ? ' class="is-on"' : '') + '><img class="gn-tab-ico" src="' + C + 'gn_tab_studio.png" alt="">스튜디오</div>' +
          '</div>';
      }
      var list = [['source', 'nbSource', 'nbSourceOn', '소스'], ['chat', 'nbChat', 'nbChatOn', '채팅'], ['studio', 'nbStudio', 'nbStudio', '스튜디오']];
      return '<div class="gn-tabs">' + list.map(function (t) {
        var active = on === t[0];
        return '<div' + (active ? ' class="is-on"' : '') + (t[0] === 'studio' && on === 'source' ? ' data-hit="studio"' : '') + '><span class="gn-ico-box">' + SVG[active ? t[2] : t[1]] + '</span>' + t[3] + '</div>';
      }).join('') + '</div>';
    }
    function sheetHtml() {
      var sh = data.sheet || {};
      var items = sh.items || [
        { icon: 'gn_src_file.png', label: 'PDF 파일', hit: 'file' },
        { icon: 'gn_src_photo.png', label: '사진' },
        { icon: 'gn_src_web.png', label: '웹사이트' },
        { icon: 'gn_src_text.png', label: '복사된 텍스트' },
        { icon: 'gn_src_play.png', label: 'Google Play 북' },
        { icon: 'gn_src_drive.png', label: 'Drive' }
      ];
      return '<div class="gn-dim"></div><div class="gn-sheet">' +
        '<span class="gn-sheet-x">✕</span>' +
        '<p class="gn-sheet-title">' + (sh.title || '다음에서 슬라이드 자료를 만드세요') + '</p>' +
        (sh.sub ? '<p class="gn-sheet-sub">' + sh.sub + '</p>' : '') +
        '<div class="gn-search">웹에서 소스를 찾으세요.<i>➤</i></div>' +
        '<p class="gn-note">또는 파일 업로드하기</p>' +
        '<div class="gn-list">' + items.map(function (it) {
          var tag = it.hit ? 'button type="button" data-hit="' + it.hit + '"' : 'div';
          var end = it.hit ? '</button>' : '</div>';
          return '<' + tag + '><img src="' + C + it.icon + '" alt="">' + it.label + end;
        }).join('') + '</div>' +
        '<p class="gn-foot">가져온 후 Drive 파일이 자동으로 동기화됩니다.</p>' +
        '</div>';
    }
    function urlHtml() {
      return '<div class="gn-sheet is-url">' +
        '<span class="gn-url-back">←</span><span class="gn-sheet-x" style="top:36px">✕</span>' +
        '<img class="gn-url-ico" src="' + B + 'src_icon_link.png" alt="">' +
        '<p class="gn-url-t">웹사이트 또는 YouTube URL</p>' +
        '<p class="gn-url-d">웹사이트 또는 YouTube 동영상 링크를 붙여넣어 소스로 추가하세요.</p>' +
        '<button type="button" class="gn-url-in" data-hit="url"><span id="gnUrlText">URL 붙여넣기</span></button>' +
        '<div class="gn-url-bullets">• 현재는 웹사이트에 표시되는 텍스트만 가져옵니다.<br>• 유료 기사는 지원되지 않습니다.<br>• YouTube의 경우 텍스트 스크립트만 가져옵니다.<br>• 공개 YouTube 동영상만 지원됩니다.<br>• 최근에 업로드된 동영상은 가져오지 못할 수 있습니다.</div>' +
        '<button type="button" class="gn-add" data-hit="addUrl">추가</button>' +
        '</div>';
    }
    function srcRowsHtml(rows) {
      return (rows || []).map(function (r) {
        var icon = '';
        if (r.spin) icon = '<i class="gn-spin"></i>';
        else if (r.pdf) icon = '<span class="gn-pdf">PDF</span>';
        else if (r.img) icon = '<img class="gn-thumb" src="' + B + r.img + '" alt="">';
        return '<div class="gn-src"' + (r.id ? ' id="' + r.id + '"' : '') + '>' + icon + '<span>' + r.label + '</span></div>';
      }).join('');
    }

    return {
      refs: refs,
      srcRowsHtml: srcRowsHtml,
      build: function (screen, frame) {
        var root = core.el('div', 'gn');
        var newHit = data.newHit || 'nb';
        var fabB = data.fabBottom || 140;
        var photos = data.photos || [];
        var suggs = data.suggs || ['오늘 지역별 강수량과<br>소나기 예보를 자세히 알려줘', '현재 기온 현황과 남부지방의<br>폭염 특보 상황이 궁금해'];
        var html =
          '<div class="gn-scr" data-s="home"><div class="app-home is-purple"><button type="button" class="app-icon is-dark" data-hit="app" aria-label="Gemini Notebook"><i><img src="' + core.legacy + 'img/app/gn_app_icon.png" alt=""></i>Notebook</button></div></div>' +
          '<div class="gn-scr" data-s="start"><div class="gn-bar is-clean"><em>Gemini Notebook</em><span><img src="' + C + 'gn_search.png" alt=""></span><span class="gn-avatar" style="background:' + av.bg + '">' + av.label + '</span></div>' +
            '<div class="gn-start-hero"><div class="gn-start-hero-ico"><img src="' + C + 'gn_start.png" alt=""></div><div class="gn-start-hero-t">시작하기</div><div class="gn-start-hero-s">아래에서 첫 번째 노트북을 만들어 보세요</div></div>' +
            '<div class="gn-fab" style="bottom:' + fabB + 'px"><span class="gn-cam"><img src="' + C + 'gn_photo.png" alt=""></span><button type="button" class="gn-btn" data-hit="' + newHit + '">＋ 새로 만들기</button></div></div>' +
          '<div class="gn-scr" data-s="sheet">' + sheetHtml() + '</div>' +
          '<div class="gn-scr" data-s="pick"><div class="gn-bar is-clean-sm"><em class="is-title">최근 파일</em></div><div class="gn-pick"></div></div>' +
          (photos.length ? '<div class="gn-scr" data-s="photoPick"><div class="gn-sheet is-photo"><p class="gn-photo-cap">최대 10장의 사진을 선택합니다.</p>' +
            '<div class="gn-photo-bar"><span class="gn-photo-x">✕</span><span class="gn-photo-seg"><b>사진</b><b>모음</b></span><button type="button" class="gn-check" data-hit="check" aria-label="선택 완료">✓</button></div>' +
            '<div class="gn-privacy"><span class="gn-privacy-ico"><img src="' + B + 'p13_photo.png" alt=""></span><span><b>사진에 비공개 접근</b><br>사용자의 사진 보관함이 여기에 나타나지만 ‘Notebook’ 앱은 오직 사용자가 선택한 항목에만 접근할 수 있습니다.<br><span class="gn-privacy-more">더 알아보기...</span></span></div>' +
            '<div class="gn-pgrid">' + photos.map(function (p) {
              return '<button type="button" class="gn-photo" data-correct="' + (p.ok ? 'true' : 'false') + '" aria-label="' + p.aria + '"><img src="' + B + p.img + '" alt=""></button>';
            }).join('') + '</div></div></div>' : '') +
          '<div class="gn-scr" data-s="sources">' + topbar('', 'gnNbTitle') +
            '<div class="gn-sec"><span>소스</span><span>' + (data.textIcons ? '☰ &nbsp;⋮' : I('dotsV')) + '</span></div>' +
            '<div class="gn-srcs"></div>' +
            (data.hasMsg ? '<p class="gn-msg"></p>' : '') +
            '<div class="gn-fab"' + (data.noTabs && data.fabBottom ? ' style="bottom:' + fabB + 'px"' : '') + '><span class="gn-cam"><img src="' + C + 'gn_photo.png" alt=""></span><button type="button" class="gn-btn gn-add-btn" data-hit="add">＋ 소스 추가</button><span class="gn-btn gn-add-dummy">＋ 소스 추가</span></div>' +
            (data.noTabs ? '' : tabsHtml('source', true)) + '</div>' +
          (data.guideFuncs ? '<div class="gn-scr" data-s="guide"><div class="gn-guide"><h4>스튜디오</h4>' + data.guideFuncs.map(function (fn) {
            return '<button type="button" class="gn-gbtn is-' + fn.k + '" data-k="' + fn.k + '">' + (SVG[fn.icon] || '') + fn.label + '<i class="icon-check"></i></button>';
          }).join('') + '</div></div>' : '') +
          '<div class="gn-scr" data-s="studio">' + topbar('', 'gnStTitle') +
            '<div class="gn-grid-title">새로 생성</div><div class="gn-grid">' + TILES + '</div>' +
            '<div class="gn-empty">' + SVG.nbStudio + '스튜디오 출력이 여기에 저장됩니다</div>' +
            '<div class="gn-gen"><div class="gn-gen-card">' + SVG.film + '<div><b>생성 중…</b><small>잠시 후 다시 시도해 주세요</small></div></div><span class="gn-ghost">닫기</span></div>' +
            '<button type="button" class="gn-out" data-hit="open">' + SVG.film + '<div><b></b><small>소스 2개 • 방금</small></div></button>' +
            tabsHtml('studio') + '</div>' +
          '<div class="gn-scr" data-s="settings"><div class="gn-set">' + I('x', 'class="gn-set-x"') +
            '<div class="gn-set-ico">' + SVG.wandS + '</div><p class="gn-set-title">슬라이드 맞춤설정</p>' +
            '<p class="gn-set-lab">언어</p><div class="gn-chips"><span class="gn-chip">한국어(기본)</span></div>' +
            '<p class="gn-set-lab">소스</p><div class="gn-chips"><span class="gn-chip">2</span></div>' +
            '<p class="gn-set-lab">프롬프트</p><div class="gn-text">질문에 답하면 프롬프트가 여기에 만들어져요.</div>' +
            '<button type="button" class="gn-go" data-hit="go">생성</button></div></div>' +
          '<div class="gn-scr" data-s="view"><div class="gn-view"><div class="gn-view-bar">' + I('back') + '<i></i>' + I('share') + I('dotsV') + '</div>' +
            '<div class="gn-view-body"></div><div class="gn-view-meta"><b></b><small>소스 2개 • 방금</small></div>' +
            '<button type="button" class="gn-go" data-hit="save">저장하기</button></div></div>' +
          (data.chatTitle ? '<div class="gn-scr" data-s="urlInput">' + urlHtml() + '</div>' +
          '<div class="gn-scr" data-s="recents"><div class="gn-rec-left"></div>' +
            '<button type="button" class="gn-rec-card" data-hit="youtube"><img src="' + B + 'p18_youtube.jpg" alt="YouTube"></button>' +
            '<span class="gn-rec-badge"><img src="' + B + 'src_icon_youtube.png" alt=""></span><div class="gn-rec-right"></div>' +
            '<div class="gn-rec-close"><span>모두 닫기</span></div>' +
            '<div class="gn-rec-dock"><span style="background:#99130a"><img src="' + B + 'src_icon_etc1.png" alt=""></span><span style="background:#fff"><img src="' + B + 'src_icon_etc2.png" alt=""></span><span style="background:#111"><img src="' + B + 'src_icon_etc3.png" alt=""></span><span style="background:#fee500"><img src="' + B + 'src_icon_etc4.png" alt=""></span></div></div>' +
          '<div class="gn-scr" data-s="ytVideo"><div class="gn-yt-video" style="background-image:url(\'' + B + 'p18_youtube.jpg\')"></div><button type="button" class="gn-yt-more" data-hit="more" aria-label="더보기"></button></div>' +
          '<div class="gn-scr" data-s="ytShare"><div class="gn-yt-top"><span>‹</span><span class="gn-yt-q">날씨<b>✕</b></span><span>🎤</span><span>⋮</span></div>' +
            '<div class="gn-yt-body"><div class="gn-yt-banner">동해안·제주 5~30㎜ 비<br><span>충청·남부 소나기</span></div>' +
            '<div class="gn-yt-info"><span class="gn-yt-chan">📺</span><span>[날씨] 동해안·제주 5~30㎜ 비..충청·남부 소나기 / SBS 모닝와이드 1부<br><span class="gn-yt-meta">SBS 뉴스 · 조회수 1.1만회 · 6시간 전</span></span></div>' +
            '<div class="gn-yt-thumb" style="background-image:url(\'' + B + 'p19_news.jpg\')"></div></div>' +
            '<div class="gn-yt-dim"></div><div class="gn-yt-sheet"><div class="gn-yt-handle"></div><p class="gn-yt-stitle">공유</p>' +
            '<div class="gn-yt-apps"><span><span class="gn-yt-app-ico" style="background:#111"><img src="' + B + 'src_icon_etc3.png" alt=""></span>X</span><span><span class="gn-yt-app-ico" style="background:#fff"><img src="' + B + 'src_icon_gmail.png" alt=""></span>Gmail</span><span><span class="gn-yt-app-ico" style="background:var(--c-cv-rgb-g)">💬</span>메시지</span><span><span class="gn-yt-app-ico" style="background:var(--gn-yt-btn)">⋯</span>더보기</span></div>' +
            '<div class="gn-yt-acts"><button type="button" class="gn-yt-copy" data-hit="copy"><span class="gn-yt-act-ico">⧉</span>링크 복사</button><div class="gn-yt-act-row"><span class="gn-yt-act-ico">✎</span>게시물 작성</div></div></div>' +
            '<div class="gn-toast gn-off" id="gnToast">클립보드에 복사됨</div></div>' +
          '<div class="gn-scr" data-s="chatLearn">' + topbar(data.chatTitle || '') +
            '<div class="gn-learn-body"><span class="gn-hl gn-learn-ico">🌡️</span><p class="gn-learn-t">' + (data.chatTitle || '') + '</p><p class="gn-learn-s">소스 4개</p>' +
            '<div class="gn-hl gn-skel"><i style="width:80%"></i><i style="width:100%"></i><i style="width:60%"></i></div>' +
            '<p class="gn-disc" style="margin-top:30px">Gemini Notebook은 부정확할 수 있으므로 다시 한번 확인하세요.</p></div>' +
            '<div class="gn-chat-in">소스 4개 요청…<span>' + SVG.nbSource + '4</span></div>' +
            tabsHtml('chat') + '</div>' +
          '<div class="gn-scr" data-s="chatSummary">' + topbar(data.chatTitle || '') +
            '<div class="gn-scroll"><p class="gn-scroll-title">' + (data.chatTitle || '') + '</p><p class="gn-scroll-src">소스 4개</p>' +
            '<p class="gn-scroll-body">' + (data.summaryHtml || '') + '</p>' + TOOLS +
            '<div class="gn-audio">' + SVG.nbFnAudio + 'AI 오디오 오버뷰</div>' +
            '<div class="gn-suggs"><span class="gn-sugg">' + suggs[0] + '</span><span class="gn-sugg">' + suggs[1] + '</span></div>' +
            '<p class="gn-disc" style="margin:18px 14px 12px">Gemini Notebook은 부정확할 수 있으므로 다시 한번 확인하세요.</p></div>' +
            '<button type="button" class="gn-chat-in" data-hit="ask">질문하거나 창작하세요<span>' + SVG.nbSource + '4</span></button>' +
            tabsHtml('chat') + '</div>' +
          '<div class="gn-scr" data-s="chatCompose">' + topbar(data.chatTitle || '') +
            '<div style="position:absolute;left:0;right:0;top:118px">' + TOOLS + '</div>' +
            '<div class="gn-audio" style="position:absolute;left:0;right:0;top:166px;margin:0 14px">' + SVG.nbFnAudio + 'AI 오디오 오버뷰</div>' +
            '<div class="gn-suggs" style="position:absolute;left:0;right:0;top:230px;margin:0 14px"><span class="gn-sugg">' + suggs[0] + '</span><span class="gn-sugg">' + suggs[1] + '</span></div>' +
            '<p class="gn-disc" style="position:absolute;left:0;right:0;top:356px">Gemini Notebook은 부정확할 수 있으므로 다시 한번 확인하세요.</p>' +
            '<div class="gn-input"><span id="gnComposeText"></span><div class="gn-count"><span>' + SVG.nbSource + '4 ▾</span><b>➤</b></div></div>' +
            (core.kbdCj ? core.kbdCj() : '') + '</div>' +
          '<div class="gn-scr" data-s="chatAnswer">' + topbar(data.chatTitle || '') +
            '<div class="gn-ask"><span id="gnAskQ"></span></div>' +
            '<div class="gn-think" id="gnWait"><div class="gn-think-head"><img src="' + C + 'logo_gemini.png" alt=""><span>답변을 만들고 있어요</span></div><i style="width:92%"></i><i style="width:78%"></i><i style="width:60%"></i></div>' +
            '<div class="gn-stream gn-off" id="gnAnswer"><div id="gnAnswerText"></div></div>' +
            '<div class="gn-chat-in">질문하거나 창작하세요<span>' + SVG.nbSource + '4 ▾</span></div>' +
            tabsHtml('chat') + '</div>' : '');

        root.innerHTML = html;
        screen.appendChild(root);
        refs.root = root;
        refs.screen = screen;
        refs.frame = frame;
        refs.status = screen.querySelector('.phone-status');
        refs.statusTime = refs.status.querySelector('span');
        refs.statusBat = refs.status.querySelector('em');
        refs.pick = root.querySelector('.gn-pick');
        refs.nbTitle = root.querySelector('#gnNbTitle');
        refs.stTitle = root.querySelector('#gnStTitle');
        refs.srcs = root.querySelector('.gn-srcs');
        refs.msg = root.querySelector('.gn-msg');
        refs.guide = root.querySelector('.gn-guide');
        refs.addBtn = root.querySelector('.gn-add-btn');
        refs.addDummy = root.querySelector('.gn-add-dummy');
        refs.studioEmpty = root.querySelector('.gn-empty');
        refs.studioGen = root.querySelector('.gn-gen');
        refs.studioOut = root.querySelector('.gn-out');
        refs.promptText = root.querySelector('.gn-text');
        refs.goBtn = root.querySelector('[data-hit="go"]');
        refs.viewBody = root.querySelector('.gn-view-body');
        refs.viewMetaTitle = root.querySelector('.gn-view-meta b');
        refs.saveBtn = root.querySelector('[data-hit="save"]');
        refs.urlText = root.querySelector('#gnUrlText');
        refs.addUrlBtn = root.querySelector('[data-hit="addUrl"]');
        refs.toast = root.querySelector('#gnToast');
        refs.composeText = root.querySelector('#gnComposeText');
        refs.askQ = root.querySelector('#gnAskQ');
        refs.wait = root.querySelector('#gnWait');
        refs.answer = root.querySelector('#gnAnswer');
        refs.answerText = root.querySelector('#gnAnswerText');
        refs.photoChecks = root.querySelectorAll('.gn-photo');
        refs.photoDone = root.querySelector('[data-hit="check"]');
      },
      render: function (ctx) {
        if (!refs.nav) {
          refs.nav = refs.screen.querySelector('.phone-nav');
          if (refs.nav) {
            var backBtn = core.el('button', 'gn-navbtn');
            backBtn.type = 'button';
            backBtn.dataset.hit = 'back';
            backBtn.setAttribute('aria-label', '뒤로');
            refs.nav.insertBefore(backBtn, refs.nav.firstChild);
            core.hitPad(backBtn, 'back', ctx.page.hot);
            refs.navBack = backBtn;
          }
        }
        var s = ctx.step;
        var name = s.screen;
        if (s.time) refs.statusTime.textContent = s.time;
        if (s.battery) refs.statusBat.textContent = s.battery;
        refs.status.classList.toggle('is-dark', name !== 'ytVideo' && name !== 'ytShare');
        if (refs.nav) {
          refs.nav.classList.toggle('is-dark', name === 'recents' || name === 'ytVideo');
          refs.nav.classList.toggle('gn-off', !!data.noNav || name === 'chatCompose');
          if (refs.navBack) refs.navBack.classList.remove('is-ready');
        }
        refs.root.className = 'gn' + (name === 'ytShare' ? ' is-dark' : '') + (name === 'photoPick' || name === 'urlInput' ? ' is-dim' : '') + (name === 'recents' ? ' is-recents' : '') + (name === 'ytVideo' ? ' is-yt' : '');
        Array.prototype.forEach.call(refs.root.querySelectorAll('.gn-scr'), function (el) {
          var key = el.dataset.s;
          var show = key === name || (key === 'studio' && (name === 'studioGen' || name === 'studioOut'));
          el.classList.toggle('is-on', show);
        });
        if (name === 'sources') {
          refs.nbTitle.textContent = s.nbTitle || '제목 없는 노트북';
          if (s.sources) refs.srcs.innerHTML = srcRowsHtml(s.sources);
          var canAdd = !!s.canAdd;
          refs.addBtn.style.display = canAdd ? 'inline-flex' : 'none';
          refs.addDummy.style.display = canAdd ? 'none' : 'inline-flex';
        }
        if (name === 'studio' || name === 'studioGen' || name === 'studioOut') {
          refs.stTitle.textContent = s.nbTitle || '';
          refs.studioEmpty.classList.toggle('gn-off', name !== 'studio');
          refs.studioGen.classList.toggle('gn-off', name !== 'studioGen');
          refs.studioOut.classList.toggle('gn-off', name !== 'studioOut');
          if (name === 'studioOut') refs.studioOut.querySelector('b').textContent = s.nbTitle || '';
        }
        if (name === 'settings') {
          refs.goBtn.classList.toggle('gn-off', !s.showGo);
          if (s.prompt) refs.promptText.textContent = s.prompt;
        }
        if (name === 'view') {
          refs.viewMetaTitle.textContent = s.nbTitle || '';
          refs.saveBtn.classList.toggle('gn-off', !s.showSave);
        }
        if (name === 'urlInput') {
          refs.urlText.textContent = 'URL 붙여넣기';
          refs.addUrlBtn.classList.remove('is-ready');
        }
        if (name === 'ytShare') {
          refs.toast.classList.add('gn-off');
        }
        if (name === 'photoPick') {
          Array.prototype.forEach.call(refs.photoChecks, function (p) { p.classList.remove('is-on'); });
          refs.photoDone.classList.remove('is-ready');
        }
        if (name === 'chatAnswer') {
          refs.wait.classList.remove('gn-off');
          refs.answer.classList.add('gn-off');
          refs.answerText.innerHTML = '';
        }
      }
    };
  }
};
