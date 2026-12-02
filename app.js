/* ============================================================
   页面逻辑
   ============================================================ */
(function () {
  'use strict';

  var CITIES = [
    ['北京', 116.41], ['上海', 121.47], ['天津', 117.20], ['重庆', 106.55],
    ['广州', 113.26], ['深圳', 114.06], ['东莞', 113.75], ['佛山', 113.12],
    ['珠海', 113.58], ['汕头', 116.68], ['惠州', 114.41], ['中山', 113.39],
    ['杭州', 120.15], ['宁波', 121.55], ['温州', 120.70], ['绍兴', 120.58],
    ['嘉兴', 120.76], ['金华', 119.65], ['台州', 121.42], ['义乌', 120.08],
    ['南京', 118.80], ['苏州', 120.62], ['无锡', 120.30], ['常州', 119.97],
    ['南通', 120.89], ['徐州', 117.28], ['扬州', 119.41], ['昆山', 120.98],
    ['成都', 104.07], ['绵阳', 104.68], ['德阳', 104.40], ['宜宾', 104.64],
    ['武汉', 114.31], ['宜昌', 111.29], ['襄阳', 112.14], ['荆州', 112.24],
    ['长沙', 112.94], ['株洲', 113.13], ['衡阳', 112.57], ['岳阳', 113.13],
    ['郑州', 113.63], ['洛阳', 112.45], ['开封', 114.31], ['南阳', 112.53],
    ['济南', 117.00], ['青岛', 120.38], ['烟台', 121.39], ['潍坊', 119.16],
    ['临沂', 118.35], ['淄博', 118.05], ['威海', 122.12],
    ['西安', 108.95], ['咸阳', 108.71], ['宝鸡', 107.14], ['榆林', 109.73],
    ['沈阳', 123.43], ['大连', 121.62], ['鞍山', 122.99], ['锦州', 121.13],
    ['长春', 125.32], ['吉林', 126.55], ['哈尔滨', 126.53], ['大庆', 125.10],
    ['石家庄', 114.51], ['唐山', 118.18], ['保定', 115.46], ['邯郸', 114.49],
    ['太原', 112.55], ['大同', 113.30], ['临汾', 111.52],
    ['合肥', 117.28], ['芜湖', 118.38], ['蚌埠', 117.39], ['安庆', 117.05],
    ['福州', 119.30], ['厦门', 118.09], ['泉州', 118.68], ['漳州', 117.65],
    ['南昌', 115.89], ['赣州', 114.94], ['九江', 115.99],
    ['昆明', 102.83], ['大理', 100.27], ['曲靖', 103.80],
    ['贵阳', 106.63], ['遵义', 106.93],
    ['南宁', 108.37], ['桂林', 110.29], ['柳州', 109.42],
    ['海口', 110.20], ['三亚', 109.51],
    ['兰州', 103.83], ['天水', 105.72],
    ['西宁', 101.78], ['银川', 106.28], ['乌鲁木齐', 87.62], ['拉萨', 91.11],
    ['呼和浩特', 111.75], ['包头', 109.84], ['鄂尔多斯', 109.78],
    ['香港', 114.17], ['澳门', 113.55], ['台北', 121.52], ['高雄', 120.31],
    ['新加坡', 103.82], ['吉隆坡', 101.69], ['东京', 139.69], ['首尔', 126.98],
    ['纽约', -74.01], ['洛杉矶', -118.24], ['旧金山', -122.42], ['西雅图', -122.33],
    ['伦敦', -0.13], ['巴黎', 2.35], ['柏林', 13.40], ['悉尼', 151.21],
    ['墨尔本', 144.96], ['多伦多', -79.38], ['温哥华', -123.12], ['迪拜', 55.27]
  ];

  var WX_CLASS = { 木: 'wx-mu', 火: 'wx-huo', 土: 'wx-tu', 金: 'wx-jin', 水: 'wx-shui' };
  var WX_COLOR = { 木: '#4A7A57', 火: '#B04A34', 土: '#9A7434', 金: '#9C8455', 水: '#39637F' };
  var NUM_CN = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];

  var state = { calendar: 'solar', gender: '男', chart: null, reading: null, dySel: 0 };

  function $(s) { return document.querySelector(s); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  /* ---------- 初始化 ---------- */
  function init() {
    var ySel = $('#fYear'), mSel = $('#fMonth'), dSel = $('#fDay');
    var now = new Date().getFullYear();
    var html = '';
    for (var y = 1900; y <= 2100; y++) html += '<option value="' + y + '"' + (y === 1995 ? ' selected' : '') + '>' + y + ' 年</option>';
    ySel.innerHTML = html;
    html = '';
    for (var m = 1; m <= 12; m++) html += '<option value="' + m + '"' + (m === 6 ? ' selected' : '') + '>' + m + ' 月</option>';
    mSel.innerHTML = html;
    fillDays();

    var hSel = $('#fHour'), miSel = $('#fMin');
    html = '';
    for (var hh = 0; hh < 24; hh++) html += '<option value="' + hh + '"' + (hh === 12 ? ' selected' : '') + '>' + pad(hh) + '</option>';
    hSel.innerHTML = html;
    html = '';
    for (var mm = 0; mm < 60; mm++) html += '<option value="' + mm + '">' + pad(mm) + '</option>';
    miSel.innerHTML = html;

    var citySel = $('#fCity'), ch = '';
    CITIES.forEach(function (c) { ch += '<option value="' + c[1] + '"' + (c[0] === '上海' ? ' selected' : '') + '>' + c[0] + '</option>'; });
    citySel.innerHTML = ch;
    $('#fLon').value = '121.47';

    ySel.onchange = mSel.onchange = fillDays;
    citySel.onchange = function () { $('#fLon').value = citySel.value; };

    bindSeg('#segCalendar', function (v) { state.calendar = v; $('#leapTip').style.display = v === 'lunar' ? 'block' : 'none'; });
    bindSeg('#segGender', function (v) { state.gender = v; });

    $('#fTimeKnown').onchange = function () {
      var off = this.value === '0';
      $('#fHour').disabled = off; $('#fMin').disabled = off;
      if (off) { $('#fHour').value = '12'; $('#fMin').value = '0'; }
    };
    $('#btnGo').onclick = run;
  }

  function fillDays() {
    var y = +$('#fYear').value, m = +$('#fMonth').value;
    var dim = new Date(y, m, 0).getDate();
    var d = +($('#fDay').value || 1);
    var html = '';
    for (var i = 1; i <= dim; i++) html += '<option value="' + i + '"' + (i === Math.min(d, dim) ? ' selected' : '') + '>' + i + ' 日</option>';
    $('#fDay').innerHTML = html;
  }

  function bindSeg(sel, cb) {
    var box = $(sel);
    box.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      [].forEach.call(box.querySelectorAll('button'), function (x) { x.classList.remove('on'); });
      b.classList.add('on'); cb(b.dataset.v);
    });
  }

  /* ---------- 排盘 ---------- */
  function run() {
    var err = $('#fErr'); err.style.display = 'none';
    var y = +$('#fYear').value, m = +$('#fMonth').value, d = +$('#fDay').value;
    var th = +$('#fHour').value, tm = +$('#fMin').value;
    var known = $('#fTimeKnown').value === '1';
    var lon = parseFloat($('#fLon').value) || 120;
    var useTST = $('#fTST').checked;
    var leap = $('#fLeap').checked;

    if (m === 2 && d === 29 && !(y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0))) {
      err.textContent = '该年 2 月没有 29 日，请检查日期'; err.style.display = 'block'; return;
    }

    var chart;
    try {
      chart = window.BaziEngine.buildChart({
        y: y, m: m, d: d, h: th, mi: tm, gender: state.gender, lon: lon,
        useTST: useTST, calendar: state.calendar, leap: leap, ziRule: '23'
      });
    } catch (e) {
      err.textContent = '排盘出错：' + e.message; err.style.display = 'block'; return;
    }
    if (!chart || chart.error) {
      err.textContent = chart && chart.error ? chart.error : '排盘失败，请检查输入';
      err.style.display = 'block'; return;
    }
    chart.timeKnown = known;

    var reading = window.BaziReading.build(chart);
    state.chart = chart; state.reading = reading;

    // 默认选中当前大运
    var nowYear = new Date().getFullYear();
    var age = nowYear - chart.input.y;
    var idx = 0;
    chart.dayun.list.forEach(function (d2, i) { if (age >= d2.startAge - 0.5) idx = i; });
    state.dySel = idx;

    render();
    showChart();
  }

  /* ---------- 渲染 ---------- */
  function render() {
    var c = state.chart, r = state.reading;
    var out = [];

    /* 头部 */
    var genderTxt = c.input.gender + '命';
    out.push('<div class="rhead">');
    out.push('<div><h2>' + c.pillars[2].gan + c.pillars[2].zhi + '日 · ' + c.dayMaster.wx + '命</h2>');
    out.push('<div class="sub"><b>' + c.solarText + '</b> 　' + c.lunarText + (c.input.gender ? '　' + genderTxt : '') +
      '<br>出生地经度 ' + c.input.lon.toFixed(2) + '°E 　真太阳时 <b>' + pad(c.chartTime.h) + ':' + pad(c.chartTime.mi) + '</b>' +
      (c.tst.offset ? '（' + (c.tst.offset > 0 ? '+' : '') + c.tst.offset + ' 分）' : '（未校正）') +
      '<br>' + c.monthJie.name + '后（' + c.pillars[1].zhi + '月）　' + (c.dayun.forward ? '顺行' : '逆行') + '排运' +
      (c.timeKnown ? '' : '<br><span style="color:var(--zhu)">时辰不详，时柱仅供参考</span>') + '</div></div>');
    out.push('</div>');

    out.push('<div class="quick">' + r.quick.map(function (q) { return '<span>' + esc(q) + '</span>'; }).join('') + '</div>');

    /* 四柱 */
    var cols = ['年柱', '月柱', '日柱', '时柱'];
    out.push('<div class="pan" style="margin-top:18px">');
    out.push('<div class="pan-top"><div>四柱</div>' + cols.map(function (n, i) {
      return '<div class="' + (i === 2 ? 'day' : '') + '">' + n + '</div>';
    }).join('') + '</div>');

    function row(label, fn) {
      var s = '<div class="pan-lab">' + label + '</div>';
      c.pillars.forEach(function (p, i) {
        s += '<div class="pan-cell' + (i === 2 ? ' daycol' : '') + '">' + fn(p, i) + '</div>';
      });
      return s;
    }

    out.push('<div class="pan-body">');
    out.push(row('十神', function (p) { return '<span class="pill' + (p.ganSS === '日主' ? ' zhu' : '') + '">' + p.ganSS + '</span>'; }));
    out.push(row('天干', function (p) { return '<span class="gz-big ' + WX_CLASS[p.ganWx] + '">' + p.gan + '</span>'; }));
    out.push(row('地支', function (p) { return '<span class="gz-big ' + WX_CLASS[p.zhiWx] + '">' + p.zhi + '</span>'; }));
    out.push(row('藏干', function (p) {
      return '<span class="hide-line">' + p.hide.map(function (h) {
        return '<span class="' + WX_CLASS[h.gan] + '">' + h.gan + '</span><i>' + h.ss + '</i>';
      }).join('　') + '</span>';
    }));
    out.push(row('纳音', function (p) { return '<span style="font-size:11.5px;color:var(--ink-2)">' + p.nayin + '</span>'; }));
    out.push(row('星运', function (p) { return '<span style="font-size:11.5px">' + p.cs + '</span>'; }));
    out.push(row('自坐', function (p) { return '<span style="font-size:11.5px">' + p.zizuo + '</span>'; }));
    out.push(row('空亡', function (p) { return '<span style="font-size:11.5px;color:var(--muted)">' + p.kong + '</span>'; }));
    out.push('</div></div>');

    /* 五行 */
    var wxOrder = ['木', '火', '土', '金', '水'];
    out.push('<div class="panel"><div class="panel-h"><h3>五行力量</h3><span>按天干与藏干加权 · 月令加倍</span></div><div class="bars">');
    wxOrder.forEach(function (w) {
      var p = c.wuxing.pct[w];
      out.push('<div class="bar-row"><span class="' + WX_CLASS[w] + '" style="font-family:var(--serif)">' + w + '</span>' +
        '<span class="bar-track"><i class="bar-fill" style="width:' + Math.max(2, p * 100).toFixed(1) + '%;background:' + WX_COLOR[w] + '"></i></span>' +
        '<span class="bar-num">' + (p * 100).toFixed(0) + '%</span></div>');
    });
    out.push('</div>');

    out.push('<div class="metrics">');
    out.push('<div class="metric"><b>日主</b><strong>' + c.pillars[2].gan + ' ' + c.dayMaster.wx + '</strong><i>' + c.dayMaster.yy + '干</i></div>');
    out.push('<div class="metric"><b>旺衰</b><strong>' + c.strength.level + '</strong><i>同党 ' + Math.round(c.strength.ratio * 100) + '%</i></div>');
    out.push('<div class="metric"><b>格局</b><strong style="font-size:16px">' + c.pattern.name + '</strong><i>月令取格</i></div>');
    out.push('<div class="metric"><b>喜用</b><strong>' + c.xiyong.xi.join(' ') + '</strong><i>忌 ' + c.xiyong.ji.join(' ') + '</i></div>');
    out.push('</div>');

    out.push('<div style="margin-top:14px;font-size:13px;color:var(--ink-2);line-height:1.9">' + esc(c.strength.desc) + '</div>');
    out.push('</div>');

    /* 神煞 */
    if (c.shensha.length) {
      out.push('<div class="panel"><div class="panel-h"><h3>神煞</h3><span>共 ' + c.shensha.length + ' 项</span></div><div class="chips">');
      c.shensha.forEach(function (s) {
        out.push('<span class="chip" title="' + esc(s.note) + '"><b>' + s.name + '</b><span class="c-where">' + s.where + '</span></span>');
      });
      out.push('</div><div class="tip" style="margin-top:10px">神煞只作辅助参考，不单独断事；点击可看简要含义。</div></div>');
    }

    /* 大运 */
    out.push('<div class="panel"><div class="panel-h"><h3>大运</h3><span>' + c.dayun.qi.year + ' 岁' + (c.dayun.qi.month ? ' ' + c.dayun.qi.month + ' 个月' : '') + '起运 · ' + (c.dayun.forward ? '顺行' : '逆行') + '</span></div>');
    out.push('<div class="dy-scroll" id="dyScroll">');
    c.dayun.list.forEach(function (d, i) {
      out.push('<div class="dy' + (i === state.dySel ? ' on' : '') + '" data-i="' + i + '">' +
        '<div class="dy-gz">' + d.gz + '</div>' +
        '<div class="dy-ss">' + d.ss + '</div>' +
        '<div class="dy-age">' + Math.round(d.startAge) + ' 岁</div>' +
        '<div class="dy-yr">' + d.startYear + '</div></div>');
    });
    out.push('</div>');
    out.push('<div id="dyNote" class="dy-note"></div>');
    out.push('<div class="panel-h" style="margin:20px 0 10px"><h3 style="font-size:14px">流年</h3><span id="lnRange"></span></div>');
    out.push('<div class="ln-grid" id="lnGrid"></div>');
    out.push('<div id="lnNote" class="dy-note" style="display:none"></div>');
    out.push('</div>');

    /* 解读 */
    out.push('<div class="panel" style="padding-top:8px;padding-bottom:8px">');
    r.sections.forEach(function (s, i) {
      out.push('<div class="read-sec">');
      out.push('<div class="read-h"><span class="num">' + (NUM_CN[i] || (i + 1)) + '</span><h3>' + s.title + '</h3><span class="lead">' + esc(s.lead) + '</span></div>');
      if (s.stats) {
        out.push('<div class="read-stats">' + s.stats.map(function (x) { return '<div>' + x.k + '<b>' + x.v + '</b></div>'; }).join('') + '</div>');
      }
      s.paras.forEach(function (p) { out.push('<p>' + esc(p) + '</p>'); });
      out.push('</div>');
    });
    out.push('</div>');

    /* 逻辑链 */
    out.push('<div class="panel"><div class="panel-h"><h3>本盘推演过程</h3><span>每一步都可核对</span></div><div class="logic">');
    out.push(logicItem('输入', '公历 ' + c.input.y + '-' + pad(c.input.m) + '-' + pad(c.input.d) + ' ' + pad(c.input.h) + ':' + pad(c.input.mi) +
      '，出生地经度 ' + c.input.lon.toFixed(2) + '°E，' + c.input.gender + '命。'));
    out.push(logicItem('定时', c.tst.offset ?
      '经度时差 ' + (c.tst.lonOffset > 0 ? '+' : '') + c.tst.lonOffset + ' 分，均时差 ' + (c.tst.eot > 0 ? '+' : '') + c.tst.eot + ' 分，合计 <code>' + (c.tst.offset > 0 ? '+' : '') + c.tst.offset + ' 分</code> → 真太阳时 <code>' + pad(c.chartTime.h) + ':' + pad(c.chartTime.mi) + '</code>。'
      : '未启用真太阳时校正，按东经 120° 标准时起盘。'));
    out.push(logicItem('节令', '排盘时刻落在「' + c.monthJie.name + '」之后，月支取 <code>' + c.pillars[1].zhi + '</code>；年柱以立春为界，取 <code>' + c.pillars[0].gz + '</code>。'));
    out.push(logicItem('日时', '儒略日序数推算日柱为 <code>' + c.pillars[2].gz + '</code>；以日干「' + c.pillars[2].gan + '」起五鼠遁，' + c.pillars[3].zhi + '时得 <code>' + c.pillars[3].gz + '</code>。'));
    out.push(logicItem('量力', '同党（比劫+印）占比 <code>' + Math.round(c.strength.ratio * 100) + '%</code>，判为「' + c.strength.level + '」；喜用取 <code>' + c.xiyong.xi.join('、') + '</code>。'));
    out.push(logicItem('推运', (c.input.gender === '男' ? (c.dayMaster.yy === '阳' ? '阳年男命' : '阴年男命') : (c.dayMaster.yy === '阳' ? '阳年女命' : '阴年女命')) +
      '，大运' + (c.dayun.forward ? '顺排' : '逆排') + '；距' + (c.dayun.forward ? '下一节' : '上一节') + '折合 <code>' + c.dayun.qi.year + ' 岁 ' + c.dayun.qi.month + ' 个月</code> 起运。'));
    out.push(logicItem('成文', '将日主、旺衰、格局、十神分布、夫妻宫与当前大运代入断语规则库，生成上方七个板块。'));
    out.push('</div></div>');

    out.push('<div class="disc-box">' + esc(r.disclaimer) + '<br><br>数据与算法：节气时刻表覆盖 1900–2100（分钟级精度），四柱、农历、大运均与标准历法库交叉校验通过。</div>');

    $('#resultBody').innerHTML = out.join('');

    /* 交互绑定 */
    bindDayun();
    renderDayunNote();
  }

  function logicItem(k, v) {
    return '<div class="logic-item"><b>' + k + '</b><p>' + v + '</p></div>';
  }

  function bindDayun() {
    var scroll = $('#dyScroll');
    if (!scroll) return;
    scroll.addEventListener('click', function (e) {
      var el = e.target.closest('.dy'); if (!el) return;
      state.dySel = +el.dataset.i;
      [].forEach.call(scroll.querySelectorAll('.dy'), function (x) { x.classList.remove('on'); });
      el.classList.add('on');
      renderDayunNote();
    });
  }

  function renderDayunNote() {
    var c = state.chart, d = c.dayun.list[state.dySel];
    if (!d) return;
    var texts = window.BaziReading.texts;
    $('#dyNote').textContent = d.gz + '运（' + Math.round(d.startAge) + '–' + Math.round(d.startAge + 10) + ' 岁，' + d.startYear + '–' + (d.startYear + 9) + '）：' + (texts.SS_YUN[d.ss] || '');

    var grid = $('#lnGrid'), html = '';
    var years = [];
    for (var i = 0; i < 10; i++) years.push(d.startYear + i);
    years.forEach(function (y) {
      var idx = ((y - 4) % 60 + 60) % 60;
      var g = '甲乙丙丁戊己庚辛壬癸'[idx % 10], z = '子丑寅卯辰巳午未申酉戌亥'[idx % 12];
      var ss = window.BaziEngine.shiShen(c.pillars[2].gan, g);
      html += '<div class="ln" data-y="' + y + '" data-ss="' + ss + '"><b>' + g + z + '</b><span>' + y + ' · ' + ss + '</span></div>';
    });
    grid.innerHTML = html;
    $('#lnRange').textContent = d.startYear + '–' + (d.startYear + 9);
    $('#lnNote').style.display = 'none';

    // 自动选中当前流年
    var curY = new Date().getFullYear();
    var curEl = grid.querySelector('.ln[data-y="' + curY + '"]');
    if (curEl) {
      curEl.classList.add('on');
      var note0 = $('#lnNote');
      note0.style.display = 'block';
      note0.textContent = curY + ' 年：' + (texts.LIUNIAN_TIP[curEl.dataset.ss] || '');
    }

    grid.onclick = function (e) {
      var el = e.target.closest('.ln'); if (!el) return;
      [].forEach.call(grid.querySelectorAll('.ln'), function (x) { x.classList.remove('on'); });
      el.classList.add('on');
      var note = $('#lnNote');
      note.style.display = 'block';
      note.textContent = el.dataset.y + ' 年：' + (texts.LIUNIAN_TIP[el.dataset.ss] || '');
    };
  }

  /* ---------- 视图切换 ---------- */
  function showChart() {
    $('#view-home').classList.add('hidden');
    $('#view-chart').classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }
  function home() {
    $('#view-chart').classList.add('hidden');
    $('#view-home').classList.remove('hidden');
    window.scrollTo({ top: 0 });
  }
  function scrollTo(sel) {
    var el = document.querySelector(sel);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  init();
  window.App = { home: home, scrollTo: scrollTo };
})();
