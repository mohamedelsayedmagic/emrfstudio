'use strict';

const showcaseVideos = [
    {
        title: 'سنوية ديرما آرت',
        description: 'فيديو تغطية احتفالية بمناسبة سنوية عيادات Derma Art بأسلوب بصري وإيقاع جذاب.',
        youtubeId: 'ruSkAWifHTs',
        category: 'events',
        subcategory: 'derma_art_events',
        subcategoryLabel: 'فعاليات ديرما آرت',
        tags: ['events', 'فعاليات', 'مناسبات', 'derma art', 'ديرما ارت', 'ديرما آرت', 'سنوية ديرما ارت', 'سنوية', 'anniversary', 'shorts']
    },
    {
        title: 'Derma Art — Full AI',
        description: 'فيديو احتفالي لعيادات Derma Art مصنوع بالكامل بتقنيات الذكاء الاصطناعي (Full AI).',
        youtubeId: '_cak7a1hopI',
        category: 'events',
        subcategory: 'derma_art_events',
        subcategoryLabel: 'فعاليات ديرما آرت',
        tags: ['events', 'فعاليات', 'مناسبات', 'derma art', 'ديرما ارت', 'ديرما آرت', 'ai', 'full ai', 'ذكاء اصطناعي', 'shorts']
    },
    {
        title: 'SAAM Event — محاضرة Juvelook & Lenisna',
        description: 'فيديو ترويجي لمحاضرة Juvelook & Lenisna ضمن فعاليات مؤتمر SAAM للطب التجميلي.',
        youtubeId: 'QS9gQJe24rg',
        category: 'events',
        subcategory: 'saam_event',
        subcategoryLabel: 'SAAM Event',
        tags: ['events', 'فعاليات', 'مؤتمرات', 'saam', 'saam event', 'juvelook', 'lenisna', 'leninsa', 'pdlla', 'aesthetic', 'lecture', 'shorts']
    },
    {
        title: 'Juvelook & Lenisna — SAAM Event',
        description: 'فيديو بصري إبداعي لإبراز منتجي Juvelook وLenisna بتقنية PDLLA + HA ضمن فعاليات SAAM Event.',
        youtubeId: 'tWCSmExUpl8',
        category: 'events',
        subcategory: 'saam_event',
        subcategoryLabel: 'SAAM Event',
        tags: ['events', 'فعاليات', 'مؤتمرات', 'saam', 'saam event', 'juvelook', 'lenisna', 'leninsa', 'pdlla', 'ha', 'aesthetic', 'shorts']
    },
    {
        title: 'Derma Art - تهنئة اليوم الوطني السعودي',
        description: 'فيديو تهنئة من Derma Art بمناسبة اليوم الوطني السعودي.',
        driveId: '1jli9T54fg04zkZDR91Jrz71v2-LCVE5I',
        src: 'assets/videos/saudi-national-day/derma-art-greeting.mp4',
        poster: 'assets/img/video-posters/saudi-national-day/derma-art-greeting.webp',
        category: 'events',
        subcategory: 'saudi_national_day',
        subcategoryLabel: 'اليوم الوطني السعودي',
        tags: ['events', 'فعاليات', 'مناسبات', 'derma art', 'saudi national day', 'اليوم الوطني السعودي', 'تهنئة']
    },
    {
        title: 'Derma Art - اليوم الوطني السعودي 2',
        description: 'فيديو احتفالي ثانٍ من Derma Art بمناسبة اليوم الوطني السعودي.',
        driveId: '1iuRi_Cp0l8To1jfYVDAacw48oI95vfvF',
        src: 'assets/videos/saudi-national-day/derma-art-national-day-2.mp4',
        poster: 'assets/img/video-posters/saudi-national-day/derma-art-national-day-2.webp',
        category: 'events',
        subcategory: 'saudi_national_day',
        subcategoryLabel: 'اليوم الوطني السعودي',
        tags: ['events', 'فعاليات', 'مناسبات', 'derma art', 'saudi national day', 'اليوم الوطني السعودي', 'احتفال']
    },
    {
        title: 'اليوم الوطني السعودي - AI',
        description: 'فيديو احتفالي بمناسبة اليوم الوطني السعودي بتقنيات الذكاء الاصطناعي.',
        driveId: '1nWdi-4004juI5YtSK5kUtbC5cyNr2l_p',
        src: 'assets/videos/saudi-national-day/national-day-ai.mp4',
        poster: 'assets/img/video-posters/saudi-national-day/national-day-ai.webp',
        category: 'events',
        subcategory: 'saudi_national_day',
        subcategoryLabel: 'اليوم الوطني السعودي',
        tags: ['events', 'فعاليات', 'مناسبات', 'ai', 'saudi national day', 'اليوم الوطني السعودي', 'ذكاء اصطناعي']
    },
    {
        title: 'د. بشار - اليوم الوطني السعودي',
        description: 'فيديو احتفالي للدكتور بشار بمناسبة اليوم الوطني السعودي.',
        driveId: '1q_eneHitmlWpzv48--CnpRLT_EQn8J-t',
        src: 'assets/videos/saudi-national-day/dr-bashar-national-day.mp4',
        poster: 'assets/img/video-posters/saudi-national-day/dr-bashar-national-day.webp',
        category: 'events',
        subcategory: 'saudi_national_day',
        subcategoryLabel: 'اليوم الوطني السعودي',
        tags: ['events', 'فعاليات', 'مناسبات', 'دكتور بشار', 'saudi national day', 'اليوم الوطني السعودي', 'احتفال']
    },
    {
        title: 'بروز - تهنئة اليوم الوطني السعودي',
        description: 'فيديو تهنئة من بروز بمناسبة اليوم الوطني السعودي.',
        driveId: '1hhp9wBiBuzR6tt-UAxieqo2yyoBdyTDg',
        src: 'assets/videos/saudi-national-day/barooz-greeting.mp4',
        poster: 'assets/img/video-posters/saudi-national-day/barooz-greeting.webp',
        category: 'events',
        subcategory: 'saudi_national_day',
        subcategoryLabel: 'اليوم الوطني السعودي',
        tags: ['events', 'فعاليات', 'مناسبات', 'بروز', 'saudi national day', 'اليوم الوطني السعودي', 'تهنئة']
    },
    {
        title: 'بروز - تهنئة اليوم الوطني السعودي 2',
        description: 'فيديو تهنئة ثانٍ من بروز بمناسبة اليوم الوطني السعودي.',
        driveId: '1u54D5jemBGkPslPJl4N9Grsz58_mz-Rq',
        src: 'assets/videos/saudi-national-day/barooz-greeting-2.mp4',
        poster: 'assets/img/video-posters/saudi-national-day/barooz-greeting-2.webp',
        category: 'events',
        subcategory: 'saudi_national_day',
        subcategoryLabel: 'اليوم الوطني السعودي',
        tags: ['events', 'فعاليات', 'مناسبات', 'بروز', 'saudi national day', 'اليوم الوطني السعودي', 'تهنئة']
    },
    {
        title: 'إعلان مطعم - ستايل كرييتف',
        description: 'إعلان مطعم سريع وممتع بإيقاع بصري يجذب الانتباه ويبرز تجربة الأكل.',
        youtubeId: 'v9BjJFTXLkQ',
        category: 'cinematic',
        tags: ['restaurant', 'food', 'ad', 'creative', 'reel']
    },
    {
        title: 'إعلان مطعم - طريقة مختلفة وذكية',
        description: 'إعلان مطعم قصير بأسلوب مختلف وذكي يبرز الفكرة والإيقاع البصري بشكل جذاب.',
        youtubeId: '1dQtYD8WBvI',
        category: 'cinematic',
        tags: ['restaurant', 'food', 'ad', 'cinematic', 'shorts']
    },
    {
        title: 'إعلان شقة - طريقة مختلفة وذكية',
        description: 'إعلان قصير لشقة بأسلوب مختلف وذكي يبرز التفاصيل المهمة بشكل جذاب.',
        youtubeId: '3icWqJhZhPU',
        category: 'cinematic',
        tags: ['real estate', 'apartment', 'ad', 'smart', 'shorts']
    },
    {
        title: 'إيديت فارس الحصان',
        description: 'فيديو إيديت قصير لشخص راكب حصان بستايل سينمائي وحركة سريعة.',
        youtubeId: 'F7MNLdl6mhk',
        category: 'cinematic',
        tags: ['horse', 'ride', 'cinematic', 'edit']
    },
    {
        title: 'فيديو مدرس',
        description: 'فيديو قصير لمدرس يشرح بطريقة بسيطة وحضور واضح.',
        youtubeId: 's55hCdpmZSQ',
        category: 'education',
        tags: ['teacher', 'education', 'course']
    },
    {
        title: 'ريل مدرس',
        description: 'ريل لمدرس يعلن مواعيد الدروس للطلاب بشكل واضح.',
        youtubeId: 'm7pJqbCQ7CM',
        category: 'education',
        tags: ['teacher', 'education', 'reel']
    },
    {
        title: 'فيديو تعليمي لمدرس',
        description: 'فيديو قصير لمدرس ضمن أعمال المحتوى التعليمي.',
        youtubeId: 'sd38mKZ1rzQ',
        category: 'education',
        tags: ['teacher', 'education', 'shorts']
    },
    {
        title: 'فيديو انيميشن',
        description: 'فيديو انيميشن من صُنعى بالكامل يظهر استمرارية الشخصيات وكل أساليب وستايلات الجرافيك.',
        youtubeId: 'KgHGTdvQ59Q',
        category: 'cinematic',
        tags: ['animation', 'characters', 'graphics']
    },
    {
        title: 'ريل شركة عقارات',
        description: 'ريل لشركة عقارات يبرز اللقطات السريعة للمشروع والعلامة.',
        youtubeId: 'B_uKtq_-Cs0',
        category: 'cinematic',
        tags: ['real estate', 'property', 'reel']
    },
    {
        title: 'Engora Real Estate Ad',
        description: 'Short ad for Engora real estate company.',
        youtubeId: 'rVBxvUxl934',
        category: 'cinematic',
        tags: ['engora', 'real estate', 'ad']
    },
    {
        title: 'إعلان شقق سكنية',
        description: 'فيديو إعلان قصير عن شقق سكنية يبرز اللقطات السريعة والمساحات.',
        youtubeId: 'ZoL7wWQE1tA',
        category: 'cinematic',
        tags: ['real estate', 'apartments', 'ad', 'promo']
    },
    {
        title: 'إعلان قطعة أرض صحراوية',
        description: 'إعلان قصير لقطعة أرض صحراوية يبرز المساحة والموقع وخيارات الاستثمار.',
        youtubeId: 'UuolXgxDlfQ',
        category: 'cinematic',
        tags: ['real estate', 'land', 'desert', 'ad']
    },
    {
        title: 'إعلان محل سريع ومميز',
        description: 'إعلان قصير لمحل بطريقة مميزة وسريعة يركز على الحركة والخدمة.',
        youtubeId: '4YUuDbyk_Jg',
        category: 'cinematic',
        tags: ['shop', 'retail', 'ad', 'promo']
    },
    {
        title: 'إعلان Bowling Trailer متنقلة',
        description: 'إعلان سريع لـ bowling trailer متنقلة يبرز التجربة المتنقلة والحماس.',
        youtubeId: '9NJDEZxmWng',
        category: 'cinematic',
        tags: ['bowling', 'trailer', 'mobile', 'ad']
    },
    {
        title: 'فيديو تعريفي لشباب شركة SEA',
        description: 'فيديو تعريفي قصير يعرض شباب شركة SEA بأسلوب ممتع وحضور بصري سريع.',
        youtubeId: 'a4JtnCYXP9E',
        category: 'cinematic',
        tags: ['sea', 'company', 'team', 'intro', 'shorts']
    },
    {
        title: 'محامي بيتكلم عن نشر الشائعات',
        description: 'فيديو قصير لمحامي يشرح خطورة نشر الشائعات بطريقة مباشرة وسهلة.',
        youtubeId: 'M6BUnpOEaRw',
        category: 'lawyers_creators',
        tags: ['lawyer', 'legal', 'rumors', 'awareness', 'shorts']
    },
    {
        title: 'محامي بيتكلم عن الابتزاز الإلكتروني',
        description: 'فيديو قصير لمحامي يشرح الابتزاز الإلكتروني والتعامل القانوني معه بطريقة واضحة.',
        youtubeId: 'z5AaQEoOuWQ',
        category: 'lawyers_creators',
        tags: ['lawyer', 'legal', 'cyber extortion', 'awareness', 'shorts']
    },
    {
        title: 'محامي بيتكلم عن لو أنت متهم تعمل إيه',
        description: 'فيديو قصير يوضح فيه المحامي الخطوات التي يجب اتباعها لو أنت متهم في قضية.',
        youtubeId: 'EQafzaFK_6o',
        category: 'lawyers_creators',
        tags: ['lawyer', 'legal', 'accused', 'legal advice', 'shorts']
    },
    {
        title: 'محامي بيتكلم عن السرقة',
        description: 'فيديو قصير يشرح فيه المحامي موضوع السرقة من الناحية القانونية بطريقة واضحة.',
        youtubeId: 'KO_jBUdIyCk',
        category: 'lawyers_creators',
        tags: ['lawyer', 'legal', 'theft', 'awareness', 'shorts']
    },
    {
        title: 'Derma Art — Power Lifting Technique',
        description: 'فيديو طبي تجميلي لعيادات Derma Art يستعرض تقنية Power Lifting Technique لشد الوجه وإبراز الجمال الطبيعي.',
        youtubeId: 'jLwdxddCyh0',
        category: 'medical',
        tags: ['medical', 'derma art', 'power lifting', 'lifting', 'شد الوجه', 'doctor', 'cosmetic', 'dermatology', 'shorts']
    },
    {
        title: 'Derma Art — Monaco Cocktail',
        description: 'فيديو طبي تجميلي لعيادات Derma Art يبرز تقنية Monaco Cocktail لنضارة البشرة بمونتاج ومؤثرات قبل وبعد.',
        youtubeId: '7f44hIhU8IU',
        category: 'medical',
        tags: ['medical', 'derma art', 'monaco cocktail', 'cosmetic', 'dermatology', 'skin', 'تجميل', 'جلدية', 'نضارة', 'shorts']
    },
    {
        title: 'Derma Art — Monaco Cocktail 2',
        description: 'فيديو طبي لعيادات Derma Art تشرح فيه الدكتورة جلسة Monaco Cocktail ونتائجها بأسلوب مبسط.',
        youtubeId: '2-oGsUlMrds',
        category: 'medical',
        tags: ['medical', 'derma art', 'monaco cocktail', 'doctor', 'cosmetic', 'dermatology', 'تجميل', 'جلدية', 'shorts']
    },
    {
        title: 'Derma Art — حقن البوتوكس لفروة الرأس',
        description: 'فيديو طبي قصير لعيادات Derma Art يوضح فوائد حقن البوتوكس لفروة الرأس بأسلوب بصري جذاب.',
        youtubeId: 'HcikwOauyac',
        category: 'medical',
        tags: ['medical', 'derma art', 'botox', 'scalp', 'بوتوكس', 'فروة الرأس', 'doctor', 'cosmetic', 'dermatology', 'shorts']
    },
    {
        title: 'Bloom',
        description: 'فيديو «Bloom» ضمن أعمال EMRF Studio في القطاع الطبي.',
        youtubeId: 'ZOPh7JN-JAY',
        category: 'medical',
        tags: ['medical', 'bloom', 'shorts']
    },
    {
        title: 'الجديد في علاج الشعر 2',
        description: 'الفيديو الثاني بعنوان «الجديد في علاج الشعر» ضمن أعمال EMRF Studio الطبية.',
        youtubeId: 'FCu9iAyzV_0',
        category: 'medical',
        tags: ['medical', 'hair', 'hair treatment', 'علاج الشعر', 'shorts']
    },
    {
        title: 'دكتورة تتكلم عن فيتامين C',
        description: 'فيديو طبي قصير تتحدث فيه الدكتورة عن فيتامين C بشكل مبسط.',
        youtubeId: 'H9ihxvbz8c4',
        category: 'medical',
        tags: ['medical', 'doctor', 'vitamin c', 'فيتامين سي', 'health', 'shorts']
    },
    {
        title: 'الجديد في علاج الشعر',
        description: 'فيديو طبي بعنوان «الجديد في علاج الشعر» ضمن أعمال EMRF Studio.',
        youtubeId: 'CZjLVrfwzsY',
        category: 'medical',
        tags: ['medical', 'hair', 'hair treatment', 'علاج الشعر', 'shorts']
    },
    {
        title: 'دكتورة تتكلم عن البوتوكس',
        description: 'فيديو طبي قصير تتحدث فيه الدكتورة عن البوتوكس بشكل مبسط.',
        youtubeId: 'StyqPotjLfs',
        category: 'medical',
        tags: ['medical', 'doctor', 'botox', 'بوتوكس', 'cosmetic', 'shorts']
    },
    {
        title: 'جلسة تجديد شباب اليدين',
        description: 'فيديو لجلسة حقن تجميلية تهدف إلى تحسين مظهر تجاعيد اليدين واستعادة نضارتهما.',
        youtubeId: 'w8CKOJLUrPM',
        category: 'medical',
        tags: ['medical', 'cosmetic', 'hand rejuvenation', 'injection', 'shorts']
    },
    {
        title: 'PBSerum',
        description: 'فيديو قصير عن PBSerum ضمن أعمال القطاع الطبي والتجميلي.',
        youtubeId: 'pHkLoMtZrzw',
        category: 'medical',
        tags: ['medical', 'cosmetic', 'pbserum', 'doctor', 'shorts']
    },
    {
        title: 'دكتورة بتتكلم عن التمرين بانتظام والإجهاد',
        description: 'فيديو طبي قصير توضح فيه الدكتورة العلاقة بين ممارسة التمارين بانتظام والإجهاد.',
        youtubeId: 'tbHAA0ehIQE',
        category: 'medical',
        tags: ['medical', 'doctor', 'exercise', 'stress', 'shorts']
    },
    {
        title: 'دكتور بيتكلم عن سونار الأمعاء',
        description: 'فيديو طبي قصير يشرح فيه الدكتور سونار الأمعاء بطريقة واضحة ومبسطة.',
        youtubeId: '-rubt-Xt_aM',
        category: 'medical',
        tags: ['medical', 'doctor', 'bowel ultrasound', 'sonar', 'shorts']
    },
    {
        title: 'دكتور بيتكلم عن حساسية القمح واللاكتوز',
        description: 'فيديو طبي قصير يشرح فيه الدكتور حساسية القمح واللاكتوز بطريقة واضحة ومبسطة.',
        youtubeId: 'AvXZp8W4pLI',
        category: 'medical',
        tags: ['medical', 'doctor', 'gluten allergy', 'lactose intolerance', 'shorts']
    },
    {
        title: 'ريل تبييض الأسنان',
        description: 'جزء بسيط من فيديو لدكتور بيتكلم عن تبييض الأسنان .',
        youtubeId: 'LL5_I8knbtU',
        category: 'medical',
        tags: ['dental', 'whitening', 'reel']
    },
    {
        title: 'إعلان دكتور أسنان',
        description: 'إعلان سريع لدكتور أسنان يبرز الخدمات ونتائج الابتسامة.',
        youtubeId: '1VbDT7sx9eQ',
        category: 'medical',
        tags: ['dental', 'doctor', 'clinic', 'ad']
    },
    {
        title: 'جلسة تنظيف - ستايل كرييتف',
        description: 'فيديو قصير لجلسة تنظيف بطريقة كرييتف وممتعة يبرز التفاصيل بأسلوب جذاب.',
        youtubeId: '9HsxzQ60hXI',
        category: 'medical',
        tags: ['dental', 'cleaning', 'clinic', 'medical', 'shorts']
    },
    {
        title: 'دكتور يتكلم عن جرثومة المعدة',
        description: 'فيديو قصير بأسلوب ممتع يشرح جرثومة المعدة بطريقة واضحة وسهلة.',
        youtubeId: 'pi2FuCpumQc',
        category: 'medical',
        tags: ['medical', 'doctor', 'gastro', 'h-pylori', 'shorts']
    },
    {
        title: 'موشن Eye Bags و Dark Circles',
        description: 'فيديو موشن طبي ممتع يشرح حالة الانتفاخات والهالات السوداء تحت العين بشكل كرييتف.',
        youtubeId: '5UhqwmNW0r0',
        category: 'medical',
        tags: ['medical', 'dermatology', 'eye bags', 'dark circles', 'motion', 'shorts']
    },
    {
        title: 'المشاكل التجميلية لدى المريضة',
        description: 'فيديو قصير يوضح أبرز المشاكل التجميلية لدى المريضة بأسلوب ممتع وسهل الفهم.',
        youtubeId: 'WZy2qclRUJ0',
        category: 'medical',
        tags: ['medical', 'cosmetic', 'patient', 'dermatology', 'shorts']
    },
    {
        title: 'الحج محمد سالم - تجربة مع دكتور اندرو',
        description: 'فيديو تعريفي يروي فيه الحج محمد سالم مشاكله وتجربته العلاجية مع دكتور اندرو.',
        youtubeId: '_l4ncMvfYQA',
        category: 'medical',
        tags: ['medical', 'patient', 'testimonial', 'doctor', 'shorts']
    },
    {
        title: 'ريل مؤسسة عربيات',
        description: 'ريل سريع لمؤسسة عربيات يبرز الهوية والحركة.',
        youtubeId: 'b02eac8Gjpc',
        category: 'cinematic',
        tags: ['arabyat', 'foundation', 'reel']
    },
    {
        title: 'إعلان مشروب True Blood',
        description: 'إعلان قصير لمشروب True Blood بستايل سينمائي وحركة سريعة لشد الانتباه.',
        youtubeId: 'FEX6s_6WlTk',
        category: 'cinematic',
        tags: ['true blood', 'drink', 'ad']
    },
    {
        title: 'Dr. Noha - AI بالكامل',
        description: 'المشاهد مصنوعة بالكامل بالذكاء الاصطناعي ما عدا التأثيرات البصرية.',
        youtubeId: '4A7QFUq53sI',
        category: 'medical',
        tags: ['ai', 'medical', 'doctor', 'ذكاء اصطناعي']
    },
    {
        title: 'Dr. Menan Samy - عيادات التجميل',
        description: 'مشاهد بالذكاء الاصطناعي مدموجة بمونتاج خفيف وأنيق لعيادات التجميل.',
        youtubeId: 'ZHq2M-SLg_I',
        category: 'medical',
        tags: ['ai', 'medical', 'cosmetic', 'عيادات تجميل']
    },
    {
        title: 'المعتقدات — وثائقي يوتيوب',
        description: 'فيديو يوتيوب طويل بأسلوب سرد قصصي وبصري مشوّق يناقش كيف تتشكل المعتقدات.',
        youtubeId: 'umf8j6UNUjk',
        category: 'youtube_long',
        tags: ['المعتقدات', 'youtube long', 'long video', 'وثائقي']
    },
    {
        title: 'الهوية — وثائقي يوتيوب',
        description: 'فيديو يوتيوب سردي طويل يجمع بين الإيقاع البصري الهادئ والمونتاج العميق لاستكشاف مفهوم الهوية.',
        youtubeId: 'F198oqDdlk8',
        category: 'youtube_long',
        tags: ['الهوية', 'youtube long', 'long video', 'وثائقي']
    },
    {
        title: 'قصة ماكدونالدز — وثائقي يوتيوب',
        description: 'فيديو يوتيوب طويل يستعرض قصة علامة ماكدونالدز بمؤثرات بصرية ومونتاج احترافي يرفع الاحتفاظ بالمشاهد.',
        youtubeId: '9lQhpGcrDVA',
        category: 'youtube_long',
        tags: ['macdonald', 'ماكدونالدز', 'youtube long', 'long video']
    },
    {
        title: 'استراتيجية IKEA — وثائقي يوتيوب',
        description: 'فيديو يوتيوب طويل يحلل تجربة واستراتيجية إيكيا التسويقية بسرد بصري جذاب وموشن جرافيك توضيحي.',
        youtubeId: 'fNNj4rcpXPg',
        category: 'youtube_long',
        tags: ['IKEA', 'ايكيا', 'youtube long', 'long video']
    },
    {
        title: 'ثورة الآيفون — وثائقي يوتيوب',
        description: 'فيديو يوتيوب طويل يستعرض رحلة تطور iPhone وتأثيره في السوق العالمي بمونتاج ديناميكي مشوّق.',
        youtubeId: 'd633FvDxaDc',
        category: 'youtube_long',
        tags: ['iphone', 'ايفون', 'youtube long', 'long video']
    },
    {
        title: 'حكاية أوبر — وثائقي يوتيوب',
        description: 'فيديو يوتيوب طويل يروي قصة صعود شركة أوبر بأسلوب قصصي بصري يرفع معدل إكمال المشاهدة.',
        youtubeId: '5PYCt_rzzRA',
        category: 'youtube_long',
        tags: ['uber', 'اوبر', 'story', 'youtube long', 'long video']
    },
    {
        title: 'حرب الكولا — وثائقي يوتيوب',
        description: 'فيديو يوتيوب طويل يستعرض الصراع التسويقي الشهير في صناعة المشروبات بمونتاج سينمائي وإيقاع مشوّق.',
        youtubeId: 'mRZz-Lnx6Qw',
        category: 'youtube_long',
        tags: ['cola', 'كولا', 'war', 'youtube long', 'long video']
    },
    {
        title: 'عالم القطط — وثائقي يوتيوب',
        description: 'فيديو يوتيوب طويل بمونتاج بصري ممتع ومؤثرات صوتية متقنة تحافظ على تفاعل المشاهد للنهاية.',
        youtubeId: 'k9sY6JLUqq4',
        category: 'youtube_long',
        tags: ['cat', 'قطط', 'youtube long', 'long video']
    },
    {
        title: 'Dentist Ad - Smile Makeover',
        description: 'إعلان قصير لتجميل الأسنان يبرز التحول قبل/بعد ويعزز ثقة العيادة.',
        youtubeId: 'Qqipc_pW-h0',
        category: 'medical',
        tags: ['dental', 'smile', 'medical', 'ads']
    }
];

const VIDEO_CATEGORY_RULES = [
    {
        key: 'medical',
        label: 'القطاع الطبي',
        matches: (text) =>
            /\bdr\b/.test(text) ||
            text.includes('doctor') ||
            text.includes('عيادة') ||
            text.includes('طبي') ||
            text.includes('دكتور') ||
            text.includes('دكتورة') ||
            text.includes('علاج') ||
            text.includes('جلدية') ||
            text.includes('اسنان') ||
            text.includes('أسنان')
    },
    {
        key: 'events',
        label: 'Events',
        showWhenEmpty: true,
        emptyText: 'سيتم إضافة أعمال Events هنا قريبًا.',
        matches: (text) =>
            /\bevents?\b/.test(text) ||
            text.includes('فعالية') ||
            text.includes('فعاليات') ||
            text.includes('مؤتمر') ||
            text.includes('مؤتمرات') ||
            text.includes('مناسبة') ||
            text.includes('مناسبات') ||
            text.includes('saudi national day') ||
            text.includes('اليوم الوطني السعودي') ||
            text.includes('اليوم الوطنى السعودى')
    },
    {
        key: 'cinematic',
        label: 'قطاع الأفلام والإعلانات السينمائية',
        matches: (text) =>
            text.includes('film') ||
            text.includes('فيلم') ||
            text.includes('سينمائي') ||
            text.includes('cinematic') ||
            text.includes('اعلان') ||
            text.includes('إعلان') ||
            text.includes('برومو') ||
            text.includes('promo') ||
            text.includes('commercial') ||
            text.includes('كليب') ||
            text.includes('clip') ||
            text.includes('music video')
    },
    {
        key: 'youtube_long',
        label: 'فيديوهات يوتيوب',
        showWhenEmpty: true,
        emptyText: 'سيتم إضافة فيديوهات يوتيوب هنا قريبًا.',
        matches: (text) =>
            text.includes('youtube long') ||
            text.includes('long video') ||
            text.includes('فيديو يوتيوب طويل') ||
            text.includes('فيديوهات يوتيوب طويلة') ||
            text.includes('فيديوهات يوتيوب طويله') ||
            text.includes('يوتيوب طويل')
    },
    {
        key: 'education',
        label: 'قطاع المدرّسين والدورات التعليمية',
        matches: (text) =>
            text.includes('teacher') ||
            text.includes('teachers') ||
            text.includes('course') ||
            text.includes('courses') ||
            text.includes('مدرس') ||
            text.includes('مدرّس') ||
            text.includes('تعليم') ||
            text.includes('تعليمي') ||
            text.includes('دورة') ||
            text.includes('دورات')
    },
    {
        key: 'lawyers_creators',
        label: 'المحامين',
        matches: (text) =>
            text.includes('lawyer') ||
            text.includes('legal') ||
            text.includes('law') ||
            text.includes('محام') ||
            text.includes('محامي') ||
            text.includes('قانون') ||
            text.includes('قانوني') ||
            text.includes('صانع محتوى') ||
            text.includes('صناع المحتوى') ||
            text.includes('creator') ||
            text.includes('influencer')
    }
];

const FALLBACK_VIDEO_CATEGORY = {
    key: 'other',
    label: 'مشاريع متنوعة'
};

const CATEGORY_ALIASES = {
    saudi_national_day: {
        category: 'events',
        subcategory: 'saudi_national_day',
        subcategoryLabel: 'اليوم الوطني السعودي'
    }
};

const GALLERY_PAGE_SIZE = 6;
const youtubeFacades = new WeakMap();
const galleryPosterSources = new WeakMap();
let galleryPosterObserver;

function prefersCompactMedia() {
    return window.matchMedia('(max-width: 768px), (pointer: coarse)').matches ||
        Boolean(navigator.connection?.saveData);
}

function prefersLightweightEffects() {
    return prefersCompactMedia() || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function revealGalleryPoster(poster) {
    const source = galleryPosterSources.get(poster);
    if (source) {
        poster.src = source;
        galleryPosterSources.delete(poster);
    }
    galleryPosterObserver?.unobserve(poster);
}

function loadGalleryPoster(poster, src) {
    if (!('IntersectionObserver' in window)) {
        poster.src = src;
        return;
    }

    if (!galleryPosterObserver) {
        galleryPosterObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) {
                    return;
                }
                revealGalleryPoster(entry.target);
            });
        }, { rootMargin: '240px 0px' });
    }

    // Native lazy loading can fetch images several screens ahead on mobile.
    galleryPosterSources.set(poster, src);
    galleryPosterObserver.observe(poster);
}

document.addEventListener('DOMContentLoaded', () => {
    setupNavigation();
    setCurrentYear();
    setupSiteAudio();
    setupHeroTilt();
    setupLiteYoutubeEmbeds(document);
    setupLiteDriveVideos(document);
    renderVideoGallery();
    setupProofWall();
    setupScrollReveal();
});

function setupProofWall() {
    const showcase = document.querySelector('[data-proof-showcase]');
    if (!showcase) {
        return;
    }

    const filterButtons = Array.from(showcase.querySelectorAll('[data-proof-filter]'));
    const featuredSection = showcase.querySelector('[data-proof-section="featured"]');
    const quickSection = showcase.querySelector('[data-proof-section="quick"]');
    const mobileNav = showcase.querySelector('[data-proof-mobile-nav]');
    const carouselPrev = showcase.querySelector('[data-proof-carousel-prev]');
    const carouselNext = showcase.querySelector('[data-proof-carousel-next]');
    const carouselStatus = showcase.querySelector('[data-proof-carousel-status]');
    const featuredCards = featuredSection ? Array.from(featuredSection.querySelectorAll('.proof-card')) : [];

    filterButtons.forEach((button) => {
        button.addEventListener('click', () => {
            const filter = button.dataset.proofFilter || 'all';
            filterButtons.forEach((btn) => {
                btn.setAttribute('aria-pressed', String(btn === button));
            });

            if (featuredSection) {
                featuredSection.hidden = filter === 'quick';
            }
            if (mobileNav) {
                mobileNav.hidden = filter === 'quick';
            }
            if (quickSection) {
                quickSection.hidden = filter === 'featured';
            }
        });
    });

    if (featuredSection && featuredCards.length && carouselStatus) {
        let carouselFrame = 0;
        let activeCarouselIndex = -1;

        const getActiveCarouselIndex = () => {
            const containerRect = featuredSection.getBoundingClientRect();
            const containerCenter = containerRect.left + containerRect.width / 2;
            let closestIdx = 0;
            let minDistance = Infinity;
            featuredCards.forEach((card, idx) => {
                const rect = card.getBoundingClientRect();
                const cardCenter = rect.left + rect.width / 2;
                const dist = Math.abs(cardCenter - containerCenter);
                if (dist < minDistance) {
                    minDistance = dist;
                    closestIdx = idx;
                }
            });
            return closestIdx;
        };

        const updateCarouselStatus = () => {
            carouselFrame = 0;
            const idx = getActiveCarouselIndex();
            if (idx !== activeCarouselIndex) {
                activeCarouselIndex = idx;
                carouselStatus.textContent = `↔ اسحب للتصفح · ${idx + 1} / ${featuredCards.length}`;
            }
        };

        const scrollToCarouselCard = (targetIdx) => {
            const clamped = (targetIdx + featuredCards.length) % featuredCards.length;
            const targetCard = featuredCards[clamped];
            if (!targetCard) {
                return;
            }
            targetCard.scrollIntoView({
                behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
                block: 'nearest',
                inline: 'center'
            });
        };

        featuredSection.addEventListener('scroll', () => {
            if (!carouselFrame) {
                carouselFrame = window.requestAnimationFrame(updateCarouselStatus);
            }
        }, { passive: true });
        carouselPrev?.addEventListener('click', () => scrollToCarouselCard(getActiveCarouselIndex() - 1));
        carouselNext?.addEventListener('click', () => scrollToCarouselCard(getActiveCarouselIndex() + 1));
    }

    const lightbox = document.getElementById('proofLightbox');
    if (!lightbox) {
        return;
    }

    const triggers = Array.from(showcase.querySelectorAll('[data-proof-open]'));
    if (!triggers.length) {
        return;
    }

    const items = triggers.map((trigger) => {
        const card = trigger.closest('[data-proof-item]');
        const img = trigger.querySelector('img');
        const tag =
            card?.querySelector('.proof-card__tag')?.textContent?.trim() ||
            'نبض التسليم الفوري';
        const quote =
            card?.querySelector('.proof-card__quote, .proof-capsule__meta strong')?.textContent?.trim() ||
            '';
        const meta =
            card?.querySelector('.proof-card__meta span:last-child, .proof-capsule__meta span')?.textContent?.trim() ||
            'رسالة عميل موثّقة عبر واتساب';

        return {
            trigger,
            src: img?.getAttribute('src') || '',
            alt: img?.getAttribute('alt') || 'لقطة رأي العميل',
            tag,
            quote,
            meta
        };
    });

    const lightboxImg = lightbox.querySelector('[data-proof-lightbox-img]');
    const lightboxTag = lightbox.querySelector('[data-proof-lightbox-tag]');
    const lightboxQuote = lightbox.querySelector('[data-proof-lightbox-quote]');
    const lightboxMeta = lightbox.querySelector('[data-proof-lightbox-meta]');
    const lightboxCounter = lightbox.querySelector('[data-proof-lightbox-counter]');
    const prevBtn = lightbox.querySelector('[data-proof-prev]');
    const nextBtn = lightbox.querySelector('[data-proof-next]');
    const closeBtns = Array.from(lightbox.querySelectorAll('[data-proof-close]'));
    const closeButtonEl = lightbox.querySelector('.proof-lightbox__close');

    let activeIndex = 0;
    let lastTrigger = null;

    const renderLightboxItem = (index) => {
        activeIndex = (index + items.length) % items.length;
        const item = items[activeIndex];
        if (!item) {
            return;
        }
        if (lightboxImg) {
            lightboxImg.src = item.src;
            lightboxImg.alt = item.alt;
        }
        if (lightboxTag) {
            lightboxTag.textContent = item.tag;
        }
        if (lightboxQuote) {
            lightboxQuote.textContent = item.quote;
        }
        if (lightboxMeta) {
            lightboxMeta.textContent = item.meta;
        }
        if (lightboxCounter) {
            lightboxCounter.textContent = `${activeIndex + 1} / ${items.length}`;
        }
    };

    const openLightbox = (index, trigger) => {
        lastTrigger = trigger || null;
        renderLightboxItem(index);
        lightbox.hidden = false;
        document.body.style.overflow = 'hidden';
        closeButtonEl?.focus();
    };

    const closeLightbox = () => {
        if (lightbox.hidden) {
            return;
        }
        lightbox.hidden = true;
        document.body.style.overflow = '';
        if (lastTrigger && typeof lastTrigger.focus === 'function') {
            lastTrigger.focus();
        }
    };

    triggers.forEach((trigger, idx) => {
        trigger.addEventListener('click', () => openLightbox(idx, trigger));
    });

    closeBtns.forEach((btn) => {
        btn.addEventListener('click', closeLightbox);
    });

    prevBtn?.addEventListener('click', () => renderLightboxItem(activeIndex - 1));
    nextBtn?.addEventListener('click', () => renderLightboxItem(activeIndex + 1));

    document.addEventListener('keydown', (event) => {
        if (lightbox.hidden) {
            return;
        }
        if (event.key === 'Escape') {
            event.preventDefault();
            closeLightbox();
        } else if (event.key === 'ArrowLeft') {
            event.preventDefault();
            renderLightboxItem(activeIndex + 1);
        } else if (event.key === 'ArrowRight') {
            event.preventDefault();
            renderLightboxItem(activeIndex - 1);
        }
    });
}

function setupScrollReveal() {
    const elements = document.querySelectorAll('[data-reveal]');
    if (!elements.length) {
        return;
    }

    if (prefersLightweightEffects() || !('IntersectionObserver' in window)) {
        elements.forEach((el) => el.classList.add('is-revealed'));
        return;
    }

    document.body.classList.add('has-reveal');

    const observer = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-revealed');
                    obs.unobserve(entry.target);
                }
            });
        },
        {
            rootMargin: '0px 0px -20px 0px',
            threshold: 0.01
        }
    );

    elements.forEach((el) => observer.observe(el));
}

function setupSiteAudio() {
    const audio = document.querySelector('[data-site-audio]');
    const toggle = document.querySelector('[data-music-toggle]');
    const label = toggle?.querySelector('[data-music-label]');

    if (!audio || !toggle || !label) {
        return;
    }

    audio.volume = 0.28;

    const updateState = (isPlaying) => {
        const text = isPlaying ? 'إيقاف الموسيقى' : 'تشغيل الموسيقى';
        toggle.classList.toggle('is-playing', isPlaying);
        toggle.setAttribute('aria-pressed', String(isPlaying));
        toggle.setAttribute('aria-label', text);
        toggle.title = text;
        label.textContent = text;
    };

    toggle.addEventListener('click', async () => {
        if (!audio.paused) {
            audio.pause();
            return;
        }

        toggle.classList.add('is-loading');
        label.textContent = 'جارٍ التشغيل…';
        toggle.disabled = true;

        try {
            await audio.play();
        } catch (error) {
            updateState(false);
        } finally {
            toggle.disabled = false;
            toggle.classList.remove('is-loading');
        }
    });

    audio.addEventListener('play', () => {
        pauseOtherMedia(audio);
        updateState(true);
    });
    audio.addEventListener('pause', () => updateState(false));
    audio.addEventListener('error', () => {
        toggle.classList.remove('is-loading');
        toggle.disabled = false;
        label.textContent = 'تعذر تشغيل الموسيقى';
        toggle.setAttribute('aria-label', 'تعذر تشغيل الموسيقى');
    });

    updateState(false);
}

function setupHeroTilt() {
    const stage = document.querySelector('.hero__stage');
    if (!stage || prefersLightweightEffects()) {
        return;
    }

    let frameId = 0;
    let pointerX = 0;
    let pointerY = 0;

    const renderTilt = () => {
        const bounds = stage.getBoundingClientRect();
        const x = Math.min(Math.max((pointerX - bounds.left) / bounds.width, 0), 1);
        const y = Math.min(Math.max((pointerY - bounds.top) / bounds.height, 0), 1);
        const tiltX = (0.5 - y) * 5.5;
        const tiltY = (x - 0.5) * 5.5;

        stage.style.setProperty('--hero-tilt-x', `${tiltX.toFixed(2)}deg`);
        stage.style.setProperty('--hero-tilt-y', `${tiltY.toFixed(2)}deg`);
        stage.style.setProperty('--hero-shine-x', `${(x * 100).toFixed(1)}%`);
        stage.style.setProperty('--hero-shine-y', `${(y * 100).toFixed(1)}%`);
        document.documentElement.style.setProperty('--statue-shift-x', `${((x - 0.5) * -18).toFixed(1)}px`);
        document.documentElement.style.setProperty('--statue-shift-y', `${((y - 0.5) * -12).toFixed(1)}px`);
        document.documentElement.style.setProperty('--statue-tilt-x', `${(tiltX * 0.55).toFixed(2)}deg`);
        document.documentElement.style.setProperty('--statue-tilt-y', `${(tiltY * 0.55).toFixed(2)}deg`);
        frameId = 0;
    };

    stage.addEventListener('pointerenter', () => {
        stage.classList.add('is-tilting');
    });

    stage.addEventListener('pointermove', (event) => {
        pointerX = event.clientX;
        pointerY = event.clientY;
        if (!frameId) {
            frameId = window.requestAnimationFrame(renderTilt);
        }
    });

    stage.addEventListener('pointerleave', () => {
        if (frameId) {
            window.cancelAnimationFrame(frameId);
            frameId = 0;
        }
        stage.classList.remove('is-tilting');
        stage.style.removeProperty('--hero-tilt-x');
        stage.style.removeProperty('--hero-tilt-y');
        stage.style.removeProperty('--hero-shine-x');
        stage.style.removeProperty('--hero-shine-y');
        document.documentElement.style.removeProperty('--statue-shift-x');
        document.documentElement.style.removeProperty('--statue-shift-y');
        document.documentElement.style.removeProperty('--statue-tilt-x');
        document.documentElement.style.removeProperty('--statue-tilt-y');
    });
}

function setupNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navList = document.querySelector('.site-nav ul');

    if (!navToggle || !navList) {
        return;
    }

    const closeMenu = () => {
        navToggle.setAttribute('aria-expanded', 'false');
        navList.dataset.open = 'false';
    };

    const toggleMenu = () => {
        const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', String(!isExpanded));
        navList.dataset.open = String(!isExpanded);
    };

    navToggle.addEventListener('click', toggleMenu);

    navList.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            closeMenu();
        });
    });

    document.addEventListener('click', (event) => {
        const target = event.target;
        if (!target) {
            return;
        }
        if (navList.dataset.open !== 'true') {
            return;
        }
        if (!navList.contains(target) && target !== navToggle && !navToggle.contains(target)) {
            closeMenu();
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && navList.dataset.open === 'true') {
            closeMenu();
            navToggle.focus();
        }
    });

    observeSections(navList);
}

function setCurrentYear() {
    const nodes = document.querySelectorAll('[data-js="year"]');
    if (!nodes.length) {
        return;
    }
    const now = new Date().getFullYear().toString();
    nodes.forEach((node) => {
        node.textContent = now;
    });
}

function normaliseTextForSearch(input) {
    if (input == null) {
        return '';
    }
    return input
        .toString()
        .toLowerCase()
        .replace(/[\u064b-\u0652]/g, '')
        .replace(/[.,/#!$%?\^&*;:{}=\-_`~()\[\]|<>\"'،؛]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

function buildVideoSearchText(item) {
    const parts = [item.title, item.description];
    if (Array.isArray(item.tags)) {
        parts.push(item.tags.join(' '));
    }
    if (item.category) {
        parts.push(item.category);
    }
    const sub = getVideoSubcategory(item);
    if (sub) {
        parts.push(sub.key, sub.label);
    }
    return normaliseTextForSearch(parts.filter(Boolean).join(' '));
}

function resolveCategoryAlias(key) {
    if (!key) {
        return null;
    }
    return CATEGORY_ALIASES[key] || null;
}

function getVideoSubcategory(item) {
    if (item.subcategory) {
        return {
            key: item.subcategory,
            label: item.subcategoryLabel || item.subcategory
        };
    }
    const alias = resolveCategoryAlias(item.category);
    if (alias?.subcategory) {
        return {
            key: alias.subcategory,
            label: alias.subcategoryLabel || alias.subcategory
        };
    }
    return null;
}

function buildGroupSubcategories(items) {
    const buckets = new Map();
    items.forEach((item) => {
        const sub = getVideoSubcategory(item);
        if (!sub) {
            return;
        }
        if (!buckets.has(sub.key)) {
            buckets.set(sub.key, {
                key: sub.key,
                label: sub.label,
                items: []
            });
        }
        buckets.get(sub.key).items.push(item);
    });
    return Array.from(buckets.values());
}

function detectVideoCategory(item) {
    if (item.category) {
        const alias = resolveCategoryAlias(item.category);
        const categoryKey = alias ? alias.category : item.category;
        const explicit = VIDEO_CATEGORY_RULES.find((rule) => rule.key === categoryKey);
        if (explicit) {
            return explicit.key;
        }
        if (categoryKey === FALLBACK_VIDEO_CATEGORY.key) {
            return FALLBACK_VIDEO_CATEGORY.key;
        }
    }

    const text = buildVideoSearchText(item);

    for (const rule of VIDEO_CATEGORY_RULES) {
        if (rule.matches(text, item)) {
            return rule.key;
        }
    }

    return FALLBACK_VIDEO_CATEGORY.key;
}

function getVideoCategoryLabel(key) {
    if (key === FALLBACK_VIDEO_CATEGORY.key) {
        return FALLBACK_VIDEO_CATEGORY.label;
    }
    const rule = VIDEO_CATEGORY_RULES.find((entry) => entry.key === key);
    return rule ? rule.label : FALLBACK_VIDEO_CATEGORY.label;
}

function renderVideoGallery() {
    const gallery = document.querySelector('[data-video-gallery]');
    if (!gallery) {
        return;
    }

    document.body.classList.add('home-page');

    gallery.innerHTML = '';

    if (!Array.isArray(showcaseVideos) || !showcaseVideos.length) {
        const emptyState = document.createElement('p');
        emptyState.textContent = 'أضِف أعمال الفيديو إلى القائمة داخل main.js ليظهر المعرض هنا.';
        emptyState.setAttribute('data-reveal', '');
        gallery.appendChild(emptyState);
        return;
    }

    const groups = buildGalleryGroups();

    if (!groups.length) {
        const emptyState = document.createElement('p');
        emptyState.textContent = 'أضِف أعمال الفيديو إلى القائمة داخل main.js ليظهر المعرض هنا.';
        gallery.appendChild(emptyState);
        return;
    }

    const urlParams = new URLSearchParams(window.location.search);
    const requestedCategoryRaw = urlParams.get('category');
    const requestedAlias = resolveCategoryAlias(requestedCategoryRaw);
    const requestedCategory = requestedAlias ? requestedAlias.category : requestedCategoryRaw;
    const requestedSubcategory = urlParams.get('subcategory') || urlParams.get('event') || requestedAlias?.subcategory || 'all';
    let activeKey =
        requestedCategory && groups.some((g) => g.key === requestedCategory)
            ? requestedCategory
            : groups[0].key;
    const initialGroup = groups.find((g) => g.key === activeKey);
    let activeSubcategory =
        requestedSubcategory !== 'all' && initialGroup?.subcategories.some((sub) => sub.key === requestedSubcategory)
            ? requestedSubcategory
            : 'all';
    let visibleCount = GALLERY_PAGE_SIZE;
    let searchQuery = '';

    const toolbar = document.createElement('div');
    toolbar.className = 'media-gallery__toolbar';

    const filters = document.createElement('div');
    filters.className = 'media-filters';
    filters.setAttribute('aria-label', 'تصفية معرض الأعمال');

    const controlsRow = document.createElement('div');
    controlsRow.className = 'media-gallery__controls';

    const searchWrap = document.createElement('div');
    searchWrap.className = 'media-search';

    const searchInput = document.createElement('input');
    searchInput.className = 'media-search__input';
    searchInput.type = 'search';
    searchInput.placeholder = 'ابحث (مثل: Events، AI، موشن، أسنان، عقارات…)';
    searchInput.setAttribute('aria-label', 'ابحث في معرض الأعمال');

    searchWrap.appendChild(searchInput);

    const status = document.createElement('p');
    status.className = 'media-gallery__status';
    status.setAttribute('aria-live', 'polite');

    controlsRow.append(searchWrap, status);

    const heading = document.createElement('h3');
    heading.className = 'media-gallery__active-title';

    const subfilters = document.createElement('div');
    subfilters.className = 'media-subfilters';
    subfilters.setAttribute('role', 'group');
    subfilters.setAttribute('aria-label', 'تصفية فرعية داخل القسم');
    subfilters.hidden = true;

    const grid = document.createElement('div');
    grid.className = 'media-grid';
    grid.id = 'portfolio-grid';

    const loadMore = document.createElement('button');
    loadMore.className = 'media-gallery__more';
    loadMore.type = 'button';
    loadMore.setAttribute('aria-controls', grid.id);
    loadMore.textContent = 'عرض المزيد من الأعمال';

    const filterButtons = new Map();

    const selectCategory = (key, scrollToShowcase = false, subcategory = 'all') => {
        const alias = resolveCategoryAlias(key);
        const resolvedKey = alias ? alias.category : key;
        const resolvedSub = subcategory !== 'all' ? subcategory : alias?.subcategory || 'all';
        const targetGroup = groups.find((g) => g.key === resolvedKey);
        if (!targetGroup) {
            return;
        }
        activeKey = resolvedKey;
        activeSubcategory =
            resolvedSub !== 'all' && targetGroup.subcategories.some((sub) => sub.key === resolvedSub)
                ? resolvedSub
                : 'all';
        searchQuery = '';
        searchInput.value = '';
        visibleCount = GALLERY_PAGE_SIZE;
        paintGallery();
        if (scrollToShowcase) {
            const showcaseSection = document.getElementById('showcase');
            showcaseSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    groups.forEach((group) => {
        const button = document.createElement('button');
        button.className = 'media-filter';
        button.type = 'button';
        button.textContent = `${group.label} (${group.items.length})`;
        button.setAttribute('aria-controls', grid.id);
        button.setAttribute('aria-pressed', String(group.key === activeKey));
        button.addEventListener('click', () => {
            if (activeKey === group.key && !searchQuery && activeSubcategory === 'all') {
                return;
            }
            selectCategory(group.key, false);
        });
        filterButtons.set(group.key, button);
        filters.appendChild(button);
    });

    searchInput.addEventListener('input', () => {
        searchQuery = normaliseTextForSearch(searchInput.value);
        visibleCount = GALLERY_PAGE_SIZE;
        paintGallery();
    });

    document.querySelectorAll('[data-industry-filter]').forEach((item) => {
        const targetKey = item.dataset.industryFilter;
        if (!targetKey) {
            return;
        }
        const activate = () => selectCategory(targetKey, true);
        item.addEventListener('click', activate);
        item.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                activate();
            }
        });
    });

    loadMore.addEventListener('click', () => {
        visibleCount += GALLERY_PAGE_SIZE;
        paintGallery(true);
    });

    toolbar.append(filters, controlsRow);
    gallery.append(toolbar, heading, subfilters, grid, loadMore);
    paintGallery();

    function renderSubfilters(group) {
        if (searchQuery || !group.subcategories.length) {
            subfilters.hidden = true;
            subfilters.replaceChildren();
            return;
        }

        const fragment = document.createDocumentFragment();
        const options = [
            { key: 'all', label: 'الكل', count: group.items.length },
            ...group.subcategories.map((sub) => ({
                key: sub.key,
                label: sub.label,
                count: sub.items.length
            }))
        ];

        options.forEach((option) => {
            const button = document.createElement('button');
            button.className = 'media-subfilter';
            button.type = 'button';
            button.textContent = `${option.label} (${option.count})`;
            button.setAttribute('aria-controls', grid.id);
            button.setAttribute('aria-pressed', String(option.key === activeSubcategory));
            button.addEventListener('click', () => {
                if (activeSubcategory === option.key) {
                    return;
                }
                activeSubcategory = option.key;
                visibleCount = GALLERY_PAGE_SIZE;
                paintGallery();
            });
            fragment.appendChild(button);
        });

        subfilters.replaceChildren(fragment);
        subfilters.hidden = false;
    }

    function paintGallery(append = false) {
        const group = groups.find((entry) => entry.key === activeKey) || groups[0];
        const activeSub =
            !searchQuery && activeSubcategory !== 'all'
                ? group.subcategories.find((entry) => entry.key === activeSubcategory) || null
                : null;
        if (!activeSub) {
            activeSubcategory = 'all';
        }
        const sourceItems = searchQuery
            ? showcaseVideos.filter((item) => buildVideoSearchText(item).includes(searchQuery))
            : activeSub
                ? activeSub.items
                : group.items;
        const items = sourceItems.slice(0, visibleCount);
        const previousCount = append ? grid.children.length : 0;
        const restoreFocus = append && document.activeElement === loadMore;

        if (!append) {
            renderSubfilters(group);
            grid.querySelectorAll('img').forEach((poster) => {
                galleryPosterObserver?.unobserve(poster);
                galleryPosterSources.delete(poster);
            });
            grid.querySelectorAll('video').forEach((video) => {
                video.pause();
                video.removeAttribute('src');
                video.load();
            });
            grid.replaceChildren();
        }

        heading.textContent = searchQuery
            ? `نتائج البحث: «${searchInput.value.trim()}»`
            : activeSub
                ? `${group.label} · ${activeSub.label}`
                : group.label;
        if (items.length) {
            grid.append(...items.slice(previousCount).map((item) => createMediaCard(item)));
            status.textContent = `عرض ${items.length} من ${sourceItems.length} أعمال`;
        } else {
            const emptyState = document.createElement('p');
            emptyState.className = 'media-group__empty';
            emptyState.textContent = searchQuery
                ? 'لا توجد أعمال مطابقة لبحثك. جرّب كلمة أخرى مثل: Events، AI، موشن، أسنان، عقارات.'
                : group.emptyText || 'سيتم إضافة أعمال جديدة هنا قريبًا.';
            grid.replaceChildren(emptyState);
            status.textContent = 'لا توجد أعمال مطابقة';
        }
        loadMore.hidden = items.length >= sourceItems.length;

        filterButtons.forEach((button, key) => {
            button.setAttribute('aria-pressed', String(!searchQuery && key === group.key));
        });

        setupLiteYoutubeEmbeds(grid);
        setupLiteDriveVideos(grid);
        if (restoreFocus && loadMore.hidden) {
            grid.children[previousCount]?.querySelector('button, video, a')?.focus({ preventScroll: true });
        }
    }
}

function buildGalleryGroups() {
    const groupedItems = new Map();

    showcaseVideos.forEach((item) => {
        const categoryKey = detectVideoCategory(item);
        if (!groupedItems.has(categoryKey)) {
            groupedItems.set(categoryKey, []);
        }
        groupedItems.get(categoryKey).push(item);
    });

    const categoryOrder = [
        'medical',
        'events',
        'cinematic',
        'youtube_long',
        'lawyers_creators',
        FALLBACK_VIDEO_CATEGORY.key,
        'education'
    ];

    const groups = categoryOrder
        .map((key) => {
            const items = groupedItems.get(key) || [];
            const rule = VIDEO_CATEGORY_RULES.find((entry) => entry.key === key);
            return {
                key,
                label: getVideoCategoryLabel(key),
                items,
                subcategories: buildGroupSubcategories(items),
                emptyText: rule?.emptyText || '',
                showWhenEmpty: Boolean(rule?.showWhenEmpty)
            };
        })
        .filter((group) => group.items.length || group.showWhenEmpty);

    groups.push({
        key: 'all',
        label: 'كل الأعمال',
        items: [...showcaseVideos],
        subcategories: [],
        emptyText: '',
        showWhenEmpty: false
    });

    return groups;
}

function createMediaCard(item) {
    const card = document.createElement('article');
    card.className = 'media-card';
    if (item.category === 'youtube_long') {
        card.classList.add('media-card--wide');
    }

    const media = createMediaElement(item);
    if (media) {
        card.appendChild(media);
    }

    const meta = document.createElement('div');
    meta.className = 'media-card__meta';

    if (item.title) {
        const title = document.createElement('h3');
        title.className = 'media-card__title';
        title.textContent = item.title;
        meta.appendChild(title);
    }

    if (item.description) {
        const desc = document.createElement('p');
        desc.className = 'media-card__desc';
        desc.textContent = item.description;
        meta.appendChild(desc);
    }

    if (meta.children.length) {
        card.appendChild(meta);
    }

    return card;
}

function createMediaElement(item) {
    if (item.youtubeId) {
        const frame = document.createElement('div');
        frame.className = 'media-card__frame';
        if (item.category === 'youtube_long') {
            frame.classList.add('media-card__frame--wide');
        }

        frame.appendChild(createYoutubeFacade(item));
        return frame;
    }

    if (item.driveId) {
        const frame = document.createElement('div');
        frame.className = 'media-card__frame media-card__frame--native';
        frame.appendChild(createDriveFacade(item));
        return frame;
    }

    if (!item.src) {
        return null;
    }

    const video = document.createElement('video');
    video.className = 'media-card__video';
    video.controls = true;
    video.playsInline = true;
    video.preload = 'none';
    video.addEventListener('play', () => pauseOtherMedia(video));
    if (item.poster) {
        video.poster = item.poster;
    }

    const source = document.createElement('source');
    source.src = item.src;
    source.type = deriveMimeType(item.src);
    video.appendChild(source);

    const fallback = document.createElement('p');
    fallback.textContent = 'متصفحك لا يدعم تشغيل الفيديو.';
    video.appendChild(fallback);

    return video;
}

function deriveMimeType(path) {
    const extension = path.split('.').pop()?.toLowerCase();
    if (extension === 'webm') {
        return 'video/webm';
    }
    if (extension === 'ogg' || extension === 'ogv') {
        return 'video/ogg';
    }
    return 'video/mp4';
}

function createYoutubeFacade(item) {
    const button = document.createElement('button');
    button.className = 'lite-youtube';
    button.type = 'button';
    button.dataset.youtubeLite = '';
    button.dataset.youtubeId = item.youtubeId;
    button.dataset.youtubeTitle = item.title || 'فيديو من أعمال EMRF Studio';
    button.dataset.youtubeFrameClass = 'media-card__embed';
    button.setAttribute('aria-label', `تشغيل الفيديو: ${button.dataset.youtubeTitle}`);

    const poster = document.createElement('img');
    poster.className = 'lite-youtube__poster';
    const highResolutionPoster = `https://i.ytimg.com/vi_webp/${item.youtubeId}/maxresdefault.webp`;
    const fallbackPoster = `https://i.ytimg.com/vi/${item.youtubeId}/hqdefault.jpg`;
    poster.addEventListener(
        'error',
        () => {
            if (poster.src !== fallbackPoster) {
                poster.src = fallbackPoster;
            }
        },
        { once: true }
    );
    poster.alt = '';
    poster.loading = 'lazy';
    poster.decoding = 'async';
    poster.fetchPriority = 'low';
    poster.width = 1280;
    poster.height = 720;
    loadGalleryPoster(poster, prefersCompactMedia() ? fallbackPoster : highResolutionPoster);

    const shade = document.createElement('span');
    shade.className = 'lite-youtube__shade';
    shade.setAttribute('aria-hidden', 'true');

    const sub = getVideoSubcategory(item);
    const contextText = item.contextLabel || sub?.label || '';

    const play = document.createElement('span');
    play.className = 'lite-youtube__play';
    play.setAttribute('aria-hidden', 'true');

    const label = document.createElement('span');
    label.className = 'lite-youtube__label';
    label.textContent = 'تشغيل الفيديو';

    if (contextText) {
        const context = document.createElement('span');
        context.className = 'lite-drive__context';
        context.textContent = contextText;
        button.append(poster, shade, context, play, label);
    } else {
        button.append(poster, shade, play, label);
    }
    return button;
}

function setupLiteYoutubeEmbeds(root) {
    root.querySelectorAll('[data-youtube-lite]').forEach((button) => {
        if (button.dataset.youtubeEnhanced === 'true') {
            return;
        }

        const poster = button.querySelector('.lite-youtube__poster[data-fallback-src]');
        if (poster) {
            const useFallbackPoster = () => {
                if (poster.src !== poster.dataset.fallbackSrc) {
                    poster.src = poster.dataset.fallbackSrc;
                }
            };
            poster.addEventListener('error', useFallbackPoster, { once: true });
            if (poster.complete && poster.naturalWidth === 0) {
                useFallbackPoster();
            }
        }

        button.dataset.youtubeEnhanced = 'true';
        button.addEventListener('click', () => loadYoutubeEmbed(button));
    });
}

function pauseOtherMedia(activeMedia) {
    document.querySelectorAll('video, [data-site-audio]').forEach((media) => {
        if (media !== activeMedia) {
            media.pause();
        }
    });
    // Restore the original preview to stop cross-origin playback without loading an API.
    document.querySelectorAll('iframe[data-youtube-player]').forEach((iframe) => {
        const facade = youtubeFacades.get(iframe);
        if (iframe !== activeMedia && facade) {
            iframe.replaceWith(facade);
        }
    });
}

function loadYoutubeEmbed(button) {
    const videoId = button.dataset.youtubeId || '';
    if (!/^[A-Za-z0-9_-]{6,20}$/.test(videoId)) {
        return;
    }

    // Keep detached previews out of the observer while their player is active.
    const poster = button.querySelector('img');
    if (poster) {
        revealGalleryPoster(poster);
    }

    const iframe = document.createElement('iframe');
    iframe.dataset.youtubePlayer = '';
    iframe.className = button.dataset.youtubeFrameClass || 'media-card__embed';
    iframe.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;
    iframe.title = button.dataset.youtubeTitle || button.getAttribute('aria-label') || 'YouTube video';
    iframe.allow =
        'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';

    pauseOtherMedia(iframe);
    youtubeFacades.set(iframe, button);
    button.replaceWith(iframe);
    iframe.focus();
}

function createDriveFacade(item) {
    const button = document.createElement('button');
    button.className = 'lite-youtube lite-drive';
    button.type = 'button';
    button.dataset.driveLite = '';
    button.dataset.driveId = item.driveId;
    button.dataset.driveTitle = item.title || 'فيديو من أعمال EMRF Studio';
    button.dataset.videoSrc = item.src || '';
    button.dataset.videoPoster = item.poster || '';
    button.setAttribute('aria-label', `تشغيل الفيديو: ${button.dataset.driveTitle}`);

    const poster = document.createElement('img');
    poster.className = 'lite-youtube__poster';
    poster.alt = '';
    poster.loading = 'lazy';
    poster.decoding = 'async';
    poster.fetchPriority = 'low';
    poster.width = 1080;
    poster.height = 1920;
    poster.addEventListener('error', () => poster.remove(), { once: true });
    const thumbnailWidth = prefersCompactMedia() ? 480 : 1200;
    loadGalleryPoster(poster, item.poster || `https://drive.google.com/thumbnail?id=${item.driveId}&sz=w${thumbnailWidth}`);

    const shade = document.createElement('span');
    shade.className = 'lite-youtube__shade';
    shade.setAttribute('aria-hidden', 'true');

    const sub = getVideoSubcategory(item);
    const contextText = item.contextLabel || sub?.label || getVideoCategoryLabel(detectVideoCategory(item));

    const play = document.createElement('span');
    play.className = 'lite-youtube__play';
    play.setAttribute('aria-hidden', 'true');

    const label = document.createElement('span');
    label.className = 'lite-youtube__label';
    label.textContent = 'تشغيل الفيديو';

    if (contextText) {
        const context = document.createElement('span');
        context.className = 'lite-drive__context';
        context.textContent = contextText;
        button.append(poster, shade, context, play, label);
    } else {
        button.append(poster, shade, play, label);
    }
    return button;
}

function setupLiteDriveVideos(root) {
    root.querySelectorAll('[data-drive-lite]').forEach((button) => {
        if (button.dataset.driveEnhanced === 'true') {
            return;
        }

        button.dataset.driveEnhanced = 'true';
        button.addEventListener('click', () => loadDriveVideo(button), { once: true });
    });
}

function loadDriveVideo(button) {
    const driveId = button.dataset.driveId || '';
    if (!/^[A-Za-z0-9_-]{10,100}$/.test(driveId)) {
        return;
    }

    const poster = button.querySelector('img');
    if (poster) {
        galleryPosterObserver?.unobserve(poster);
        galleryPosterSources.delete(poster);
    }

    const frame = button.parentElement;
    const video = document.createElement('video');
    video.className = 'media-card__video media-card__video--inline';
    video.controls = true;
    video.playsInline = true;
    video.preload = 'none';
    video.poster = button.dataset.videoPoster || '';
    video.setAttribute('aria-label', button.dataset.driveTitle);

    const showFallback = () => {
        const restoreFocus = document.activeElement === video;
        video.pause();
        video.removeAttribute('src');
        video.load();

        const fallback = document.createElement('div');
        fallback.className = 'media-card__playback-error';
        fallback.setAttribute('role', 'status');

        const message = document.createElement('p');
        message.textContent = 'تعذر تشغيل الفيديو. يمكنك مشاهدة النسخة الأصلية.';
        const link = document.createElement('a');
        link.className = 'btn btn--ghost';
        link.href = `https://drive.google.com/file/d/${driveId}/view`;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = 'مشاهدة الفيديو';
        fallback.append(message, link);
        frame.replaceChildren(fallback);
        if (restoreFocus) {
            link.focus({ preventScroll: true });
        }
    };

    video.addEventListener('error', showFallback, { once: true });
    video.addEventListener('play', () => pauseOtherMedia(video));

    button.replaceWith(video);
    if (!button.dataset.videoSrc) {
        showFallback();
        return;
    }

    video.src = button.dataset.videoSrc;
    video.focus();
    // A blocked autoplay request leaves the native play control available.
    video.play().catch(() => {});
}

function observeSections(navList) {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
        return;
    }

    const links = Array.from(navList.querySelectorAll('a[href^="#"]'));
    if (!links.length) {
        return;
    }

    const sections = links
        .map((link) => {
            const id = link.getAttribute('href')?.slice(1);
            if (!id) {
                return null;
            }
            return document.getElementById(id);
        })
        .filter(Boolean);

    if (!sections.length) {
        return;
    }

    const clearAria = () => {
        links.forEach((link) => link.removeAttribute('aria-current'));
    };

    const observer = new IntersectionObserver(
        (entries) => {
            const visible = entries
                .filter((entry) => entry.isIntersecting)
                .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

            if (!visible.length) {
                return;
            }

            const topEntry = visible[0];
            const id = topEntry.target.id;
            const activeLink = links.find((link) => link.getAttribute('href') === `#${id}`);
            if (!activeLink) {
                return;
            }
            clearAria();
            activeLink.setAttribute('aria-current', 'page');
        },
        {
            rootMargin: '-45% 0px -45% 0px',
            threshold: [0, 0.25, 0.5, 0.75, 1]
        }
    );

    sections.forEach((section) => observer.observe(section));
}
