// ===================================================
// 颐元堂中医诊所 - 主逻辑（重构版）
// ===================================================
(function () {
  'use strict';

  let state = {
    currentServiceTab: 'all',
    appointments: [...CLINIC_DATA.appointments],
    doctors: [...CLINIC_DATA.doctors],
    currentPage: 1,
    pageSize: 6,
    editingDoctorId: null,
  };

  document.addEventListener('DOMContentLoaded', () => {
    initNav();
    initHeroStats();
    renderServices();
    renderDoctors();
    renderTestimonials();
    initServiceTabs();
    initBookingForm();
    initAdminPanel();
    initRevealAnimations();
    initMobileMenu();
    initKPIs();
    renderAppointments();
    renderDoctorsMgr();
    initAdminTabs();
    initStats();
  });

  // ========== 导航 ==========
  function initNav() {
    const header = document.getElementById('siteHeader');
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 60);
    });

    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', e => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        if (target) {
          const top = target.getBoundingClientRect().top + window.scrollY - 72;
          window.scrollTo({ top, behavior: 'smooth' });
        }
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        closeMobileMenu();
      });
    });
  }

  // ========== 移动端菜单 ==========
  function initMobileMenu() {
    const toggle = document.getElementById('navToggle');
    const menu = document.getElementById('mobileMenu');
    if (!toggle || !menu) return;
    toggle.addEventListener('click', () => {
      const open = menu.classList.contains('active');
      menu.classList.toggle('active', !open);
      toggle.classList.toggle('active', !open);
      document.body.style.overflow = open ? '' : 'hidden';
    });
    menu.querySelectorAll('.mobile-nav-link').forEach(l => l.addEventListener('click', closeMobileMenu));
  }
  function closeMobileMenu() {
    document.getElementById('mobileMenu')?.classList.remove('active');
    document.getElementById('navToggle')?.classList.remove('active');
    document.body.style.overflow = '';
  }

  // ========== 数字动画 ==========
  function initHeroStats() {
    const els = document.querySelectorAll('.stat-num-val');
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { animateNum(e.target); obs.unobserve(e.target); }
      });
    }, { threshold: 0.5 });
    els.forEach(el => obs.observe(el));
  }
  function animateNum(el) {
    const target = parseInt(el.dataset.target);
    const dur = 2000, start = performance.now();
    function tick(now) {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.floor(eased * target).toLocaleString();
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  // ========== 服务列表 ==========
  function renderServices(filter = 'all') {
    const grid = document.getElementById('servicesGrid');
    if (!grid) return;
    const list = filter === 'all' ? CLINIC_DATA.services : CLINIC_DATA.services.filter(s => s.category === filter);
    grid.innerHTML = list.map((s, i) => `
      <div class="service-card reveal" style="transition-delay:${i * 60}ms">
        <div class="service-card-visual">
          ${s.popular ? '<span class="service-card-badge">热门</span>' : ''}
          <div style="display:flex;align-items:center;justify-content:center;flex-direction:column;height:100%;gap:8px;opacity:.4">
            <span style="font-size:3rem">${['🌿','📜','🦴','👩‍⚕️','🧴','👶','🔍','🏥','⚖️'][s.id - 1] || '🌿'}</span>
            <span style="font-family:var(--font-display);font-size:.8rem;letter-spacing:2px;color:var(--jade)">${s.name}</span>
          </div>
        </div>
        <div class="service-card-body">
          <h3>${s.name}</h3>
          <p>${s.desc}</p>
          <div class="service-tags">${s.tags.map(t => `<span class="service-tag">${t}</span>`).join('')}</div>
        </div>
      </div>
    `).join('');
    triggerReveal();
  }

  function initServiceTabs() {
    document.querySelectorAll('.service-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.service-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        state.currentServiceTab = tab.dataset.tab;
        renderServices(state.currentServiceTab);
      });
    });
  }

  // ========== 医师列表 ==========
  function renderDoctors() {
    const grid = document.getElementById('doctorsGrid');
    if (!grid) return;
    const emojis = ['👨‍⚕️','👩‍⚕️','👨‍🔬','👩‍🔬','👨‍💉','👩‍💉','👨‍⚕️','👩‍⚕️'];
    grid.innerHTML = CLINIC_DATA.doctors.map((d, i) => `
      <div class="doctor-card reveal" style="transition-delay:${i * 60}ms">
        <div class="doctor-card-head">
          <span class="doctor-avatar-placeholder">${emojis[i] || '👨‍⚕️'}</span>
        </div>
        <div class="doctor-card-body">
          <h3>${d.name}</h3>
          <span class="doctor-title-badge">${d.title}</span>
          <p class="doctor-dept">${d.deptName}</p>
          <p class="doctor-specialty">${d.specialty}</p>
          <div class="doctor-schedule">${d.schedule.map(dy => `<span class="doc-day">${dy}</span>`).join('')}</div>
        </div>
      </div>
    `).join('');
    triggerReveal();
  }

  // ========== 评价轮播 ==========
  function renderTestimonials() {
    const track = document.getElementById('testimonialsTrack');
    const dots = document.getElementById('testimonialsDots');
    if (!track) return;
    const data = CLINIC_DATA.testimonials;
    const visible = window.innerWidth < 768 ? 1 : 3;
    const totalPages = Math.ceil(data.length / visible);
    let slide = 0;

    function render(s) {
      const start = s * visible;
      track.innerHTML = data.slice(start, start + visible).map(t => `
        <div class="testimonial-card">
          <div class="testimonial-stars">${'★'.repeat(t.rating)}${'☆'.repeat(5 - t.rating)}</div>
          <p class="testimonial-text">${t.text}</p>
          <div class="testimonial-author">
            <div class="testimonial-avatar">${t.name[0]}</div>
            <div class="testimonial-meta">
              <h4>${t.name}</h4>
              <p>${t.condition} · ${t.age}岁</p>
            </div>
          </div>
        </div>
      `).join('');

      if (dots) {
        dots.innerHTML = Array.from({ length: totalPages }, (_, i) =>
          `<div class="dot ${i === s ? 'active' : ''}" data-s="${i}"></div>`
        ).join('');
        dots.querySelectorAll('.dot').forEach(d => d.addEventListener('click', () => { slide = +d.dataset.s; render(slide); }));
      }
    }
    render(0);
    setInterval(() => { slide = (slide + 1) % totalPages; render(slide); }, 5000);
  }

  // ========== 预约表单 ==========
  function initBookingForm() {
    const form = document.getElementById('bookingForm');
    if (!form) return;

    const dateInput = document.getElementById('bookingDate');
    if (dateInput) {
      const t = new Date();
      dateInput.min = `${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,'0')}-${String(t.getDate()).padStart(2,'0')}`;
    }

    const deptSelect = document.getElementById('deptSelect');
    if (deptSelect) deptSelect.addEventListener('change', updateDoctorSelect);

    form.addEventListener('submit', e => {
      e.preventDefault();
      const btn = document.getElementById('submitBtn');
      const btnText = btn.querySelector('.btn-text');
      const btnLoading = btn.querySelector('.btn-loading');
      btn.disabled = true; btnText.style.display = 'none'; btnLoading.style.display = 'inline-flex';

      setTimeout(() => {
        const fd = new FormData(form);
        const deptName = { internal:'中医内科', acupuncture:'针灸推拿科', bone:'骨伤科', derma:'皮肤科', women:'妇科' };
        state.appointments.unshift({
          id: Date.now(),
          name: fd.get('patientName'),
          phone: fd.get('patientPhone'),
          gender: fd.get('patientGender'),
          age: fd.get('patientAge'),
          dept: fd.get('dept'),
          deptName: deptName[fd.get('dept')] || fd.get('dept'),
          doctor: fd.get('doctor') || '系统分配',
          date: fd.get('bookingDate'),
          time: '09:00',
          status: 'pending',
          symptom: fd.get('symptoms'),
        });
        form.reset();
        btn.disabled = false; btnText.style.display = 'inline'; btnLoading.style.display = 'none';
        showToast('预约提交成功！工作人员将在2小时内与您联系确认。', 'success');
        renderAppointments();
        updateKPIs();
      }, 1500);
    });
  }

  function updateDoctorSelect() {
    const ds = document.getElementById('deptSelect');
    const docS = document.getElementById('doctorSelect');
    if (!ds || !docS) return;
    docS.innerHTML = '<option value="">不指定（系统分配）</option>';
    const filtered = ds.value ? CLINIC_DATA.doctors.filter(d => d.dept === ds.value) : CLINIC_DATA.doctors;
    filtered.forEach(d => {
      const opt = document.createElement('option');
      opt.value = d.name; opt.textContent = `${d.name}（${d.title}）`;
      docS.appendChild(opt);
    });
  }

  // ========== 后台面板 ==========
  function initAdminPanel() {
    const overlay = document.getElementById('adminOverlay');
    document.getElementById('adminFabBtn')?.addEventListener('click', () => {
      overlay.classList.add('active'); document.body.style.overflow = 'hidden';
    });
    document.getElementById('adminClose')?.addEventListener('click', () => {
      overlay.classList.remove('active'); document.body.style.overflow = '';
    });
    overlay?.addEventListener('click', e => { if (e.target === overlay) { overlay.classList.remove('active'); document.body.style.overflow = ''; } });
  }

  function initAdminTabs() {
    document.querySelectorAll('.admin-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        document.querySelectorAll('.admin-body').forEach(b => b.classList.remove('active'));
        document.getElementById(`tab-${tab.dataset.tab}`)?.classList.add('active');
      });
    });
  }

  // ========== 预约管理 ==========
  function renderAppointments() {
    const tbody = document.getElementById('appointmentsBody');
    if (!tbody) return;

    const search = (document.getElementById('searchAppointments')?.value || '').toLowerCase();
    const deptF = document.getElementById('filterDept')?.value || '';
    const statusF = document.getElementById('filterStatus')?.value || '';

    let filtered = state.appointments.filter(a => {
      const match = (!search || a.name.includes(search) || a.phone.includes(search))
        && (!deptF || a.dept === deptF) && (!statusF || a.status === statusF);
      return match;
    });

    const totalPages = Math.ceil(filtered.length / state.pageSize);
    const start = (state.currentPage - 1) * state.pageSize;
    const page = filtered.slice(start, start + state.pageSize);

    tbody.innerHTML = page.length === 0
      ? '<tr><td colspan="8" style="text-align:center;color:#aaa;padding:40px">暂无预约记录</td></tr>'
      : page.map((a, i) => `
        <tr>
          <td>${start + i + 1}</td>
          <td>${a.name}</td>
          <td>${a.phone}</td>
          <td>${a.deptName}</td>
          <td>${a.doctor}</td>
          <td>${a.date}</td>
          <td><span class="status-badge status-${a.status}">${st(a.status)}</span></td>
          <td class="action-group">
            ${a.status === 'pending' ? `<button class="action-btn" onclick="confirmAppt(${a.id})">确认</button><button class="action-btn danger" onclick="cancelAppt(${a.id})">取消</button>` : ''}
            ${a.status === 'confirmed' ? `<button class="action-btn" onclick="completeAppt(${a.id})">完成</button>` : ''}
            <button class="action-btn danger" onclick="deleteAppt(${a.id})">删除</button>
          </td>
        </tr>
      `).join('');

    // 分页
    const pg = document.getElementById('appointmentsPagination');
    if (pg) {
      pg.innerHTML = totalPages <= 1 ? '' : Array.from({ length: totalPages }, (_, i) =>
        `<button class="page-btn ${i + 1 === state.currentPage ? 'active' : ''}" onclick="goPage(${i + 1})">${i + 1}</button>`
      ).join('');
    }

    // 绑定搜索
    const searchEl = document.getElementById('searchAppointments');
    if (searchEl && !searchEl.dataset.bound) {
      searchEl.dataset.bound = '1';
      searchEl.addEventListener('input', () => { state.currentPage = 1; renderAppointments(); });
    }
    ['filterDept', 'filterStatus'].forEach(id => {
      const el = document.getElementById(id);
      if (el && !el.dataset.bound) {
        el.dataset.bound = '1';
        el.addEventListener('change', () => { state.currentPage = 1; renderAppointments(); });
      }
    });
  }

  function st(s) { return { pending:'待确认', confirmed:'已确认', completed:'已完成', cancelled:'已取消' }[s] || s; }

  window.goPage = function(p) { state.currentPage = p; renderAppointments(); };
  window.confirmAppt = function(id) { const a = state.appointments.find(x => x.id === id); if (a) { a.status = 'confirmed'; renderAppointments(); showToast('预约已确认', 'success'); } };
  window.completeAppt = function(id) { const a = state.appointments.find(x => x.id === id); if (a) { a.status = 'completed'; renderAppointments(); showToast('就诊已完成', 'success'); } };
  window.cancelAppt = function(id) { const a = state.appointments.find(x => x.id === id); if (a) { a.status = 'cancelled'; renderAppointments(); showToast('预约已取消', 'info'); } };
  window.deleteAppt = function(id) { if (!confirm('确定删除？')) return; state.appointments = state.appointments.filter(x => x.id !== id); renderAppointments(); showToast('已删除', 'info'); };

  window.exportAppointments = function() {
    const rows = [['序号','姓名','电话','科室','医师','日期','状态','症状']];
    state.appointments.forEach((a, i) => rows.push([i+1, a.name, a.phone, a.deptName, a.doctor, a.date, st(a.status), a.symptom || '']));
    const csv = rows.map(r => r.map(v => `"${v}"`).join(',')).join('\n');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
    a.download = `致和堂预约_${new Date().toISOString().slice(0,10)}.csv`; a.click();
    showToast('导出成功', 'success');
  };

  // ========== 医师管理 ==========
  function renderDoctorsMgr() {
    const tbody = document.getElementById('doctorsMgrBody');
    if (!tbody) return;
    tbody.innerHTML = state.doctors.map(d => `
      <tr>
        <td>${d.name}</td>
        <td>${d.title}</td>
        <td>${d.deptName}</td>
        <td style="max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${d.specialty}</td>
        <td>${d.schedule.join('、')}</td>
        <td><span class="status-badge ${d.status === 'active' ? 'status-confirmed' : 'status-cancelled'}">${d.status === 'active' ? '出诊' : '休息'}</span></td>
        <td class="action-group">
          <button class="action-btn" onclick="editDoc(${d.id})">编辑</button>
          <button class="action-btn danger" onclick="removeDoc(${d.id})">删除</button>
        </td>
      </tr>
    `).join('');
  }

  window.openDoctorModal = function(id) {
    const modal = document.getElementById('doctorModal');
    if (!modal) return;
    if (id) {
      const d = state.doctors.find(x => x.id === id);
      if (d) {
        document.getElementById('docName').value = d.name;
        document.getElementById('docTitle').value = d.title;
        document.getElementById('docDept').value = d.dept;
        document.getElementById('docSpecialty').value = d.specialty;
        document.getElementById('docBio').value = d.bio || '';
        state.editingDoctorId = id;
      }
    } else {
      ['docName','docSpecialty','docBio'].forEach(id => document.getElementById(id).value = '');
      document.getElementById('docTitle').value = '主任医师';
      document.getElementById('docDept').value = 'internal';
      state.editingDoctorId = null;
    }
    modal.classList.add('active');
  };
  window.closeDoctorModal = function() { document.getElementById('doctorModal').classList.remove('active'); };
  window.saveDoctor = function() {
    const name = document.getElementById('docName').value.trim();
    if (!name) { showToast('请填写医师姓名', 'error'); return; }
    const deptMap = { internal:'中医内科', acupuncture:'针灸推拿科', bone:'骨伤科', derma:'皮肤科', women:'妇科' };
    const schedMap = { internal:['周一','周三','周五'], acupuncture:['周二','周四','周六'], bone:['周一','周二','周四','周五'], derma:['周一','周四','周六'], women:['周三','周五','周六','周日'] };
    const emojis = ['👨‍⚕️','👩‍⚕️','👨‍🔬','👩‍🔬','👨‍💉','👩‍💉','👨‍⚕️','👩‍⚕️'];
    const d = {
      id: state.editingDoctorId || Date.now(),
      name,
      title: document.getElementById('docTitle').value,
      dept: document.getElementById('docDept').value,
      deptName: deptMap[document.getElementById('docDept').value] || '',
      specialty: document.getElementById('docSpecialty').value,
      bio: document.getElementById('docBio').value,
      schedule: schedMap[document.getElementById('docDept').value] || ['周一','周三','周五'],
      avatar: emojis[Math.floor(Math.random() * emojis.length)],
      status: 'active',
    };
    if (state.editingDoctorId) { const idx = state.doctors.findIndex(x => x.id === state.editingDoctorId); if (idx > -1) state.doctors[idx] = d; }
    else state.doctors.push(d);
    closeDoctorModal();
    renderDoctorsMgr();
    renderDoctors();
    showToast(state.editingDoctorId ? '医师已更新' : '医师添加成功', 'success');
  };
  window.editDoc = function(id) { openDoctorModal(id); };
  window.removeDoc = function(id) { if (!confirm('确定删除？')) return; state.doctors = state.doctors.filter(x => x.id !== id); renderDoctorsMgr(); renderDoctors(); showToast('已删除', 'info'); };

  // ========== KPI ==========
  function initKPIs() {
    const s = CLINIC_DATA.stats;
    const today = new Date().toISOString().slice(0,10);
    const todayCount = state.appointments.filter(a => a.date === today).length;
    const el = document.getElementById('kpiBookings');
    if (el) el.textContent = todayCount || s.todayBookings;
    const pel = document.getElementById('kpiPatients');
    if (pel) pel.textContent = (todayCount + 3) || s.todayPatients;
    const rel = document.getElementById('kpiRevenue');
    if (rel) rel.textContent = `¥${s.monthRevenue.toLocaleString()}`;
  }

  function updateKPIs() { initKPIs(); }

  // ========== 统计 ==========
  function initStats() {
    const s = CLINIC_DATA.stats;
    const today = new Date().toISOString().slice(0,10);
    const todayB = state.appointments.filter(a => a.date === today).length;
    const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    set('sTodayBookings', todayB || s.todayBookings);
    set('sWeekPatients', s.weekPatients);
    set('sPrescriptions', s.monthPrescriptions);
    set('sRevenue', `¥${s.monthRevenue.toLocaleString()}`);
  }

  // ========== 滚动动画 ==========
  function initRevealAnimations() {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
    const mut = new MutationObserver(() => {
      document.querySelectorAll('.reveal:not(.observed)').forEach(el => { el.classList.add('observed'); obs.observe(el); });
    });
    mut.observe(document.body, { childList: true, subtree: true });
  }

  function triggerReveal() {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
    }, { threshold: 0.1 });
    requestAnimationFrame(() => document.querySelectorAll('.reveal:not(.visible)').forEach(el => obs.observe(el)));
  }

  // ========== Toast ==========
  function showToast(msg, type = 'info') {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg; t.className = `toast ${type} show`;
    setTimeout(() => t.classList.remove('show'), 3500);
  }

})();
