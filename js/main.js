// メインJavaScript

document.addEventListener('DOMContentLoaded', function() {
  // スムーススクロール
  initSmoothScroll();
  
  // ハンバーガーメニュー
  initHamburgerMenu();
  
  // FAQ アコーディオン
  initFAQ();
  
  // スクロールアニメーション
  initScrollAnimations();
  
  // ヘッダーのスクロール効果
  initHeaderScroll();
});

// スムーススクロール
function initSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');
  
  links.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = targetElement.offsetTop - headerHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

// ハンバーガーメニュー
function initHamburgerMenu() {
  const hamburger = document.querySelector('.hamburger');
  const nav = document.querySelector('.header__nav');
  
  if (hamburger && nav) {
    hamburger.addEventListener('click', function() {
      hamburger.classList.toggle('active');
      nav.classList.toggle('active');
      
      // アクセシビリティ対応
      const isExpanded = hamburger.classList.contains('active');
      hamburger.setAttribute('aria-expanded', isExpanded);
      hamburger.setAttribute('aria-label', isExpanded ? 'メニューを閉じる' : 'メニューを開く');
    });
    
    // メニュー外クリックで閉じる
    document.addEventListener('click', function(e) {
      if (!hamburger.contains(e.target) && !nav.contains(e.target)) {
        hamburger.classList.remove('active');
        nav.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.setAttribute('aria-label', 'メニューを開く');
      }
    });
  }
}

// FAQ アコーディオン
function initFAQ() {
  const faqItems = document.querySelectorAll('.faq__item');
  
  faqItems.forEach(item => {
    const question = item.querySelector('.faq__question');
    const answer = item.querySelector('.faq__answer');
    const toggle = item.querySelector('.faq__toggle');
    
    if (question && answer && toggle) {
      question.addEventListener('click', function() {
        const isActive = item.classList.contains('active');
        
        // 他のFAQを閉じる
        faqItems.forEach(otherItem => {
          if (otherItem !== item) {
            otherItem.classList.remove('active');
            const otherAnswer = otherItem.querySelector('.faq__answer');
            const otherToggle = otherItem.querySelector('.faq__toggle');
            if (otherAnswer) otherAnswer.style.display = 'none';
            if (otherToggle) otherToggle.setAttribute('aria-expanded', 'false');
          }
        });
        
        // 現在のFAQを切り替え
        if (isActive) {
          item.classList.remove('active');
          answer.style.display = 'none';
          toggle.setAttribute('aria-expanded', 'false');
        } else {
          item.classList.add('active');
          answer.style.display = 'block';
          toggle.setAttribute('aria-expanded', 'true');
        }
      });
      
      // 初期状態の設定
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('role', 'button');
    }
  });
}

// スクロールアニメーション
function initScrollAnimations() {
  // Intersection Observer API を使用
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
      }
    });
  }, observerOptions);
  
  // アニメーション対象の要素を監視
  const animateElements = document.querySelectorAll('.stats__item, .features__item, .story, .instructor, .support__item');
  animateElements.forEach(element => {
    observer.observe(element);
  });
}

// ヘッダーのスクロール効果
function initHeaderScroll() {
  const header = document.querySelector('.header');
  let lastScrollTop = 0;
  
  window.addEventListener('scroll', function() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 100) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    
    // スクロール方向に応じてヘッダーを表示/非表示
    if (scrollTop > lastScrollTop && scrollTop > 200) {
      header.style.transform = 'translateY(-100%)';
    } else {
      header.style.transform = 'translateY(0)';
    }
    
    lastScrollTop = scrollTop;
  });
}

// ユーティリティ関数
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// パフォーマンス最適化のためのデバウンス処理
const debouncedScrollHandler = debounce(initHeaderScroll, 10);
window.addEventListener('scroll', debouncedScrollHandler);

// エラーハンドリング
window.addEventListener('error', function(e) {
  console.error('JavaScript Error:', e.error);
});

// 未処理のPromise拒否をキャッチ
window.addEventListener('unhandledrejection', function(e) {
  console.error('Unhandled Promise Rejection:', e.reason);
});