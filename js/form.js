// フォーム関連のJavaScript

document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('applicationForm');
  if (form) {
    initFormValidation();
    initFormSubmission();
    initCharacterCounter();
    initPhoneFormatter();
  }
});

// フォームバリデーション
function initFormValidation() {
  const form = document.getElementById('applicationForm');
  const inputs = form.querySelectorAll('input, select, textarea');
  
  inputs.forEach(input => {
    // リアルタイムバリデーション
    input.addEventListener('blur', function() {
      validateField(this);
    });
    
    input.addEventListener('input', function() {
      // エラー状態の場合はリアルタイムで修正を反映
      if (this.classList.contains('error')) {
        validateField(this);
      }
    });
  });
}

// 個別フィールドのバリデーション
function validateField(field) {
  const fieldName = field.name;
  const value = field.value.trim();
  let isValid = true;
  let errorMessage = '';
  
  // 必須チェック
  if (field.hasAttribute('required') && !value) {
    isValid = false;
    errorMessage = getRequiredMessage(fieldName);
  } else if (value) {
    // 各フィールド固有のバリデーション
    switch (fieldName) {
      case 'name':
        if (value.length < 1) {
          isValid = false;
          errorMessage = 'お名前を入力してください';
        }
        break;
        
      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
          isValid = false;
          errorMessage = '正しいメールアドレスを入力してください';
        }
        break;
        
      case 'phone':
        const phoneRegex = /^(\d{10,11}|(\d{2,4}-\d{2,4}-\d{4})|(\d{3}-\d{4}-\d{4}))$/;
        if (!phoneRegex.test(value.replace(/[^\d-]/g, ''))) {
          isValid = false;
          errorMessage = '電話番号は10桁または11桁の数字で入力してください';
        }
        break;
        
      case 'message':
        if (value.length > 500) {
          isValid = false;
          errorMessage = '500文字以内で入力してください';
        }
        break;
    }
  }
  
  // エラー表示の更新
  updateFieldError(field, isValid, errorMessage);
  return isValid;
}

// 必須項目のエラーメッセージを取得
function getRequiredMessage(fieldName) {
  const messages = {
    'name': 'お名前を入力してください',
    'email': 'メールアドレスを入力してください',
    'phone': '電話番号を入力してください',
    'age': '年齢を選択してください',
    'occupation': '現在の職業を入力してください',
    'experience': 'プログラミング経験を選択してください',
    'datetime1': '希望日時（第1希望）を選択してください',
    'privacy': '個人情報保護方針への同意が必要です'
  };
  
  return messages[fieldName] || 'この項目は必須です';
}

// フィールドエラーの表示更新
function updateFieldError(field, isValid, errorMessage) {
  const errorElement = document.getElementById(field.name + '-error');
  
  if (isValid) {
    field.classList.remove('error');
    field.setAttribute('aria-invalid', 'false');
    if (errorElement) {
      errorElement.textContent = '';
      errorElement.classList.remove('show');
    }
  } else {
    field.classList.add('error');
    field.setAttribute('aria-invalid', 'true');
    if (errorElement) {
      errorElement.textContent = errorMessage;
      errorElement.classList.add('show');
    }
  }
}

// フォーム送信処理
function initFormSubmission() {
  const form = document.getElementById('applicationForm');
  
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // 全フィールドのバリデーション
    const isFormValid = validateForm();
    
    if (isFormValid) {
      submitForm();
    } else {
      // エラーがある場合は最初のエラーフィールドにフォーカス
      const firstErrorField = form.querySelector('.error');
      if (firstErrorField) {
        firstErrorField.focus();
        firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  });
}

// フォーム全体のバリデーション
function validateForm() {
  const form = document.getElementById('applicationForm');
  const inputs = form.querySelectorAll('input, select, textarea');
  let isValid = true;
  
  inputs.forEach(input => {
    if (!validateField(input)) {
      isValid = false;
    }
  });
  
  return isValid;
}

// フォーム送信
async function submitForm() {
  const form = document.getElementById('applicationForm');
  const submitButton = form.querySelector('button[type="submit"]');
  const buttonText = submitButton.querySelector('.btn-text');
  const buttonLoading = submitButton.querySelector('.btn-loading');
  
  // 送信中の状態に変更
  submitButton.disabled = true;
  buttonText.style.display = 'none';
  buttonLoading.style.display = 'flex';
  
  try {
    // フォームデータの収集
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    
    // 実際の送信処理（ここではシミュレーション）
    await simulateFormSubmission(data);
    
    // 成功時の処理
    showSuccessMessage();
    form.reset();
    
  } catch (error) {
    console.error('Form submission error:', error);
    showErrorMessage();
  } finally {
    // ボタンの状態を元に戻す
    submitButton.disabled = false;
    buttonText.style.display = 'inline';
    buttonLoading.style.display = 'none';
  }
}

// フォーム送信のシミュレーション
function simulateFormSubmission(data) {
  return new Promise((resolve, reject) => {
    // 実際の実装では、ここでサーバーにデータを送信
    setTimeout(() => {
      // 90%の確率で成功
      if (Math.random() > 0.1) {
        resolve(data);
      } else {
        reject(new Error('送信に失敗しました'));
      }
    }, 2000);
  });
}

// 成功メッセージの表示
function showSuccessMessage() {
  // モーダルまたはアラートで成功メッセージを表示
  alert('お申し込みありがとうございます。\n24時間以内にご連絡いたします。');
  
  // ページトップにスクロール
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// エラーメッセージの表示
function showErrorMessage() {
  alert('送信に失敗しました。\nしばらくしてから再度お試しください。');
}

// 文字数カウンター
function initCharacterCounter() {
  const messageField = document.getElementById('message');
  const counterElement = document.getElementById('messageCount');
  
  if (messageField && counterElement) {
    messageField.addEventListener('input', function() {
      const currentLength = this.value.length;
      counterElement.textContent = currentLength;
      
      // 文字数制限の警告
      if (currentLength > 450) {
        counterElement.style.color = 'var(--color-warning)';
      } else if (currentLength > 500) {
        counterElement.style.color = 'var(--color-danger)';
      } else {
        counterElement.style.color = 'var(--color-text-muted)';
      }
    });
  }
}

// 電話番号の自動フォーマット
function initPhoneFormatter() {
  const phoneField = document.getElementById('phone');
  
  if (phoneField) {
    phoneField.addEventListener('input', function() {
      let value = this.value.replace(/[^\d]/g, ''); // 数字以外を除去
      
      // 自動でハイフンを挿入
      if (value.length >= 7) {
        if (value.length <= 10) {
          // 090-1234-5678 形式
          value = value.replace(/(\d{3})(\d{4})(\d{0,4})/, '$1-$2-$3');
        } else {
          // 090-1234-5678 形式（11桁）
          value = value.replace(/(\d{3})(\d{4})(\d{4})/, '$1-$2-$3');
        }
      } else if (value.length >= 4) {
        value = value.replace(/(\d{3})(\d{0,4})/, '$1-$2');
      }
      
      this.value = value;
    });
  }
}

// 日時入力の制限（過去の日時は選択不可）
document.addEventListener('DOMContentLoaded', function() {
  const datetimeInputs = document.querySelectorAll('input[type="datetime-local"]');
  
  datetimeInputs.forEach(input => {
    // 現在時刻から1時間後を最小値に設定
    const now = new Date();
    now.setHours(now.getHours() + 1);
    const minDateTime = now.toISOString().slice(0, 16);
    input.min = minDateTime;
    
    // 3ヶ月後を最大値に設定
    const maxDate = new Date();
    maxDate.setMonth(maxDate.getMonth() + 3);
    const maxDateTime = maxDate.toISOString().slice(0, 16);
    input.max = maxDateTime;
  });
});

// フォームの自動保存（ローカルストレージ）
function initAutoSave() {
  const form = document.getElementById('applicationForm');
  const inputs = form.querySelectorAll('input, select, textarea');
  
  // フォームデータの復元
  inputs.forEach(input => {
    const savedValue = localStorage.getItem('form_' + input.name);
    if (savedValue && input.type !== 'checkbox') {
      input.value = savedValue;
    } else if (savedValue && input.type === 'checkbox') {
      input.checked = savedValue === 'true';
    }
  });
  
  // フォームデータの保存
  inputs.forEach(input => {
    input.addEventListener('input', function() {
      if (this.type === 'checkbox') {
        localStorage.setItem('form_' + this.name, this.checked);
      } else {
        localStorage.setItem('form_' + this.name, this.value);
      }
    });
  });
  
  // フォーム送信成功時にローカルストレージをクリア
  form.addEventListener('submit', function() {
    inputs.forEach(input => {
      localStorage.removeItem('form_' + input.name);
    });
  });
}

// 自動保存機能を有効化
document.addEventListener('DOMContentLoaded', function() {
  initAutoSave();
});