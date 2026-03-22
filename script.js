// جلب عناصر الواجهة من الـ HTML
const chatBox = document.getElementById('chat-box');
const statusText = document.getElementById('status-text');
const choicesContainer = document.getElementById('choices');
const btnSad = document.getElementById('btn-sad');
const btnRestart = document.getElementById('btn-restart');

// السيناريو الأول (مع زيادة الوقت ليكون أكثر واقعية)
// الأرقام هنا (delay) تعني الوقت بالمللي ثانية (مثلاً 4000 = 4 ثوانٍ)
const storyScript = [
    // 1. الرسائل الافتتاحية
    { type: 'msg', text: 'صباح الخير يا بطتي ❤️', delay: 3000 },
    { type: 'msg', text: 'النهارده مش يوم عادي… ده يوم عيد وأنا عايزه يعدي وأنتي مبسوطة ر نعديه ب طريقة مختلفة بما إنه أول عيد بينا', delay: 5000 },
    { type: 'msg', text: 'عارفة؟ أنا طول الليل بفكر أفرحك إزاي', delay: 4000 },
    
    // 2. المحاكاة (خيال وحنية)
    { type: 'msg', text: 'لو كنا سوا دلوقتي… كنت هقولك: كل سنة وانتي معايا و هاخدك ف حضني و أبوس شفايفك قبل ما اديكي عديتك 😂', delay: 5500 },
    { type: 'msg', text: 'وكنت هبصلك كده وأقولك… انتي بنتي فعلًا ❤️', delay: 4000 },
    { type: 'msg', text: 'وكنت هضحكك لحد ما تقوليلي بس يا يوسف 😂', delay: 4000 },
    
    // 3. لحظة الانكسار (Pause & Glitch)
    { type: 'pause', duration: 8000 }, // توقف صامت لمدة 8 ثواني لزيادة التأثير النفسي
    
    // 4. رسالة الانكسار
    { type: 'msg', text: 'بس أنا معملتش كل ده…', delay: 3000, isGlitch: true },
    
    // 5. الاعتراف الحقيقي
    { type: 'msg', text: 'أنا بوظت اليوم… بسبب غيرتي', delay: 4500 },
    { type: 'msg', text: 'ركّزت على حاجات صغيرة زعلتني بس بجد هي كانت مزعلاني … ونسيت إنك أهم', delay: 5000 },
    { type: 'msg', text: 'نسيت إن ده يوم المفروض أفرحك فيه… مش أزعلِك', delay: 4500 },
    { type: 'msg', text: 'أنا ضايقتك لما معرفتش اركن المواضيع على جنب … ولما حسستك إني مهتم بالمشاكل دي', delay: 5500 },
    { type: 'msg', text: 'وأسوأ حاجة… إني لما قولتلك هبعد وانتي قرري أنا شخص مناسب ولالا', delay: 5000 },
    
    // 6. نقطة الضعف
    { type: 'msg', text: 'أنا عارف إنك بتخافي حاجة من اللي فات تتكرر …', delay: 4500 },
    { type: 'msg', text: 'وأنا المفروض أكون الأمان… مش السبب في إن الخوف ده يكون موجود', delay: 5000 },
    { type: 'msg', text: 'مش عايزك تحسي إنك لوحدك… ولا إنك محتاجة تختاري بيني وبين راحتك', delay: 5500 },
    
    // 7. التحول
    { type: 'msg', text: 'أنا مش جاي أبرر كل ده … أنا جاي أصلّح', delay: 4000 },
    { type: 'msg', text: 'وأول حاجة هصلحها… إني أكون أهدى…', delay: 4000 },
    { type: 'msg', text: 'وأوعدك بحاجة…', delay: 3500 },
    { type: 'msg', text: 'هفضل جنبك… مش يوم… ولا موقف… لا.. طول العمر', delay: 5000 },
    
    // 8. الفويس (المقطع الصوتي)
    { type: 'audio', delay: 3000 },
    
    // 9. التفاعل النهائي (الاختيارات)
    { type: 'msg', text: 'دلوقتي… القرار عندك', delay: 4000 },
    { type: 'choices', delay: 2000 }
];

// دالة إضافة رسالة جديدة للشاشة
function addMessage(text, isSentByMe, isGlitch = false) {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('message');
    // إذا كانت isSentByMe = true (رسائلها هي) تظهر بالأخضر، وإذا false (رسائلك) تظهر بالأبيض
    msgDiv.classList.add(isSentByMe ? 'sent' : 'received');
    if (isGlitch) msgDiv.classList.add('glitch-effect');
    msgDiv.innerText = text;
    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight; // النزول لأسفل المحادثة تلقائياً
}

// دالة إضافة المقطع الصوتي وتفعيله
function addAudioMessage() {
    const audioHtml = `
        <div class="message received" style="display: flex; align-items: center; gap: 10px; width: 250px;">
            <div class="play-btn" style="background: #00a884; border-radius: 50%; width: 40px; height: 40px; display: flex; justify-content: center; align-items: center; color: white; cursor: pointer;">
                <i class="fas fa-play"></i>
            </div>
            <div style="flex: 1;">
                <img src="https://i.imgur.com/vH9Z3tY.png" style="width: 100%; height: 20px; opacity: 0.6;" alt="waveform">
                <div style="display: flex; justify-content: space-between; font-size: 11px; color: gray; margin-top: 5px;">
                    <span>0:40</span>
                </div>
            </div>
            <audio class="voice-audio" src="record.mp3"></audio>
        </div>
    `;
    
    // إضافة الفويس للشاشة
    chatBox.insertAdjacentHTML('beforeend', audioHtml);
    chatBox.scrollTop = chatBox.scrollHeight;
    
    // برمجة زر التشغيل
    const newMsg = chatBox.lastElementChild;
    const playBtn = newMsg.querySelector('.play-btn');
    const icon = playBtn.querySelector('i');
    const audioEl = newMsg.querySelector('.voice-audio');

    playBtn.addEventListener('click', () => {
        if(audioEl.paused) {
            audioEl.play().then(() => {
                icon.className = 'fas fa-pause';
            }).catch(e => {
                alert("تنبيه: لا أستطيع العثور على ملف الصوت! تأكد أن اسمه 'record.mp3' وأنه في نفس الفولدر.");
            });
        } else {
            audioEl.pause();
            icon.className = 'fas fa-play';
        }
    });

    // إرجاع الأيقونة لشكل التشغيل عند انتهاء الصوت
    audioEl.onended = () => {
        icon.className = 'fas fa-play';
    };
}

// الدالة الرئيسية لتشغيل القصة الأولى
async function playStory() {
    for (let step of storyScript) {
        if (step.type === 'msg') {
            statusText.innerText = 'يكتب...';
            statusText.style.color = '#00a884'; 
            
            await new Promise(res => setTimeout(res, step.delay));
            
            statusText.innerText = 'متصل الآن';
            statusText.style.color = 'white';
            addMessage(step.text, false, step.isGlitch); 
            
            await new Promise(res => setTimeout(res, 500)); 

        } else if (step.type === 'pause') {
            statusText.innerText = 'متصل الآن';
            statusText.style.color = 'white';
            await new Promise(res => setTimeout(res, step.duration));
            
        } else if (step.type === 'audio') {
            statusText.innerText = 'يسجل مقطعاً صوتياً...';
            statusText.style.color = '#00a884';
            await new Promise(res => setTimeout(res, step.delay));
            statusText.innerText = 'متصل الآن';
            statusText.style.color = 'white';
            addAudioMessage();
            await new Promise(res => setTimeout(res, 1000));
            
        } else if (step.type === 'choices') {
            await new Promise(res => setTimeout(res, step.delay));
            choicesContainer.classList.remove('hidden'); 
            chatBox.scrollTop = chatBox.scrollHeight;
        }
    }
}

// بدء التشغيل التلقائي بمجرد فتح الصفحة
setTimeout(() => {
    playStory();
}, 1000);


// ==========================================
// الجزء الثاني: التفاعل، العودة بالزمن، والمحاكاة
// ==========================================

// جلب العناصر الجديدة التي سنحتاجها
const fadeOverlay = document.getElementById('fade-overlay');
const timeText = document.getElementById('time-text');
const keyboardContainer = document.getElementById('keyboard');
const chatInput = document.getElementById('chat-input');

// 1. برمجة أزرار الاختيارات
btnSad.addEventListener('click', async () => {
    choicesContainer.classList.add('hidden'); // إخفاء الأزرار
    addMessage('😔 لسه زعلانة', true); // إظهار اختيارها باللون الأخضر
    await new Promise(res => setTimeout(res, 1500));
    
    // ردك إذا كانت زعلانة
    statusText.innerText = 'يكتب...';
    await new Promise(res => setTimeout(res, 3000));
    statusText.innerText = 'متصل الآن';
    addMessage('حقك… وأنا هحاول تاني … ومش هسيبك', false);
    
    // الانتقال لمرحلة العودة بالزمن
    triggerTimeTravelTransition();
});

btnRestart.addEventListener('click', async () => {
    choicesContainer.classList.add('hidden'); // إخفاء الأزرار
    addMessage('❤️ ممكن نبدأ من جديد', true); // إظهار اختيارها باللون الأخضر
    await new Promise(res => setTimeout(res, 1500));
    
    // ردك إذا اختارت البداية من جديد
    statusText.innerText = 'يكتب...';
    await new Promise(res => setTimeout(res, 3000));
    statusText.innerText = 'متصل الآن';
    addMessage('أهو ده أجمل قرار في حياتي ❤️', false);
    
    // الانتقال لمرحلة العودة بالزمن
    triggerTimeTravelTransition();
});

// 2. دالة العودة بالزمن (الشاشة السوداء)
async function triggerTimeTravelTransition() {
    await new Promise(res => setTimeout(res, 2500)); // انتظار قليل بعد ردك
    
    // رسالتك التمهيدية
    statusText.innerText = 'يكتب...';
    await new Promise(res => setTimeout(res, 3000));
    statusText.innerText = 'متصل الآن';
    addMessage('تعالى اقولك المفروض كنت أعمل أي...', false);
    
    await new Promise(res => setTimeout(res, 4000)); // إعطائها وقت لتقرأ
    
    // إظهار الشاشة السوداء
    fadeOverlay.classList.remove('hidden');
    setTimeout(() => { fadeOverlay.style.opacity = '1'; }, 100);
    
    await new Promise(res => setTimeout(res, 2000)); // انتظار حتى تظلم الشاشة
    
    // إظهار نص 7 صباحاً
    timeText.classList.remove('hidden');
    
    await new Promise(res => setTimeout(res, 3500)); // إبقاء النص لثوانٍ
    
    // مسح المحادثة القديمة تماماً لتبدأ المحادثة الجديدة
    chatBox.innerHTML = '';
    
    // إخفاء الشاشة السوداء للعودة للواتساب
    timeText.classList.add('hidden');
    fadeOverlay.style.opacity = '0';
    setTimeout(() => { fadeOverlay.classList.add('hidden'); }, 2000);
    
    await new Promise(res => setTimeout(res, 2000));
    
    // بدء القصة التخيلية (7 صباحاً)
    playSecondStory();
}

// 3. دالة محاكاة كتابتها للردود (لوحة المفاتيح)
async function simulateHerTyping(text) {
    statusText.innerText = 'يكتب...'; // تظهر لها كأنها هي من تكتب
    
    // إظهار الكيبورد
    keyboardContainer.classList.remove('hidden');
    chatBox.style.paddingBottom = "250px"; // رفع المحادثة لأعلى حتى لا يغطيها الكيبورد
    chatBox.scrollTop = chatBox.scrollHeight;
    
    chatInput.value = ""; // تفريغ مربع النص
    
    // كتابة النص حرفاً بحرف
    for (let i = 0; i < text.length; i++) {
        chatInput.value += text.charAt(i);
        // سرعة كتابة عشوائية لتبدو كبشر حقيقي (بين 50 و 150 مللي ثانية للحرف)
        let typingSpeed = Math.floor(Math.random() * 100) + 50; 
        await new Promise(res => setTimeout(res, typingSpeed));
    }
    
    await new Promise(res => setTimeout(res, 500)); // توقف صغير بعد الانتهاء من الكتابة
    
    // إخفاء الكيبورد وتفريغ مربع النص
    keyboardContainer.classList.add('hidden');
    chatBox.style.paddingBottom = "20px";
    chatInput.value = "";
    
    statusText.innerText = 'متصل الآن';
    
    // إرسال الرسالة كرسالة منها (بالأخضر)
    addMessage(text, true);
}


// 4. سيناريو الساعة 7 صباحاً (اليوم المثالي) - محدث بالنهاية
const secondStoryScript = [
    { by: 'him', text: 'صباح الخير يا بطتي ❤️', delay: 2000 },
    { by: 'her', text: 'صباح الخير 🤭' },
    { by: 'him', text: 'كل سنة وانتي معايا… النهارده يومك أصلاً', delay: 3000 },
    { by: 'her', text: 'وإنت معايا أنا لسة صاحية على رسالتك' },
    { by: 'him', text: 'طب يلا قومي كده بسرعة… عايز أكون أول حد يقولك عيد سعيد 😂❤️', delay: 4000 },
    { by: 'her', text: 'حاضر حاضر 😂' },
    { by: 'him', text: 'يارب يومك يبقى خفيف كده ومفيهوش أي حاجة تضايقك يلا', delay: 4000 },
    { by: 'her', text: 'قومت أهو' },
    
    { by: 'pause', duration: 4000 }, 
    { by: 'her', text: 'أنا جيت' },
    { by: 'him', text: 'أهلا عاملة إيه دلوقتي و قوليلي ليه التأخير ده ؟', delay: 3000 },
    { by: 'her', text: 'لا مفيش اخدت شاور و لبست' },
    
    { by: 'pause', duration: 3000 }, 
    
    { by: 'him', text: 'وحشتيني على فكرة رغم إننا لسه بنتكلم 😏❤️', delay: 3000 },
    { by: 'her', text: '🤭🤭' },
    
    { by: 'him', text: 'بصي… أنا قررت حاجة', delay: 3500 },
    { by: 'him', text: 'النهارده مفيش أي نقاشات… ولا زعل… ولا أي حاجة', delay: 4000 },
    { by: 'him', text: 'النهارده بتاع بطتي وبس', delay: 3000 },
    { by: 'him', text: 'لو اتأخرتي في الرد شوية عادي على فكرة 😂', delay: 4000 },
    { by: 'him', text: 'أكيد مشغولة أو بتجهزي أو حاجة', delay: 3500 },
    { by: 'him', text: 'خدي راحتك خالص ❤️', delay: 3000 },
    { by: 'him', text: 'بما إنك رخمة و مش هتخليني أشوفك كنت متخيلك دلوقتي لابسة حاجة حلوة كده وبتضحكي 😄', delay: 5000 },
    { by: 'him', text: 'أصل ضحكتك دي بتعمل مود لوحدها والله', delay: 4000 },
    { by: 'him', text: 'بعد ما يخلص اليوم كدا عايز أسمع كل حاجة حتى لو تفاصيل صغيرة', delay: 4500 },
    { by: 'him', text: 'ولا اقولك أنا كده هغير الخطة…', delay: 3500 },
    { by: 'him', text: 'أنا هقعد أضحكك النهارده لحد ما تقوليلي بس يا يوسف 😂', delay: 4000 },
    { by: 'him', text: 'تعرفي إنك لما بتبقي مبسوطة أنا ببقى أهدى؟', delay: 4000 },
    { by: 'him', text: 'كأن كل حاجة بترتب لوحدها كده', delay: 3500 },
    { by: 'him', text: 'انتي بنتي على فكرة… مش هزار ❤️', delay: 3500 },
    { by: 'him', text: 'وده معناه إني المفروض أراعيكي وأهتم بيكي مش أضايقك', delay: 4500 },
    
    { by: 'pause', duration: 4000 }, 
    
    { by: 'him', text: 'عاملة إيه دلوقتي؟ مبسوطة؟ 👀', delay: 3500 },
    { by: 'her', text: 'طبعا مبسوطة كفاية وجودك' },
    { by: 'him', text: 'أهم سؤال عندي النهارده ده', delay: 3000 },
    { by: 'him', text: 'خلاص أنا كده راضي عن اليوم 😄', delay: 3500 },
    { by: 'him', text: 'طول ما انتي كويسة أنا كويس', delay: 3000 },
    { by: 'him', text: 'يلا بقى كفاية كلام… روحي انبسطي كده شوية', delay: 4000 },
    { by: 'him', text: 'وأنا موجود لو احتجتيني في أي وقت ❤️', delay: 3500 },
    { by: 'him', text: 'وبالمناسبة…', delay: 3000 },
    { by: 'him', text: 'أنا مبسوط إنك في حياتي بجد', delay: 3500 },
    { by: 'him', text: 'عيدي بقى ليه طعم علشانك', delay: 4000 },
    
    // --- الإضافة الجديدة ---
    { by: 'her', text: 'إنت عيدي و كل حاجة ليا 🤭' },
    { by: 'him', text: 'طب يلا و مستنيكي', delay: 3000 },
    { by: 'him', text: 'بحبك', delay: 2500 },
    { by: 'her', text: 'تسلم 🤭🤭' },
    { by: 'him', text: 'حتي النهاردة.؟😂', delay: 3000 },
    { by: 'her', text: 'عدي عدي 😂' },
    { by: 'him', text: 'مااااشي سلام 😂♥️', delay: 3000 },
    { by: 'her', text: 'سلام 🤭' },
    
    { by: 'end' } // أمر لإنهاء المحادثة وإظهار الشاشة
];

// دالة تشغيل القصة الثانية
async function playSecondStory() {
    for (let step of secondStoryScript) {
        if (step.by === 'him') {
            statusText.innerText = 'يكتب...';
            statusText.style.color = '#00a884';
            await new Promise(res => setTimeout(res, step.delay));
            statusText.innerText = 'متصل الآن';
            statusText.style.color = 'white';
            addMessage(step.text, false);
            await new Promise(res => setTimeout(res, 1000)); 
            
        } else if (step.by === 'her') {
            await new Promise(res => setTimeout(res, 1000)); 
            await simulateHerTyping(step.text);
            await new Promise(res => setTimeout(res, 1000)); 
            
        } else if (step.by === 'pause') {
            await new Promise(res => setTimeout(res, step.duration));
            
        } else if (step.by === 'end') {
            // انتظار 3 ثواني بعد آخر رسالة لتتمكن من قراءتها
            await new Promise(res => setTimeout(res, 3000));
            showFinalScreen();
        }
    }
}

// دالة إظهار رسالة النهاية
function showFinalScreen() {
    const finalScreen = document.getElementById('final-screen');
    finalScreen.classList.remove('hidden');
    // إضافة كلاس يفعّل الأنيميشن ببطء
    setTimeout(() => { 
        finalScreen.style.opacity = '1'; 
        finalScreen.classList.add('show');
    }, 100);
}
