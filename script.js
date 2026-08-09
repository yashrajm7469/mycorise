/* -------------------------------------------------------------
   MYCORISE MUSHROOM FARM - 3D INTERACTIVE ENGINE & FORM VALIDATION
   - Delivery Charge Calculation (Standard ₹50, location dependent)
   - Mandatory Name, Delivery Address & Payment UTR Validation
   - 3D Mouse Card Tilt (Parallax Depth)
   - 3D Scroll-Linked Mushroom Spore Canvas Visualizer
   - Scroll Progress Indicator Bar
   - FAQ Accordion Toggle
   - Daily Harvest Live Status Clock
   - Bilingual Language Switcher (EN & MR)
   - Dynamic Order Calculator & WhatsApp Checkout
   ------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {

  // =========================================================
  // 1. MANDATORY NAME, ADDRESS & UTR VALIDATION FOR WHATSAPP
  // =========================================================
  const nameInput = document.getElementById('cust-name');
  const addrInput = document.getElementById('cust-address');
  const utrInput = document.getElementById('cust-utr');

  const whatsappOrderBtn = document.getElementById('whatsapp-order-btn');
  
  const nameErrorEn = document.getElementById('name-error-en');
  const nameErrorMr = document.getElementById('name-error-mr');
  const addrErrorEn = document.getElementById('addr-error-en');
  const addrErrorMr = document.getElementById('addr-error-mr');
  const utrErrorEn = document.getElementById('utr-error-en');
  const utrErrorMr = document.getElementById('utr-error-mr');

  const btnTextEn = document.getElementById('wa-btn-text-en');
  const btnTextMr = document.getElementById('wa-btn-text-mr');

  const qtyVal = document.getElementById('qty-val');
  const qtyMinus = document.getElementById('qty-minus');
  const qtyPlus = document.getElementById('qty-plus');
  
  const subtotalPriceVal = document.getElementById('subtotal-price-val');
  const subtotalPriceValMr = document.getElementById('subtotal-price-val-mr');
  const totalPriceVal = document.getElementById('total-price-val');
  const totalWeightVal = document.getElementById('total-weight-val');
  const totalWeightValMr = document.getElementById('total-weight-val-mr');

  let currentQty = 1;
  const pricePerPack = 100;
  const deliveryFee = 50; // Standard delivery charge (may vary depending on location)
  const weightPerPack = 250;

  function updateOrderSummary() {
    if (!qtyVal) return;
    qtyVal.textContent = currentQty;
    
    const subtotal = currentQty * pricePerPack;
    const totalPrice = subtotal + deliveryFee;
    const totalWeight = currentQty * weightPerPack;

    if (subtotalPriceVal) subtotalPriceVal.textContent = `₹${subtotal}`;
    if (subtotalPriceValMr) subtotalPriceValMr.textContent = `₹${subtotal}`;
    if (totalPriceVal) totalPriceVal.textContent = `₹${totalPrice}`;
    
    if (totalWeight >= 1000) {
      if (totalWeightVal) totalWeightVal.textContent = `${(totalWeight / 1000).toFixed(1)} kg (${currentQty} x 250g punnets)`;
      if (totalWeightValMr) totalWeightValMr.textContent = `${(totalWeight / 1000).toFixed(1)} किलो (${currentQty} x २५० ग्रॅम पॅक्स)`;
    } else {
      if (totalWeightVal) totalWeightVal.textContent = `${totalWeight}g (${currentQty} x 250g punnets)`;
      if (totalWeightValMr) totalWeightValMr.textContent = `${totalWeight} ग्रॅम (${currentQty} x २५० ग्रॅम पॅक्स)`;
    }

    const customerName = nameInput ? nameInput.value.trim() : '';
    const customerAddr = addrInput ? addrInput.value.trim() : '';
    const customerUtr = utrInput ? utrInput.value.trim() : '';

    const isMarathi = document.body.classList.contains('lang-mr');

    const isValid = customerName.length > 0 && customerAddr.length > 0 && customerUtr.length > 0;

    if (isValid) {
      // Hide error prompts
      if (nameErrorEn) nameErrorEn.style.display = 'none';
      if (nameErrorMr) nameErrorMr.style.display = 'none';
      if (addrErrorEn) addrErrorEn.style.display = 'none';
      if (addrErrorMr) addrErrorMr.style.display = 'none';
      if (utrErrorEn) utrErrorEn.style.display = 'none';
      if (utrErrorMr) utrErrorMr.style.display = 'none';

      if (nameInput) nameInput.style.borderColor = '#25D366';
      if (addrInput) addrInput.style.borderColor = '#25D366';
      if (utrInput) utrInput.style.borderColor = '#25D366';

      // Unlock button
      whatsappOrderBtn.style.opacity = '1';
      whatsappOrderBtn.style.cursor = 'pointer';
      whatsappOrderBtn.style.background = '#25D366';

      if (btnTextEn) btnTextEn.textContent = '💬 Send Order & UTR via WhatsApp';
      if (btnTextMr) btnTextMr.textContent = '💬 व्हाट्सअँपवर ऑर्डर व UTR पाठवा';

      let msg = '';
      if (isMarathi) {
        msg = `नमस्कार मायकोराईज मशरूम फार्म! मला ऑयस्टर मशरूम ऑर्डर करायचे आहेत:\n\n👤 नाव: ${customerName}\n📍 पत्ता: ${customerAddr}\n💳 फोनपे UTR / ट्रान्सझॅक्शन आयडी: ${customerUtr}\n📦 प्रमाण: ${currentQty} पॅक (${totalWeight} ग्रॅम)\n💵 मशरूम किंमत: ₹${subtotal}\n🚚 मानक डिलिव्हरी: ₹${deliveryFee} (ठिकाणानुसार बदलू शकते)\n💰 एकूण भरलेली रक्कम: ₹${totalPrice}\n\nकृपया माझी पेमेंट व ऑर्डर कन्फर्म करा!`;
      } else {
        msg = `Hello Mycorise Mushroom Farm! I would like to order White Oyster Mushrooms:\n\n👤 Name: ${customerName}\n📍 Delivery Address: ${customerAddr}\n💳 Payment UTR / Ref No: ${customerUtr}\n📦 Quantity: ${currentQty} pack(s) (${totalWeight}g)\n💵 Packs Subtotal: ₹${subtotal}\n🚚 Standard Delivery Fee: ₹${deliveryFee} (may vary by location)\n💰 Total Payable: ₹${totalPrice}\n\nPlease confirm my payment & dispatch details!`;
      }

      whatsappOrderBtn.href = `https://wa.me/919420562490?text=${encodeURIComponent(msg)}`;
    } else {
      // Lock button until name, address & UTR are provided
      whatsappOrderBtn.removeAttribute('href');
      whatsappOrderBtn.style.opacity = '0.65';
      whatsappOrderBtn.style.background = '#3A4A40';

      if (btnTextEn) btnTextEn.textContent = '🔒 Fill Name, Address & UTR Above to Order';
      if (btnTextMr) btnTextMr.textContent = '🔒 नाव, पत्ता आणि UTR नंबर टाका';
    }
  }

  if (qtyMinus && qtyPlus) {
    qtyMinus.addEventListener('click', () => {
      if (currentQty > 1) {
        currentQty--;
        updateOrderSummary();
      }
    });

    qtyPlus.addEventListener('click', () => {
      currentQty++;
      updateOrderSummary();
    });
  }

  if (nameInput) {
    nameInput.addEventListener('input', () => {
      nameInput.style.borderColor = 'rgba(255,255,255,0.25)';
      updateOrderSummary();
    });
  }

  if (addrInput) {
    addrInput.addEventListener('input', () => {
      addrInput.style.borderColor = 'rgba(255,255,255,0.25)';
      updateOrderSummary();
    });
  }

  if (utrInput) {
    utrInput.addEventListener('input', () => {
      // Restrict strictly to numbers only
      utrInput.value = utrInput.value.replace(/[^0-9]/g, '');
      utrInput.style.borderColor = 'rgba(255,255,255,0.25)';
      updateOrderSummary();
    });
  }

  // Intercept click if invalid
  if (whatsappOrderBtn) {
    whatsappOrderBtn.addEventListener('click', (e) => {
      const customerName = nameInput ? nameInput.value.trim() : '';
      const customerAddr = addrInput ? addrInput.value.trim() : '';
      const customerUtr = utrInput ? utrInput.value.trim() : '';

      const isMarathi = document.body.classList.contains('lang-mr');

      let hasError = false;

      if (!customerName) {
        if (nameInput) nameInput.style.borderColor = '#FF6B6B';
        if (isMarathi && nameErrorMr) nameErrorMr.style.display = 'block';
        if (!isMarathi && nameErrorEn) nameErrorEn.style.display = 'block';
        hasError = true;
      }

      if (!customerAddr) {
        if (addrInput) addrInput.style.borderColor = '#FF6B6B';
        if (isMarathi && addrErrorMr) addrErrorMr.style.display = 'block';
        if (!isMarathi && addrErrorEn) addrErrorEn.style.display = 'block';
        hasError = true;
      }

      if (!customerUtr) {
        if (utrInput) utrInput.style.borderColor = '#FF6B6B';
        if (isMarathi && utrErrorMr) utrErrorMr.style.display = 'block';
        if (!isMarathi && utrErrorEn) utrErrorEn.style.display = 'block';
        hasError = true;
      }

      if (hasError) {
        e.preventDefault();
        if (!customerName && nameInput) nameInput.focus();
        else if (!customerAddr && addrInput) addrInput.focus();
        else if (!customerUtr && utrInput) utrInput.focus();

        alert(isMarathi 
          ? '⚠️ कृपया व्हाट्सअँपवर ऑर्डर पाठवण्यापूर्वी तुमचे नाव, पत्ता आणि फोनपे UTR नंबर टाका!' 
          : '⚠️ Please enter your Name, Delivery Address and Payment UTR Number before placing order on WhatsApp!');
      }
    });
  }

  updateOrderSummary();


  // =========================================================
  // 2. SCROLL PROGRESS INDICATOR BAR
  // =========================================================
  const progressBar = document.getElementById('scroll-progress-bar');
  window.addEventListener('scroll', () => {
    if (!progressBar) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;
    progressBar.style.width = `${progress}%`;
  });


  // =========================================================
  // 3. 3D CARD TILT ENGINE (PARALLAX PERSPECTIVE)
  // =========================================================
  const tiltCards = document.querySelectorAll('[data-tilt]');

  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = -((y - centerY) / centerY) * 10;
      const rotateY = ((x - centerX) / centerX) * 10;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    });
  });


  // =========================================================
  // 4. 3D MUSHROOM SPORE & ROTATING STAGE CANVAS
  // =========================================================
  const canvas = document.getElementById('mushroom-particles-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    class MushroomParticle {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 3.5 + 1.5;
        this.speedY = -(Math.random() * 0.6 + 0.25);
        this.speedX = (Math.random() - 0.5) * 0.4;
        this.opacity = Math.random() * 0.55 + 0.2;
        this.sineOffset = Math.random() * Math.PI * 2;
        this.sineSpeed = Math.random() * 0.02 + 0.01;
        this.isCap = Math.random() > 0.7;
      }

      update(mouseX, mouseY) {
        this.sineOffset += this.sineSpeed;
        this.x += this.speedX + Math.sin(this.sineOffset) * 0.5;
        this.y += this.speedY;

        if (mouseX && mouseY) {
          const dx = this.x - mouseX;
          const dy = this.y - mouseY;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            const angle = Math.atan2(dy, dx);
            const force = (130 - dist) / 130;
            this.x += Math.cos(angle) * force * 2.5;
            this.y += Math.sin(angle) * force * 2.5;
          }
        }

        if (this.y < -20 || this.x < -20 || this.x > width + 20) {
          this.y = height + 20;
          this.x = Math.random() * width;
        }
      }

      draw() {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        
        if (this.isCap) {
          ctx.fillStyle = '#D4A359';
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.size * 1.5, Math.PI, 0, false);
          ctx.fill();
          
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(this.x - this.size * 0.3, this.y, this.size * 0.6, this.size * 1.3);
        } else {
          const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size * 2);
          gradient.addColorStop(0, 'rgba(255, 255, 255, 0.9)');
          gradient.addColorStop(0.5, 'rgba(212, 163, 89, 0.45)');
          gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
          
          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.size * 2, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }
    }

    const particles = Array.from({ length: 70 }, () => new MushroomParticle());
    let mouseX = null;
    let mouseY = null;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    let scrollRotation = 0;
    window.addEventListener('scroll', () => {
      scrollRotation = window.scrollY * 0.002;
    });

    function draw3DRing() {
      ctx.save();
      ctx.translate(width * 0.88, height * 0.3);
      ctx.rotate(scrollRotation);
      ctx.strokeStyle = 'rgba(212, 163, 89, 0.15)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, 0, 140, 60, Math.PI / 4, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);
      draw3DRing();
      particles.forEach(p => {
        p.update(mouseX, mouseY);
        p.draw();
      });
      requestAnimationFrame(animate);
    }
    animate();
  }


  // =========================================================
  // 5. SCROLL REVEAL OBSERVER ANIMATIONS
  // =========================================================
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -40px 0px"
  });

  revealElements.forEach(el => revealObserver.observe(el));


  // =========================================================
  // 6. FAQ ACCORDION TOGGLE
  // =========================================================
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      faqItems.forEach(i => i.classList.remove('active'));
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });


  // =========================================================
  // 7. IMAGE LIGHTBOX / MODAL ZOOM VIEWER
  // =========================================================
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  document.querySelectorAll('.zoomable-img').forEach(img => {
    img.addEventListener('click', () => {
      lightboxImg.src = img.src;
      lightboxCaption.textContent = img.alt || 'MYCORISE MUSHROOM FARM Artwork';
      lightboxModal.classList.add('active');
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', () => {
      lightboxModal.classList.remove('active');
    });
  }

  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) {
        lightboxModal.classList.remove('active');
      }
    });
  }


  // =========================================================
  // 8. BILINGUAL LANGUAGE SWITCHER (EN & MR)
  // =========================================================
  const btnEn = document.getElementById('btn-lang-en');
  const btnMr = document.getElementById('btn-lang-mr');

  function setLanguage(lang) {
    if (lang === 'mr') {
      document.body.classList.add('lang-mr');
      btnMr.classList.add('active');
      btnEn.classList.remove('active');
      localStorage.setItem('mycorise_lang', 'mr');
    } else {
      document.body.classList.remove('lang-mr');
      btnEn.classList.add('active');
      btnMr.classList.remove('active');
      localStorage.setItem('mycorise_lang', 'en');
    }
    updateOrderSummary();
  }

  btnEn.addEventListener('click', () => setLanguage('en'));
  btnMr.addEventListener('click', () => setLanguage('mr'));

  const savedLang = localStorage.getItem('mycorise_lang');
  if (savedLang === 'mr') {
    setLanguage('mr');
  }


  // =========================================================
  // 9. COPY PHONE NUMBER & PHONEPE DETAILS
  // =========================================================
  const phoneBadge = document.getElementById('phone-copy');
  if (phoneBadge) {
    phoneBadge.addEventListener('click', () => {
      navigator.clipboard.writeText('+919420562490').then(() => {
        const origText = phoneBadge.innerHTML;
        phoneBadge.innerHTML = '✅ Copied / कॉपी केले!';
        setTimeout(() => {
          phoneBadge.innerHTML = origText;
        }, 2000);
      });
    });
  }

});
