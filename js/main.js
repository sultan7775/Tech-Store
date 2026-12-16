$(document).ready(function () {
  // 1. تشغيل شريط الصور المتحرك (WowSlider - المتطلب رقم 7)
  let currentSlide = 0;
  const slides = $('.ws-slide');

  function showSlide(index) {
    if (slides.length === 0) return;
    slides.removeClass('active');
    currentSlide = (index + slides.length) % slides.length;
    slides.eq(currentSlide).addClass('active');
  }

  if (slides.length > 0) {
    setInterval(function () {
      showSlide(currentSlide + 1);
    }, 4000);

    $('#wsNext').on('click', function () {
      showSlide(currentSlide + 1);
    });

    $('#wsPrev').on('click', function () {
      showSlide(currentSlide - 1);
    });
  }

  // 2. مكتبة/دالة إشعارات Toast Notification التفاعلية (المتطلب رقم 10)
  window.showToast = function (message, type = 'success') {
    const bgClass = type === 'success' ? 'bg-success' : (type === 'info' ? 'bg-primary' : 'bg-danger');
    const icon = type === 'success' ? 'fa-circle-check' : (type === 'info' ? 'fa-circle-info' : 'fa-triangle-exclamation');
    const toastHTML = `
      <div class="toast align-items-center text-white ${bgClass} border-0 show mb-2 shadow" role="alert">
        <div class="d-flex">
          <div class="toast-body fw-semibold">
            <i class="fa-solid ${icon} ms-2"></i>${message}
          </div>
          <button type="button" class="btn-close btn-close-white me-2 m-auto" onclick="$(this).closest('.toast').remove()"></button>
        </div>
      </div>`;
    $('#toastContainer').append(toastHTML);
    setTimeout(function () {
      $('#toastContainer .toast').first().fadeOut(400, function () {
        $(this).remove();
      });
    }, 3500);
  };

  // زر إضافة إلى السلة مع إشعار Toast وتحديث العداد
  let cartCount = 0;
  $('.add-to-cart-btn').on('click', function () {
    const productName = $(this).data('name') || 'المنتج';
    cartCount++;
    $('#cartBadge').text(cartCount);
    showToast(`تمت إضافة "${productName}" إلى سلة التسوق بنجاح!`, 'success');
  });

  // 3. استدعاء محتوى النوافذ المنبثقة Modal عبر تقنية Ajax (المتطلب رقم 11)
  $('.ajax-modal-btn').on('click', function () {
    const modalUrl = $(this).data('url');
    const modalTitle = $(this).data('title');

    $('#dynamicModalTitle').text(modalTitle);
    $('#dynamicModalBody').html(`
      <div class="text-center py-4">
        <div class="spinner-border text-primary" role="status"></div>
        <p class="mt-2 text-muted">جاري جلب المحتوى عبر تقنية Ajax...</p>
      </div>
    `);

    const modalElement = document.getElementById('dynamicAjaxModal');
    const bsModal = new bootstrap.Modal(modalElement);
    bsModal.show();

    $.ajax({
      url: modalUrl,
      method: 'GET',
      dataType: 'html',
      success: function (data) {
        $('#dynamicModalBody').html(data);
      },
      error: function () {
        $('#dynamicModalBody').html(`
          <div class="alert alert-warning mb-0">
            <strong>تنبيه المتصفح المحلي:</strong> المتصفح يمنع طلبات Ajax عند فتح الملف مباشرة عبر <code>file://</code>.
            افتح المشروع باستخدام <strong>Live Server</strong> في VS Code أو بعد رفعه على <strong>GitHub Pages</strong> وسيعمل محتوى Ajax فوراً!
          </div>
        `);
      }
    });
  });

  // 4. فلترة المنتجات في صفحة المنتجات باستخدام jQuery (المتطلب رقم 13)
  $('.filter-btn').on('click', function () {
    $('.filter-btn').removeClass('btn-primary').addClass('btn-outline-primary');
    $(this).removeClass('btn-outline-primary').addClass('btn-primary');

    const category = $(this).data('category');
    if (category === 'all') {
      $('.product-item').fadeIn(300);
    } else {
      $('.product-item').hide();
      $(`.product-item[data-category="${category}"]`).fadeIn(300);
    }
  });

  // 5. التحقق من صحة نموذج تسجيل الدخول Login Validation (المتطلب رقم 6)
  $('#loginForm').on('submit', function (e) {
    e.preventDefault();
    const email = $('#loginEmail').val().trim();
    const password = $('#loginPassword').val().trim();

    if (!email || !email.includes('@') || !email.includes('.')) {
      showToast('خطأ: يرجى إدخال بريد إلكتروني صحيح!', 'error');
      return;
    }
    if (password.length < 6) {
      showToast('خطأ: كلمة المرور يجب أن تتكون من 6 أحرف على الأقل!', 'error');
      return;
    }
    showToast('تم التحقق بنجاح! جارٍ تسجيل دخولك إلى متجر التقنية...', 'success');
    this.reset();
  });

  // 6. التحقق من صحة نموذج إنشاء حساب Sign Up Validation (المتطلب رقم 6)
  $('#signupForm').on('submit', function (e) {
    e.preventDefault();
    const fullName = $('#signupName').val().trim();
    const email = $('#signupEmail').val().trim();
    const password = $('#signupPassword').val().trim();
    const confirmPassword = $('#signupConfirm').val().trim();

    if (fullName.length < 3) {
      showToast('يرجى إدخال الاسم الكامل (3 أحرف على الأقل)!', 'error');
      return;
    }
    if (!email.includes('@') || !email.includes('.')) {
      showToast('صيغة البريد الإلكتروني غير صحيحة!', 'error');
      return;
    }
    if (password.length < 6) {
      showToast('كلمة المرور ضعيفة، يجب أن تكون 6 أحرف فأكثر!', 'error');
      return;
    }
    if (password !== confirmPassword) {
      showToast('كلمتا المرور غير متطابقتين!', 'error');
      return;
    }
    showToast('تم إنشاء حسابك وتفعيل العضوية بنجاح!', 'success');
    this.reset();
  });

  // 7. التحقق من نموذج تواصل معنا
  $('#contactForm').on('submit', function (e) {
    e.preventDefault();
    const name = $('#contactName').val().trim();
    const msg = $('#contactMessage').val().trim();
    if (name.length < 2 || msg.length < 5) {
      showToast('يرجى تعبئة الاسم ونص الرسالة بشكل صحيح!', 'error');
      return;
    }
    showToast('شكراً لتواصلك معنا! تم استلام رسالتك بنجاح.', 'success');
    this.reset();
  });
});
