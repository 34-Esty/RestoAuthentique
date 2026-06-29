 // ─── LANGUAGE ─────────────────────────────────────
        var lang = 'fr';

        function toggleLang() {
            lang = lang === 'fr' ? 'en' : 'fr';
            document.getElementById('langBtn').querySelector('.lang-label').textContent = lang === 'fr' ? 'EN' : 'FR';
            document.getElementById('mobLang').querySelector('.lang-label').textContent = lang === 'fr' ? 'EN' : 'FR';
            document.documentElement.lang = lang;
            document.querySelectorAll('[data-fr]').forEach(function(el) {
                var val = el.getAttribute('data-' + lang);
                if (val === null) return;
                if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') { el.placeholder = val; } else if (val.indexOf(
                    '<') > -1) { el.innerHTML = val; } else { el.textContent = val; }
            });
            var ms = document.getElementById('menuSearch');
            if (ms) ms.placeholder = lang === 'fr' ? 'Rechercher un plat...' : 'Search a dish...';
            // Update lightbox caption if open
            if (document.getElementById('lbx').classList.contains('open')) {
                var cap = document.getElementById('lbxCap');
                var idx = window._lbxCurrentIndex;
                if (idx !== undefined && window._galleryData) {
                    cap.textContent = lang === 'fr' ? window._galleryData[idx].captionFr : window._galleryData[idx].captionEn;
                }
            }
        }

        // ─── HEADER SCROLL ──────────────────────────────
        window.addEventListener('scroll', function() {
            document.getElementById('hdr').classList.toggle('solid', window.scrollY > 70);
        }, { passive: true });

        // ─── MOBILE MENU ────────────────────────────────
        function openMob() {
            document.getElementById('mob').classList.add('open');
            document.getElementById('hamb').classList.add('open');
            document.getElementById('hamb').setAttribute('aria-expanded', 'true');
            document.body.style.overflow = 'hidden';
        }

        function closeMob() {
            document.getElementById('mob').classList.remove('open');
            document.getElementById('hamb').classList.remove('open');
            document.getElementById('hamb').setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        }

        // ─── MENU FILTER ─────────────────────────────────
        var currentCat = 'all';

        function filterCat(btn, cat) {
            document.querySelectorAll('.cat').forEach(function(b) { b.classList.remove('on'); });
            btn.classList.add('on');
            currentCat = cat;
            filterMenu();
        }

        function filterMenu() {
            var q = document.getElementById('menuSearch').value.toLowerCase().trim();
            document.querySelectorAll('.dish').forEach(function(card) {
                var nm = (card.getAttribute('data-name-' + lang) || '').toLowerCase();
                var catOk = currentCat === 'all' || card.dataset.cat === currentCat;
                var qOk = !q || nm.includes(q);
                card.style.display = (catOk && qOk) ? '' : 'none';
            });
        }

        // ─── NOTIFICATION ───────────────────────────────
        var _nt;

        function notify(msg) {
            var n = document.getElementById('notif');
            n.textContent = msg;
            n.classList.add('show');
            clearTimeout(_nt);
            _nt = setTimeout(function() { n.classList.remove('show'); }, 4200);
        }

        // ─── RESERVATION ────────────────────────────────
        function submitResv() {
            var name = document.getElementById('rName').value.trim();
            var phone = document.getElementById('rPhone').value.trim();
            var date = document.getElementById('rDate').value;
            var time = document.getElementById('rTime').value;
            if (!name || !phone || !date || !time) {
                notify(lang === 'fr' ? '⚠️ Veuillez remplir tous les champs requis.' : '⚠️ Please fill in all required fields.');
                return;
            }
            notify(lang === 'fr' ?
                '✅ Réservation confirmée pour ' + name + ' – ' + date + ' à ' + time :
                '✅ Reservation confirmed for ' + name + ' – ' + date + ' at ' + time);
            ['rName', 'rPhone', 'rEmail', 'rMsg'].forEach(function(id) { document.getElementById(id).value = ''; });
            document.getElementById('rDate').value = '';
            document.getElementById('rTime').selectedIndex = 0;
        }

        function waResv() {
            var name = document.getElementById('rName').value || '[Nom]';
            var date = document.getElementById('rDate').value || '[Date]';
            var time = document.getElementById('rTime').value || '[Heure]';
            var guests = document.getElementById('rGuests').value || '[Nb]';
            var msg = encodeURIComponent("Bonjour Restaurant l'Authentique 👋\nJe souhaite réserver une table.\n\n👤 " + name +
                "\n📅 " + date + " à " + time + "\n👥 " + guests + "\n\nMerci !");
            window.open('https://wa.me/2250748561317?text=' + msg, '_blank');
        }

        // ─── GALLERY LIGHTBOX (FIXED) ──────────────────
        // Must match exactly the 6 images in the gallery grid
        var galleryData = [{
            src: 'images/food5.jpeg',
            emoji: '🍛',
            captionFr: 'Plat signature',
            captionEn: 'Signature dish'
        }, {
            src: 'images/food3.jpeg',
            emoji: '🔥',
            captionFr: 'Grillades au feu de bois',
            captionEn: 'Wood-fire grills'
        }, {
            src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=350&fit=crop&crop=center&auto=format',
            emoji: '🏡',
            captionFr: 'Terrasse du restaurant',
            captionEn: 'Restaurant terrace'
        }, {
            src: 'images/pousson braise.jpg',
            emoji: '🐟',
            captionFr: 'Poisson braisé frais',
            captionEn: 'Fresh braised fish'
        }, {
            src: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=250&fit=crop&crop=center&auto=format',
            emoji: '🍹',
            captionFr: 'Boissons locales',
            captionEn: 'Local drinks'
        }, {
            src: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=400&h=250&fit=crop&crop=center&auto=format',
            emoji: '🎊',
            captionFr: 'Ambiance du restaurant',
            captionEn: 'Restaurant atmosphere'
        }];

        // Expose for language toggle
        window._galleryData = galleryData;
        var lbxIdx = 0;
        window._lbxCurrentIndex = 0;

        function getCaption(data) {
            return lang === 'fr' ? data.captionFr : data.captionEn;
        }

        function showLbxImage(index) {
            var data = galleryData[index];
            if (!data) return;
            var imgEl = document.getElementById('lbxImage');
            var emojiEl = document.getElementById('lbxEmoji');
            imgEl.src = data.src;
            imgEl.style.display = 'block';
            emojiEl.style.display = 'none';
            imgEl.onerror = function() {
                imgEl.style.display = 'none';
                emojiEl.textContent = data.emoji || '🖼️';
                emojiEl.style.display = 'block';
            };
            imgEl.onload = function() {
                imgEl.style.display = 'block';
                emojiEl.style.display = 'none';
            };
            document.getElementById('lbxCap').textContent = getCaption(data);
            lbxIdx = index;
            window._lbxCurrentIndex = index;
        }

        function lbxOpen(index) {
            if (index >= 0 && index < galleryData.length) {
                showLbxImage(index);
                document.getElementById('lbx').classList.add('open');
                document.body.style.overflow = 'hidden';
            }
        }

        function lbxClose() {
            document.getElementById('lbx').classList.remove('open');
            document.body.style.overflow = '';
        }

        function lbxNav(delta) {
            var newIndex = (lbxIdx + delta + galleryData.length) % galleryData.length;
            showLbxImage(newIndex);
        }

        // Event listeners for lightbox
        document.addEventListener('keydown', function(e) {
            var lbx = document.getElementById('lbx');
            if (!lbx.classList.contains('open')) return;
            if (e.key === 'Escape') { e.preventDefault();
                lbxClose(); }
            if (e.key === 'ArrowLeft') { e.preventDefault();
                lbxNav(-1); }
            if (e.key === 'ArrowRight') { e.preventDefault();
                lbxNav(1); }
        });
        document.getElementById('lbx').addEventListener('click', function(e) {
            if (e.target === this) lbxClose();
        });

        // ─── STAR RATING ────────────────────────────────
        var rating = 0;

        function setRating(n) {
            rating = n;
            document.querySelectorAll('#starPick span').forEach(function(s, i) { s.classList.toggle('on', i < n); });
        }

        // ─── REVIEW SUBMIT ──────────────────────────────
        function submitRev() {
            var name = document.getElementById('revName').value.trim();
            var text = document.getElementById('revText').value.trim();
            if (!name || !text || !rating) {
                notify(lang === 'fr' ? '⚠️ Nom, avis et note requis.' : '⚠️ Name, review and rating required.');
                return;
            }
            notify(lang === 'fr' ? '✅ Merci ! Votre avis sera publié après modération.' :
                '✅ Thank you! Your review will be published after moderation.');
            document.getElementById('revName').value = '';
            document.getElementById('revText').value = '';
            setRating(0);
        }

        // ─── CONTACT SUBMIT ─────────────────────────────
        function submitContact() {
            var name = document.getElementById('cfName').value.trim();
            var email = document.getElementById('cfEmail').value.trim();
            var msg = document.getElementById('cfMsg').value.trim();
            if (!name || !email || !msg) {
                notify(lang === 'fr' ? '⚠️ Veuillez remplir tous les champs.' : '⚠️ Please fill in all fields.');
                return;
            }
            notify(lang === 'fr' ? '✅ Message envoyé ! Réponse sous 24h.' : '✅ Message sent! Reply within 24h.');
            ['cfName', 'cfEmail', 'cfSubj', 'cfMsg'].forEach(function(id) { document.getElementById(id).value = ''; });
        }

        // ─── MENU PDF ───────────────────────────────────
        function dlMenu() {
            notify(lang === 'fr' ? '📄 Téléchargement du menu en cours...' : '📄 Downloading menu...');
        }

        // ─── MISC ──────────────────────────────────────
        document.getElementById('rDate').min = new Date().toISOString().split('T')[0];

        document.querySelectorAll('a[href^="#"]').forEach(function(a) {
            a.addEventListener('click', function(e) {
                var t = document.querySelector(a.getAttribute('href'));
                if (t) { e.preventDefault();
                    t.scrollIntoView({ behavior: 'smooth' }); }
            });
        });

        // ─── HERO BACKGROUND ROTATION ───────────────────
        (function() {
            var photos = [
                'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=90&auto=format&fit=crop&crop=center',
                'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1920&q=90&auto=format&fit=crop&crop=center',
                'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=90&auto=format&fit=crop&crop=center',
                'https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=1920&q=90&auto=format&fit=crop&crop=center'
            ];
            var el = document.getElementById('heroBg');
            var tried = 0;

            function tryNext() {
                if (tried >= photos.length) { el.style.background =
                        'linear-gradient(145deg,#1a0800 0%,#3D1F0D 55%,#1a0800 100%)'; return; }
                var img = new Image();
                img.onload = function() { el.style.backgroundImage = 'url(' + photos[tried] + ')'; };
                img.onerror = function() { tried++;
                    tryNext(); };
                img.src = photos[tried];
                tried++;
            }
            tryNext();
        })();