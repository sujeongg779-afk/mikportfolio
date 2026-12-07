// index.js
async function loadJsonData() {
    const container = document.querySelector('.work-grid');

    try {
    const response = await fetch('./data.json');
    const items = await response.json();

    container.innerHTML = items.map((item,idx) => `
        <a class="work-tile" href="#project-01"><div class="work-image"><img src="${item.image}" alt="${item.alt}"/><h3>${item.title}</h3> 프로젝트"></div><div class="work-meta"><span>${item.id} / ${item.program}</span><strong>${item.title}</strong><span class="arrow">↗</span></div></a>
    `).join('');
    detailPop(items);

    } catch (error) {
    console.error('데이터를 불러오는 중 오류 발생:', error);
    container.innerHTML = `<p style="color: red;">데이터를 불러오지 못했습니다.</p>`;
    }
}

/* ==============================
PROJECT LAYER POPUP
============================== */
function detailPop(items){

  const projectDetails = document.querySelector(".project-details");
  const projectCards = document.querySelectorAll(".work-tile");
  const detailCard = document.querySelector(".detail-card");

  // 모달 열기
  function openModal(card,idx) {
    projectDetails.classList.add("active");
    card.classList.add("active");
    detailCard.innerHTML = `
        <div class="detail-number">PROJECT ${items[idx].id}</div><div class="detail-image"><video controls src="${items[idx].video}" width="640"></video></div>
        <div class="detail-text"><h3>${items[idx].title}</h3><p>${items[idx].description}</p><dl><div><dt>제작기간</dt><dd>${items[idx].productionPeriod}</dd></div><div><dt>프로그램</dt><dd>${items[idx].program}</dd></div><div><dt>기여도</dt><dd>${items[idx].contribution}</dd></div></dl></div>
    `;
    document.body.classList.add("modal-open");
  }

  // 모달 닫기
  function closeModal() {
    projectDetails.classList.remove("active");
    projectCards.forEach(card => card.classList.remove("active"));
    document.body.classList.remove("modal-open");
  }

  // 프로젝트 카드 클릭
  projectCards.forEach((card,idx) => {
    card.addEventListener("click", () => {
      openModal(card,idx);
    });
  });

  // 모달 바깥 영역 클릭
  projectDetails.addEventListener("click", (event) => {
    if (event.target === projectDetails) {
      closeModal();
    }
  });

  // ESC 키로 닫기
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeModal();
    }
  });

}

loadJsonData();