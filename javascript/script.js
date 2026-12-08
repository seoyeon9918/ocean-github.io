// 맨위로가기 버튼 활성화 ---------------------------------------------------------
const topButton = document.getElementById('topButton');
topButton.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

// 리모컨 메뉴 활성화 ---------------------------------------------------------
const navLinks = document.querySelectorAll(".remote-nav a");
const sections = document.querySelectorAll("main section[id]");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${entry.target.id}`
          );
        });
      }
    });
  },
  {
    rootMargin: "-25% 0px -60% 0px",
    threshold: 0
  }
);
sections.forEach((section) => observer.observe(section));

// 리모컨이 스크롤을 부드럽게 따라오는 효과 ---------------------------------------------------------
const remote = document.querySelector(".remote");
let currentY = 0;
let targetY = 0;
function followScroll() {
  targetY = window.scrollY * 0.04;
  currentY += (targetY - currentY) * 0.08;
  remote.style.marginTop = `${currentY - targetY}px`;
  requestAnimationFrame(followScroll);
}
followScroll();

// 메인 타이틀 타이핑 효과 ---------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  const title = document.querySelector(".home-title");
  if (!title) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }
  const walker = document.createTreeWalker(
    title,
    NodeFilter.SHOW_TEXT
  );
  const nodes = [];
  while (walker.nextNode()) {
    nodes.push({
      node: walker.currentNode,
      text: walker.currentNode.textContent
    });
  }
  const units = [];
  nodes.forEach(({ node, text }) => {
    for (const char of text) {
      units.push({ node, char });
    }
    node.textContent = "";
  });
  title.style.visibility = "visible";
  title.classList.add("typing-ready");
  const cursor = document.createElement("span");
  cursor.className = "typing-cursor";
  cursor.setAttribute("aria-hidden", "true");
  if (nodes.length) {
    nodes[0].node.parentNode.insertBefore(cursor, nodes[0].node);
  }
  let index = 0;
  function typeNext() {
    if (index >= units.length) {
      cursor.style.animationIterationCount = "3";
      setTimeout(() => {
        cursor.remove();
      }, 1800);
      return;
    }
    const { node, char } = units[index];
    const stages = /[가-힣]/.test(char)
      ? getHangulStages(char)
      : [char];

    animateParts(node, stages, 0, () => {
      index++;
      typeNext();
    });
  }
  function animateParts(node, parts, partIndex, done) {
    if (partIndex >= parts.length) {
      setTimeout(done, 10);
      return;
    }
    const current = parts[partIndex];
    if (partIndex === 0) {
      node.textContent += current;
    } else {
      node.textContent =
        node.textContent.slice(0, -1) + current;
    }
    const nextNode = node.nextSibling;
    if (nextNode) {
      node.parentNode.insertBefore(cursor, nextNode);
    } else {
      node.parentNode.appendChild(cursor);
    }
    setTimeout(
      () => animateParts(node, parts, partIndex + 1, done),
      45
    );
  }
  function getHangulStages(char) {
    const code = char.charCodeAt(0) - 0xAC00;
    const initial = Math.floor(code / 588);
    const medial = Math.floor((code % 588) / 28);
    const final = code % 28;
    const initials = [
      "ㄱ", "ㄲ", "ㄴ", "ㄷ", "ㄸ", "ㄹ", "ㅁ", "ㅂ", "ㅃ",
      "ㅅ", "ㅆ", "ㅇ", "ㅈ", "ㅉ", "ㅊ", "ㅋ", "ㅌ", "ㅍ", "ㅎ"
    ];
    const medials = [
      "ㅏ", "ㅐ", "ㅑ", "ㅒ", "ㅓ", "ㅔ", "ㅕ", "ㅖ", "ㅗ",
      "ㅘ", "ㅙ", "ㅚ", "ㅛ", "ㅜ", "ㅝ", "ㅞ", "ㅟ", "ㅠ",
      "ㅡ", "ㅢ", "ㅣ"
    ];
    const finals = [
      "", "ㄱ", "ㄲ", "ㄳ", "ㄴ", "ㄵ", "ㄶ", "ㄷ", "ㄹ",
      "ㄺ", "ㄻ", "ㄼ", "ㄽ", "ㄾ", "ㄿ", "ㅀ", "ㅁ", "ㅂ",
      "ㅄ", "ㅅ", "ㅆ", "ㅇ", "ㅈ", "ㅊ", "ㅋ", "ㅌ", "ㅍ", "ㅎ"
    ];
    const stages = [initials[initial]];
    stages.push(
      String.fromCharCode(
        0xAC00 + initial * 588 + medial * 28
      )
    );
    if (final !== 0) {
      stages.push(char);
    }
    return stages;
  }
  setTimeout(typeNext, 300);
});


// 상세페이지 디자인 영역 기능 ---------------------------------------------------------
const detailThumbnails = document.querySelectorAll(".detail-thumbnail");
const detailScreenWindow = document.querySelector("#detailScreenWindow");
const detailScreenContent = document.querySelector(".detail-screen-content");
// 썸네일 클릭 및 미리보기 이미지 변경
detailThumbnails.forEach(thumbnail => {
  thumbnail.addEventListener("click", async () => {
    const images = thumbnail.dataset.images
      .split(",")
      .map(src => src.trim())
      .filter(src => src.length > 0);
    try {
      const loadedImages = await Promise.all(
        images.map(src => {
          return new Promise((resolve, reject) => {
            const img = new Image();

            img.onload = () => resolve(src);
            img.onerror = () => reject(src);

            img.src = src;
          });
        })
      );
      // 기존 이미지 초기화
      detailScreenContent.innerHTML = "";
      // 새로운 이미지 삽입
      loadedImages.forEach(src => {
        const img = document.createElement("img");
        img.src = src;
        img.alt = "상세페이지 미리보기";
        detailScreenContent.appendChild(img);
      });
      // 스크롤 위치 초기화
      detailScreenWindow.scrollTop = 0;
      // 썸네일 활성화 상태 초기화
      detailThumbnails.forEach(item => {
        item.classList.remove("active");
        item.setAttribute("aria-pressed", "false");
      });
      // 선택한 썸네일만 활성화
      thumbnail.classList.add("active");
      thumbnail.setAttribute("aria-pressed", "true");
    } catch (error) {
      console.error("상세페이지 이미지를 불러오지 못했습니다:", error);
    }
  });
});


// 상세페이지 상단 핸드폰 이미지 표시 기능 --------------------------------
const detailHeroPhone = document.querySelector(".detail-hero-phone");
if (detailHeroPhone) {
  const heroObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        detailHeroPhone.classList.add("show");
        detailHeroPhone.classList.add("float");
        heroObserver.disconnect();
      }
    });
  }, {
    threshold: 0.2
  });
  heroObserver.observe(detailHeroPhone);
}

// 광고 디자인 영역 기능 ---------------------------------------------------------
// (01) 컴퓨터 이미지 페이드인 효과
const adDesignComputer = document.querySelector(".ad-design-computer");
if (adDesignComputer) {
  const adComputerObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        adDesignComputer.classList.add("show");
        adComputerObserver.disconnect();
      }
    });
  }, {
    threshold: 0.2
  });
  adComputerObserver.observe(adDesignComputer);
}
// (02) 2줄 무한 자동 슬라이드 및 마우스 드래그 기능
const adSliderWindows = document.querySelectorAll(".ad-design-slider-window");
adSliderWindows.forEach(sliderWindow => {
  const sliderTrack = sliderWindow.querySelector(".ad-design-slider-track");
  if (!sliderTrack) return;
  // 원본 이미지 복제
  const originalImages = Array.from(sliderTrack.children);
  originalImages.forEach(img => {
    const clone = img.cloneNode(true);
    clone.alt = "";
    clone.setAttribute("aria-hidden", "true");
    sliderTrack.appendChild(clone);
  });
  // 슬라이드 설정
  let sliderPosition = 0;
  let sliderWidth = 0;
  let lastTime = 0;
  const sliderSpeed = 25;
  const direction = Number(sliderWindow.dataset.direction) || 1;
  let isDragging = false;
  let lastX = 0;
  // 원본 이미지 묶음 너비 계산
  const firstClone = sliderTrack.children[originalImages.length];
  function updateSliderWidth() {
    sliderWidth =
      firstClone.getBoundingClientRect().left -
      sliderTrack.getBoundingClientRect().left;
    if (sliderWidth > 0) {
      sliderPosition =
        ((sliderPosition % sliderWidth) + sliderWidth) % sliderWidth;
      sliderTrack.style.transform =
        `translate3d(${-sliderPosition}px, 0, 0)`;
    }
  }
  // 자동 슬라이드
  function animateSlider(timestamp) {
    if (!lastTime) {
      lastTime = timestamp;
    }
    const deltaTime = Math.min(
      (timestamp - lastTime) / 1000,
      0.05
    );
    lastTime = timestamp;
    if (!isDragging && sliderWidth > 0) {
      sliderPosition += sliderSpeed * deltaTime * direction;
      sliderPosition =
        ((sliderPosition % sliderWidth) + sliderWidth) % sliderWidth;
      sliderTrack.style.transform =
        `translate3d(${-sliderPosition}px, 0, 0)`;
    }
    requestAnimationFrame(animateSlider);
  }
  // 마우스 및 터치 드래그 시작
  sliderWindow.addEventListener("pointerdown", event => {
    isDragging = true;
    lastX = event.clientX;
    sliderWindow.setPointerCapture(event.pointerId);
  });
  // 마우스 및 터치 드래그 이동
  sliderWindow.addEventListener("pointermove", event => {
    if (!isDragging) return;
    const moveX = event.clientX - lastX;
    sliderPosition -= moveX;
    if (sliderWidth > 0) {
      sliderPosition =
        ((sliderPosition % sliderWidth) + sliderWidth) % sliderWidth;
    }
    lastX = event.clientX;
    sliderTrack.style.transform =
      `translate3d(${-sliderPosition}px, 0, 0)`;
  });

  // 드래그 종료
  function stopSliderDrag() {
    isDragging = false;
  }
  sliderWindow.addEventListener("pointerup", stopSliderDrag);
  sliderWindow.addEventListener("pointercancel", stopSliderDrag);
  sliderWindow.addEventListener("lostpointercapture", stopSliderDrag);
  // 이미지 로딩 완료 후 슬라이드 너비 계산
  const sliderImages = sliderTrack.querySelectorAll("img");
  Promise.all(
    Array.from(sliderImages).map(img => {
      if (img.complete) {
        return Promise.resolve();
      }
      return new Promise(resolve => {
        img.addEventListener("load", resolve, { once: true });
        img.addEventListener("error", resolve, { once: true });
      });
    })
  ).then(updateSliderWidth);
  // 화면 크기 변경 시 너비 재계산
  window.addEventListener("resize", updateSliderWidth);
  // 슬라이드 실행
  requestAnimationFrame(animateSlider);
});




// 카드뉴스디자인 영역 기능 ---------------------------------------------------------
document.addEventListener("DOMContentLoaded", function () {
  const slider = document.querySelector(".card-news-slider");
  const sliderWindow = document.querySelector(".card-news-slider-window");
  const track = document.querySelector(".card-news-slider-track");
  const pagination = document.querySelector(".card-news-pagination");
  const paginationActive = document.querySelector(".card-news-pagination-active");
  if (!slider || !sliderWindow || !track || !pagination || !paginationActive) {
    return;
  }
  // HTML에 작성된 이미지 가져오기
  const images = Array.from(track.querySelectorAll("img"));
  if (images.length === 0) return;
  let currentPage = 0;
  let totalPages = 0;
  let autoSlide = null;
  let isDragging = false;
  let startX = 0;
  let dragDistance = 0;
  let startTranslate = 0;
  let isMoving = false;
  const AUTO_SLIDE_DELAY = 2000;
  const MOBILE_WIDTH = 480;
  // 화면 크기에 따라 페이지 구성
  function buildPages() {
    const isMobile = window.innerWidth <= MOBILE_WIDTH;
    const imagesPerPage = isMobile ? 4 : 8;
    // 기존 페이지 제거
    track.innerHTML = "";
    // 기존 HTML 이미지로 페이지 구성
    for (let i = 0; i < images.length; i += imagesPerPage) {
      const page = document.createElement("div");
      page.className = "card-news-slide-page";
      images.slice(i, i + imagesPerPage).forEach(function (img) {
        page.appendChild(img);
      });
      track.appendChild(page);
    }
    totalPages = track.querySelectorAll(".card-news-slide-page").length;
    currentPage = Math.min(currentPage, totalPages - 1);
    updateSlider(false);
  }
  // 슬라이드 이동
  function updateSlider(animate = true) {
    const windowWidth = sliderWindow.clientWidth;
    track.style.transition = animate
      ? "transform 0.6s ease"
      : "none";
    track.style.transform =
      `translate3d(-${currentPage * windowWidth}px, 0, 0)`;
    // 진행 바 위치 및 크기
    const progressWidth = 100 / totalPages;
    paginationActive.style.width = `${progressWidth}%`;
    paginationActive.style.transform =
      `translateX(${currentPage * 100}%)`;
  }
  // 특정 페이지로 이동
  function moveToPage(page) {
    currentPage = Math.max(0, Math.min(page, totalPages - 1));
    updateSlider();
    restartAutoSlide();
  }
  // 다음 페이지
  function nextPage() {
    currentPage = (currentPage + 1) % totalPages;
    updateSlider();
  }
  // 이전 페이지
  function prevPage() {
    currentPage = (currentPage - 1 + totalPages) % totalPages;
    updateSlider();
  }
  // 자동 슬라이드 시작
  function startAutoSlide() {
    stopAutoSlide();
    autoSlide = setInterval(function () {
      if (!isDragging && !document.hidden) {
        nextPage();
      }
    }, AUTO_SLIDE_DELAY);
  }
  // 자동 슬라이드 정지
  function stopAutoSlide() {
    if (autoSlide) {
      clearInterval(autoSlide);
      autoSlide = null;
    }
  }
  // 수동 조작 후 자동 슬라이드 시간 초기화
  function restartAutoSlide() {
    stopAutoSlide();
    startAutoSlide();
  }
  // 마우스 및 터치 드래그 시작
  sliderWindow.addEventListener("pointerdown", function (e) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    isDragging = true;
    isMoving = false;
    startX = e.clientX;
    dragDistance = 0;
    startTranslate = currentPage * sliderWindow.clientWidth;
    track.style.transition = "none";
    sliderWindow.setPointerCapture(e.pointerId);
    stopAutoSlide();
  });
  // 드래그 중
  sliderWindow.addEventListener("pointermove", function (e) {
    if (!isDragging) return;
    dragDistance = e.clientX - startX;
    if (Math.abs(dragDistance) > 5) {
      isMoving = true;
    }
    const moveX = -startTranslate + dragDistance;
    track.style.transform =
      `translate3d(${moveX}px, 0, 0)`;
  });
  // 드래그 종료
  function endDrag() {
    if (!isDragging) return;
    isDragging = false;
    const moveLimit = sliderWindow.clientWidth * 0.15;
    if (dragDistance < -moveLimit) {
      currentPage = Math.min(currentPage + 1, totalPages - 1);
    } else if (dragDistance > moveLimit) {
      currentPage = Math.max(currentPage - 1, 0);
    }
    updateSlider();
    restartAutoSlide();
  }
  sliderWindow.addEventListener("pointerup", endDrag);
  sliderWindow.addEventListener("pointercancel", endDrag);
  // 드래그 후 이미지가 클릭되는 현상 방지
  sliderWindow.addEventListener("click", function (e) {
    if (isMoving) {
      e.preventDefault();
      e.stopPropagation();
      isMoving = false;
    }
  }, true);
  // 이미지 자체의 기본 드래그 방지
  images.forEach(function (img) {
    img.draggable = false;
  });
  // 진행 바 클릭으로 페이지 이동
  pagination.addEventListener("click", function (e) {
    const rect = pagination.getBoundingClientRect();
    const clickPosition = e.clientX - rect.left;
    const ratio = clickPosition / rect.width;
    const targetPage = Math.min(
      Math.floor(ratio * totalPages),
      totalPages - 1
    );
    moveToPage(targetPage);
  });
  // 마우스를 슬라이드 영역에 올리면 자동 슬라이드 일시 정지
  slider.addEventListener("mouseenter", stopAutoSlide);

  slider.addEventListener("mouseleave", function () {
    if (!isDragging) {
      startAutoSlide();
    }
  });
  // 화면 크기 변경 시 페이지 재구성
  let resizeTimer;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      const previousPage = currentPage;
      buildPages();
      currentPage = Math.min(previousPage, totalPages - 1);
      updateSlider(false);
      restartAutoSlide();
    }, 150);
  });
  // 브라우저 탭이 다시 활성화되면 자동 슬라이드 재시작
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      stopAutoSlide();
    } else if (!isDragging) {
      startAutoSlide();
    }
  });
  // 최초 실행
  buildPages();
  startAutoSlide();
});


// 웹퍼블리싱 영역 기능 ---------------------------------------------------------
document.addEventListener("DOMContentLoaded", function () {
  const publishingImage = document.querySelector(".publishing-hero img");
  if (!publishingImage) return;
  const publishingObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        publishingImage.classList.add("is-visible");
        publishingObserver.unobserve(publishingImage);
      }
    });
  }, {
    threshold: 0.2
  });
  publishingObserver.observe(publishingImage);
});



// 디자인스킬 영역 기능 ---------------------------------------------------------
/* 이미지 크롭 자동 슬라이드 */
document.addEventListener("DOMContentLoaded", function () {
  const cropSlider = document.querySelector(".crop-slider");
  if (!cropSlider) return;
  // 이미지 경로
  const cropImages = [
    {
      left: "https://res.cloudinary.com/dannjf5lf/image/upload/v1796709613/crop_01-1_uirtah.jpg",
      right: "https://res.cloudinary.com/dannjf5lf/image/upload/v1796709602/crop_01_ulzmzj.jpg"
    },
    {
      left: "https://res.cloudinary.com/dannjf5lf/image/upload/v1796709646/crop_02-1_oe7re2.jpg",
      right: "https://res.cloudinary.com/dannjf5lf/image/upload/v1796709624/crop_02_ctxleu.jpg"
    },
    {
      left: "https://res.cloudinary.com/dannjf5lf/image/upload/v1796709668/crop_03-1_dqytcu.jpg",
      right: "https://res.cloudinary.com/dannjf5lf/image/upload/v1796709679/crop_03_fshswu.jpg"
    },
    {
      left: "https://res.cloudinary.com/dannjf5lf/image/upload/v1796709690/crop_04-1_nzn3cf.jpg",
      right: "https://res.cloudinary.com/dannjf5lf/image/upload/v1796709701/crop_04_ojdqxb.jpg"
    }
  ];
  // 이미지 영역
  const leftImages = cropSlider.querySelectorAll(
    ".crop-image-left .crop-slide-image"
  );
  const rightImages = cropSlider.querySelectorAll(
    ".crop-image-right .crop-slide-image"
  );
  // 페이지 버튼
  const paginationButtons = document.querySelectorAll(
    ".crop-pagination button"
  );
  // 현재 슬라이드 번호
  let currentIndex = 0;
  // 현재 활성화된 이미지 레이어
  let activeLayer = 0;
  // 자동 슬라이드 시간
  const slideDelay = 2000;
  let slideInterval;
  // 이미지 미리 불러오기
  const imageCache = new Map();
  function preloadImage(src) {
    if (imageCache.has(src)) {
      return imageCache.get(src);
    }
    const image = new Image();
    const promise = new Promise(function (resolve) {
      image.onload = resolve;
      image.onerror = function () {
        console.error("이미지를 불러오지 못했습니다:", src);
        resolve();
      };
      image.src = src;
    });
    imageCache.set(src, promise);
    return promise;
  }
  // 모든 이미지 미리 로딩
  const preloadPromises = cropImages.flatMap(function (item) {
    return [
      preloadImage(item.left),
      preloadImage(item.right)
    ];
  });
  // 슬라이드 변경
  function changeSlide(index) {
    // 다음 이미지 레이어
    const nextLayer = 1 - activeLayer;
    const leftImage = leftImages[nextLayer];
    const rightImage = rightImages[nextLayer];
    const leftPath = cropImages[index].left;
    const rightPath = cropImages[index].right;
    // 이미지가 준비된 후 전환
    Promise.all([
      preloadImage(leftPath),
      preloadImage(rightPath)
    ]).then(function () {
      // 새 이미지 경로 적용
      leftImage.src = leftPath;
      rightImage.src = rightPath;
      // 두 이미지 동시 전환
      requestAnimationFrame(function () {
        // 기존 이미지 비활성화
        leftImages[activeLayer].classList.remove("active");
        rightImages[activeLayer].classList.remove("active");
        // 새 이미지 활성화
        leftImage.classList.add("active");
        rightImage.classList.add("active");
        // 활성 레이어 변경
        activeLayer = nextLayer;
        // 현재 페이지 버튼 변경
        paginationButtons.forEach(function (button, buttonIndex) {
          const isActive = buttonIndex === index;
          button.classList.toggle("active", isActive);
          if (isActive) {
            button.setAttribute("aria-current", "true");
          } else {
            button.removeAttribute("aria-current");
          }
        });
        // 현재 슬라이드 번호 저장
        currentIndex = index;
      });
    });
  }
  // 다음 슬라이드
  function nextSlide() {
    const nextIndex = (currentIndex + 1) % cropImages.length;
    changeSlide(nextIndex);
  }
  // 자동 슬라이드 시작
  function startSlide() {
    clearInterval(slideInterval);
    slideInterval = setInterval(function () {
      nextSlide();
    }, slideDelay);
  }
  // 페이지 버튼 클릭
  paginationButtons.forEach(function (button, index) {
    button.addEventListener("click", function () {
      if (index === currentIndex) return;
      // 기존 자동 슬라이드 초기화
      clearInterval(slideInterval);
      // 선택한 이미지로 이동
      changeSlide(index);
      // 자동 슬라이드 재시작
      startSlide();
    });
  });
  // 이미지 로딩 완료 후 자동 슬라이드 시작
  Promise.allSettled(preloadPromises).then(function () {
    startSlide();
  });
});