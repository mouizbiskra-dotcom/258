// ============ STATE ============
let currentUser = null;
let currentRole = null;
let selectedDoctorId = null;
let rescheduleApptId = null;
let rescheduleDoctorId = null;

const $ = id => document.getElementById(id);

// ============ TRANSLATIONS ============
const lang = {
  ar: {
    appName:'MYDOC', loading:'جاري التحميل...', error:'خطأ', success:'نجاح', info:'معلومات',
    yes:'نعم', no:'لا', save:'حفظ', cancel:'إلغاء', delete:'حذف', edit:'تعديل', close:'إغلاق',
    search:'بحث', confirm:'تأكيد', send:'إرسال', create:'إنشاء', update:'تحديث', back:'رجوع',
    // Auth
    login:'تسجيل الدخول', register:'تسجيل', email:'البريد الإلكتروني', password:'كلمة المرور',
    loginAsPatient:'تسجيل كمريض', loginAsDoctor:'تسجيل كطبيب', loginAsClinic:'تسجيل كعيادة', name:'الاسم', phone:'الهاتف',
    createClinicAccount:'إنشاء حساب عيادة جديد', clinicName:'اسم العيادة', clinicLocation:'الموقع',
    clinicDoctors:'الأطباء', manageDoctors:'إدارة الأطباء', addDoctor:'إضافة طبيب',
    addNewDoctor:'إضافة طبيب جديد', totalDoctors:'إجمالي الأطباء', availableNowLabel:'متاح حالياً',
    clinicDoctorsTitle:'أطباء العيادة', refresh:'تحديث', backLabel:'رجوع', clinicApptsTitle:'المواعيد',
    clinicTip:'هل تحتاج لمساعدة في تنظيم جداول الأطباء؟ افتح ملف الطبيب لإدارة جدوله ومواعيده ومحادثاته.',
    addDoctorSub:'أنشئ حساب طبيب جديد في النظام', createDoctorBtn:'إنشاء الطبيب',
    clinicDoctorPendingNote:'بعد الإنشاء سيكون حساب الطبيب "قيد المراجعة" حتى توافق عليه الإدارة، تماماً كالتسجيل العادي.',
    doctorAppointments:'مواعيد الطبيب', manageSchedule:'إدارة الجدول', manualBooking:'حجز يدوي', chatLabel:'محادثات', clinicChatTitle:'محادثات الطبيب', scheduleDate:'التاريخ',
    slotDuration:'مدة الموعد (دقيقة)', generateSlots:'توليد المواعيد', viewAppointments:'عرض المواعيد',
    removeFromClinic:'إزالة', noDoctorsYet:'لا يوجد أطباء مرتبطون بعد. اضغط "إضافة طبيب" للبدء.',
    noAppointments:'لا توجد مواعيد', noSearchResults:'لا توجد نتائج', clinicRole:'عيادة',
    confirmRemoveDoctor:'هل تريد إزالة هذا الطبيب من العيادة؟ (لن يُحذف حسابه)',
    doctorAddedToClinic:'تمت إضافة الطبيب', slotsGenerated:'تم توليد المواعيد',
    specialization:'التخصص', city:'المدينة', clinic:'العيادة', workHours:'ساعات العمل',
    description:'الوصف', documents:'الوثائق', uploadDocs:'رفع الوثائق (شهادة، ترخيص...)',
    pending:'قيد الانتظار', confirmed:'مؤكد', cancelled:'ملغي', completed:'مكتمل', rejected:'مرفوض',
    available:'متاح', busy:'مشغول', book:'حجز موعد', location:'الموقع',
    reschedule:'إعادة جدولة', welcome:'مرحباً بك', logout:'تم تسجيل الخروج',
    settings:'الإعدادات', doctors:'الأطباء', appointments:'مواعيدي',
    messages:'الرسائل', notifications:'الإشعارات', noNotifs:'لا توجد إشعارات جديدة',
    comingSoon:'قريباً', noDoctors:'لا يوجد أطباء متاحون', noAppointments:'لا توجد مواعيد',
    searchPlaceholder:'ابحث باسم الطبيب، التخصص، المدينة...',
    contactEmail:'Mydoc-con@gmail.com', langChanged:'تم تغيير اللغة',
    contactTitle:'تواصل معنا', faqTitle:'الأسئلة الشائعة', privacyTitle:'سياسة الخصوصية', termsTitle:'شروط الاستخدام',
    contactEmailLabel:'البريد الإلكتروني', contactPhoneLabel:'الهاتف', contactHoursLabel:'ساعات الدعم',
    faqBookQ:'كيف أحجز موعداً؟', faqBookA:'اختر الطبيب ثم اختر التاريخ والوقت المناسب واضغط "تأكيد الحجز".',
    faqCancelQ:'كيف ألغي موعداً؟', faqCancelA:'من صفحة مواعيدي اضغط على الموعد ثم "إلغاء".',
    faqRescheduleQ:'هل يمكن تغيير الموعد؟', faqRescheduleA:'نعم، حسب توفر المواعيد لدى الطبيب.',
    privacyBody:'يلتزم تطبيق MYDOC بحماية بيانات المستخدمين وعدم مشاركة المعلومات الطبية أو الشخصية مع أي طرف ثالث إلا وفقاً للقانون أو بعد موافقة المستخدم.',
    termsBody:'باستخدام تطبيق MYDOC فإنك توافق على استخدام التطبيق لأغراض حجز المواعيد الطبية فقط، وتتحمل مسؤولية صحة المعلومات التي تقوم بإدخالها.',
    // Status
    statusActive:'نشط', statusDisabled:'معطل', statusApproved:'مفعل', statusRejected:'مرفوض',
    statusPending:'قيد المراجعة', statusOpen:'مفتوحة', statusClosed:'مغلقة',
    // Nav
    navDoctors:'الأطباء', navAppointments:'مواعيدي', navMessages:'الرسائل', navNotifs:'الإشعارات',
    navSettings:'الإعدادات', navLogout:'خروج', navProfile:'الملف الشخصي', navAccount:'الحساب',
    navAppearance:'المظهر', navSupport:'الدعم', navLanguage:'اللغة', navSecurity:'الأمان',
    patientTab:'مريض', doctorTab:'طبيب', adminTab:'إدارة',
    // Doctor nav
    docHome:'الرئيسية', docAppointments:'المواعيد', docBookings:'الحجوزات', docProfile:'الملف الشخصي',
    docMessages:'رسائل المرضى', docAdminMail:'رسائل الإدارة', docStats:'الإحصائيات',
    docNotifs:'الإشعارات', docSettings:'الإعدادات', docLang:'اللغة', docSecurity:'الأمان', docSupport:'الدعم',
    // Admin nav
    adminDashboard:'لوحة التحكم', adminDoctors:'الأطباء', adminPatients:'المرضى',
    adminClinics:'العيادات', totalClinics:'إجمالي العيادات', activeClinics:'مفعلة',
    thClinic:'العيادة', thLocation:'الموقع', thDoctorsCount:'عدد الأطباء', placeholderSearchClinic:'بحث بالاسم، البريد، الموقع...',
    adminAppointments:'الحجوزات', adminNotifications:'الإشعارات', adminMessages:'الرسائل',
    adminComplaints:'الشكاوى', adminContent:'المحتوى', adminActivity:'النشاطات', adminSystem:'النظام',
    adminWelcome:'مرحباً بك في لوحة الإدارة',
    // Common page elements
    totalDoctors:'إجمالي الأطباء', totalPatients:'إجمالي المرضى', totalAppointments:'إجمالي الحجوزات',
    pendingAppointments:'حجوزات معلقة', todayAppointments:'اليوم', thisMonth:'هذا الشهر',
    activeDoctors:'مفعل', activePatients:'نشط', topSpecs:'أكثر التخصصات طلباً',
    recentUsers:'آخر المستخدمين', topDoctors:'الأطباء الأكثر حجزاً', bookings:'حجوزات',
    // Doctor profile
    consultationFee:'سعر الاستشارة', availableSlots:'المواعيد المتاحة', clinicAddress:'عنوان العيادة',
    bio:'نبذة تعريفية', profilePicture:'الصورة الشخصية', uploadPhoto:'رفع صورة',
    changePhoto:'تغيير الصورة', saveProfile:'حفظ الملف الشخصي', profileUpdated:'تم تحديث الملف الشخصي',
    profileEdit:'تعديل الملف الشخصي', profileView:'عرض الملف الشخصي',
    notSpecified:'غير محدد', dr:'د.',
    // Toast messages
    toastRegistered:'تم التسجيل بنجاح', toastLoginErr:'تعذر الاتصال',
    toastBooked:'تم حجز الموعد بنجاح!', toastCancelled:'تم إلغاء الموعد',
    toastRescheduled:'تم إعادة جدولة الموعد', toastUpdated:'تم التحديث',
    toastSaved:'تم حفظ التغييرات', toastPasswordChanged:'تم تغيير كلمة المرور',
    toastNotAvailable:'غير متاح', toastAppointmentUpdated:'تم تحديث الموعد',
    toastStatsFailed:'فشل تحميل الإحصائيات', toastDeleteFailed:'فشل الحذف',
    toastOperationFailed:'فشلت العملية', toastDeleteSuccess:'تم الحذف',
    toastApproved:'تمت الموافقة', toastRejected:'تم الرفض', toastDisabled:'تم التعطيل',
    toastActivated:'تم التفعيل', toastSent:'تم الإرسال', toastNotifSent:'تم إرسال الإشعار',
    toastMsgSent:'تم إرسال الرسالة', toastComplaintClosed:'تم إغلاق الشكوى',
    toastContentSaved:'تم حفظ المحتوى', toastSaveFailed:'فشل الحفظ',
    toastBackupCreated:'تم إنشاء النسخة الاحتياطية', toastBackupFailed:'فشل النسخ الاحتياطي',
    toastExported:'تم التصدير', toastExportFailed:'فشل التصدير',
    toastLoadingFailed:'فشل التحميل',
    // Placeholders
    placeholderSearch:'ابحث باسم الطبيب، التخصص، المدينة...',
    placeholderEmail:'أدخل بريدك الإلكتروني', placeholderPassword:'أدخل كلمة المرور',
    placeholderSpecialization:'قلب، عظام، أطفال...', placeholderCity:'الجزائر، وهران، قسنطينة...',
    placeholderClinic:'عنوان العيادة، مواعيد العمل...', placeholderHours:'السبت - الخميس 9ص - 5م',
    placeholderBio:'خبراتك، مؤهلاتك...', placeholderMsg:'اكتب رسالتك هنا...',
    placeholderSearchDoctor:'بحث بالاسم، التخصص، البريد...',
    placeholderSearchPatient:'بحث بالاسم أو البريد...',
    placeholderNotifTitle:'عنوان الإشعار', placeholderNotifText:'نص الإشعار',
    placeholderUserId:'رقم المستخدم', placeholderMsgText:'نص الرسالة',
    placeholderDisableReason:'سبب التعطيل (اختياري)',
    placeholderNotes:'أي ملاحظات...', placeholderFee:'مثلاً 200 ريال',
    // Confirmations
    confirmCancel:'هل أنت متأكد من إلغاء الموعد؟',
    selectDate:'اختر التاريخ والوقت',
    // Admin sections
    allCases:'جميع الحالات', allComplaints:'جميع الشكاوى', allUsers:'جميع المستخدمين',
    targetAll:'جميع المستخدمين', targetDoctors:'جميع الأطباء', targetPatients:'جميع المرضى',
    toEveryone:'الجميع', toDoctors:'الأطباء', toPatients:'المرضى',
    noData:'لا توجد بيانات', noActivities:'لا توجد نشاطات', noAttempts:'لا توجد محاولات',
    noComplaints:'لا توجد شكاوى', noNotifsHistory:'لا توجد إشعارات سابقة', markAllRead:'تحديد الكل كمقروء',
    noMessagesHistory:'لا توجد رسائل سابقة', noPatients:'لا يوجد مرضى',
    noAppointmentsAdmin:'لا توجد حجوزات',
    confirmAction:'تأكيد العملية؟',
    confirmDisable:'سيتم تعطيل حساب الطبيب ولن يتمكن من تسجيل الدخول.',
    confirmDelete:'سيتم حذف الحساب وجميع بياناته بشكل نهائي.',
    confirmDeletePatient:'سيتم حذف الحساب وجميع البيانات المرتبطة به.',
    confirmDisablePatient:'سيتم تعطيل حساب المريض.',
    confirmActivatePatient:'تأكيد تفعيل الحساب؟',
    actionApprove:'موافقة على الطبيب', actionReject:'رفض الطبيب', actionDisable:'تعطيل الطبيب',
    actionDelete:'حذف الطبيب', actionDeletePatient:'حذف المريض',
    actionDisablePatient:'تعطيل المريض', actionActivatePatient:'تفعيل المريض',
    reply:'الرد:', closeComplaint:'إغلاق الشكوى',
    // Buttons and actions
    btnApprove:'موافقة', btnReject:'رفض', btnDisable:'تعطيل', btnEnable:'إعادة تفعيل',
    btnDelete:'حذف', btnEdit:'تعديل', btnSend:'إرسال', btnSave:'حفظ',
    btnBackup:'إنشاء نسخة احتياطية', btnExport:'تصدير',
    // Additional
    sendNotification:'إرسال إشعار', previousNotifs:'الإشعارات السابقة',
    sendMessage:'إرسال رسالة', messageLog:'سجل المراسلات',
    contentManagement:'إدارة المحتوى', privacyPolicy:'سياسة الخصوصية',
    termsOfUse:'شروط الاستخدام', activityLog:'سجل النشاطات',
    backup:'النسخ الاحتياطي', backupDesc:'إنشاء نسخة احتياطية كاملة من قاعدة البيانات.',
    exportData:'تصدير البيانات', exportDesc:'تصدير بيانات الأطباء أو المرضى أو الحجوزات.',
    loginAttempts:'محاولات تسجيل الدخول', successful:'ناجح', failed:'فاشل',
    from:'من', to:'إلى', you:'أنت', now:'الآن',
    // Doctor profile edit labels
    editProfile:'تعديل الملف الشخصي', fullName:'الاسم الكامل',
    changeEmail:'تغيير البريد الإلكتروني', saveChanges:'حفظ التغييرات',
    profileInfo:'معلومات الملف الشخصي',
    // Patient settings
    accountInfo:'معلومات الحساب', currentPassword:'كلمة المرور الحالية',
    newPassword:'كلمة المرور الجديدة', changePassword:'تغيير كلمة المرور',
    darkMode:'الوضع الليلي', lightMode:'الوضع النهاري',
    // NEW: Email verification & validation
    invalidEmail:'يرجى إدخال بريد إلكتروني صحيح',
    checkEmail:'تحقق من بريدك الإلكتروني',
    verificationSent:'تم إرسال رابط التحقق إلى بريدك الإلكتروني. يرجى النقر على الرابط لتفعيل حسابك.',
    resendLink:'إعادة إرسال رابط التحقق',
    backToLogin:'العودة لتسجيل الدخول',
    didntReceiveLink:'لم يصلك الرابط؟',
    resendSuccess:'تم إرسال رابط التحقق إلى بريدك الإلكتروني',
    emailConfirmed:'تم تأكيد البريد الإلكتروني بنجاح',
    registerCheckEmail:'تم التسجيل. يرجى التحقق من بريدك الإلكتروني',
    // NEW: Doctor appointments
    today:'اليوم',
    manual:'يدوي',
    late:'متأخر',
    reject:'رفض',
    attended:'حضور',
    absent:'غياب',
    // NEW: Time labels
    agoLabel:'مضى',
    inMinutes:'بعد {0} د',
    inHoursMinutes:'بعد {0} س {1} د',
    // NEW: States
    online:'متصل',
    offline:'غير متصل',
    availableNow:'متاح الآن',
    notAvailable:'غير متاح',
    doctor:'طبيب',
    confirmAttend:'هل تأكيد حضور المريض؟',
    confirmAbsent:'هل تأكيد غياب المريض؟ (سيخصم نقطة من رصيد الالتزام)',
    attendanceConfirmed:'تم تأكيد حضور المريض',
    absenceRecorded:'تم تسجيل غياب المريض',
    statMonth:'مواعيد هذا الشهر',
    statCompleted:'المواعيد المكتملة',
    statCancelled:'المواعيد الملغية',
    statRating:'تقييم الطبيب',
    // NEW: Schedule/availability
    enterWorkHours:'يرجى إدخال وقت بداية ونهاية العمل',
    endTimeAfterStart:'وقت النهاية يجب أن يكون بعد وقت البداية',
    selectWorkDays:'اختر يوم عمل واحد على الأقل',
    workDate:'تاريخ العمل',
    selectWorkDate:'يرجى اختيار تاريخ العمل',
    breakEndAfterStart:'وقت نهاية الاستراحة يجب أن يكون بعد البداية',
    saveError:'حدث خطأ في الحفظ',
    appointmentUnit:'موعد',
    minuteUnit:'دقيقة',
    daysUnit:'أيام',
    confirmDeleteSlot:'حذف الموعد {0} من {1}؟',
    totalAppointmentsCount:'إجمالي {0} موعد',
    setScheduleHint:'اضبط جدول العمل أعلاه ثم احفظ لتوليد المواعيد تلقائياً',
    moreAppointments:'و {0} موعد إضافي...',
    // NEW: Doctor chat
    noChatPatients:'لا يوجد مرضى للمراسلة',
    canReply:'🟢 رد',
    noPreviousMessages:'لا توجد رسائل سابقة',
    disableReply:'🔇 إيقاف الرد',
    replyEnabled:'✅ الرد مفعل',
    enableReply:'💬 السماح بالرد',
    replyDisabled:'🔇 الرد متوقف',
    replyAllowed:'تم السماح للمريض بالرد',
    replyStopped:'تم إيقاف الرد',
    startConversation:'ابدأ المحادثة مع المريض',
    // NEW: Misc
    accountRejected:'تم رفض حسابك',
    accountRejectedMsg:'عذراً، لم تتم الموافقة على طلب انضمامك. يمكنك التواصل مع الإدارة لمزيد من المعلومات.',
    accountUnderReview:'حسابك قيد المراجعة من قبل الإدارة',
    accountUnderReviewMsg:'لم يتم الموافقة على حسابك بعد. يرجى الانتظار حتى تقوم الإدارة بمراجعة طلبك. ستتلقى إشعاراً فور الموافقة على حسابك.',
    accountStatus:'حالة الحساب:',
    // NEW: otp/verify
    otpSendFailed:'فشل إرسال رابط التحقق',
    otpEnterCode:'يرجى إدخال رمز التحقق المكون من 6 أرقام',
    otpVerifying:'جاري التحقق...',
    otpResent:'تم إرسال رابط جديد',
    // NEW: Rating
    selectStars:'اختر عدد النجوم',
    ratingOutOf5:'تقييم: {0} من 5',
    ratingSubmitted:'تم تقييم الطبيب بنجاح',
    serialNumber:'رقم التسجيل:',
    rate:'تقييم',
    noLocation:'لم يحدد الطبيب موقعه بعد',
    noChatDoctors:'لا يوجد أطباء للمراسلة - احجز موعداً أولاً',
    readOnly:'قراءة فقط',
    noChatMessages:'لا توجد رسائل بعد - التواصل يبدأ من الطبيب',
    noMessages:'لا توجد رسائل',
    enterClinicAddress:'يرجى إدخال عنوان العيادة أو المدينة أولاً',
    locationNotFound:'لم يتم العثور على الموقع',
    locationSearchFailed:'فشل البحث عن الموقع',
    bookingBlocked:'تم حظر الحجز لمدة 7 أيام بسبب عدم الالتزام. تبقى {0} يوم',
    doctorSpecializedIn:'طبيب مختص في:',
    upcoming:'القادمة',
    // New keys for full i18n coverage
    pageTitle:'MYDOC - منصة حجز المواعيد الطبية', subtitle:'منصة حجز مواعيد الأطباء',
    patientRegister:'تسجيل مريض جديد', createPatientAccount:'إنشاء حساب جديد كمريض',
    phoneOptional:'رقم الهاتف (اختياري)', haveAccountLogin:'لديك حساب؟ تسجيل الدخول',
    doctorRegister:'تسجيل كطبيب', joinMYDOC:'انضم إلى منصة MYDOC',
    certificateProof:'شهادة إثبات (صورة الهوية أو الرخصة)', certHint:'PDF, JPG, PNG - ملف واحد فقط (إجباري)',
    importantNote:'ملاحظة هامة:', pendingNote:'بعد التسجيل، سيكون حسابك بحالة "قيد المراجعة" ولا يمكنك تسجيل الدخول حتى تقوم الإدارة بالموافقة على طلبك. سيتم إشعارك عبر البريد الإلكتروني عند الموافقة.',
    accountCreated:'تم إنشاء حسابك بنجاح', createAccount:'إنشاء الحساب', underReview:'قيد المراجعة',
    notifyOnApproval:'سيتم إشعارك فور الموافقة على الحساب', reviewDuration:'مدة المراجعة عادة لا تستغرق وقتاً طويلاً',
    contactAdmin:'تواصل مع الإدارة للمزيد من المعلومات', thanksForPatience:'شكراً لصبرك وتفهمك', commitmentBalance:'رصيد الالتزام', blocked:'محظور',
    blockedMessage:'تم حظر الحجز بسبب عدم الالتزام حتى', searchDoctors:'البحث عن أطباء',
    loadingDoctors:'جاري تحميل الأطباء...', patientChatNote:'التواصل يبدأ من الطبيب فقط. يمكنك قراءة الرسائل حتى يسمح لك الطبيب بالرد.', patientChatNoteTitle:'الرد غير مُتاح حالياً',
    selectDoctorChat:'اختر طبيباً لبدء المحادثة', docAvailability:'الأوقات المتاحة',
    activeAccount:'حساب نشط', remainingToday:'متبقي اليوم', completedToday:'مكتمل اليوم',
    pendingConfirm:'بانتظار التأكيد', totalToday:'إجمالي اليوم', quickActions:'إجراءات سريعة',
    addManualAppt:'إضافة موعد يدوي', addOnlineSlots:'إضافة موعد إلكتروني',
    addOnlineSlotsSub:'جدولة استشارة جديدة عبر التطبيق', addManualApptSub:'تسجيل موعد لزيارة مباشرة للعيادة',
    doctorDashboardTitle:'لوحة الطبيب', currentStatus:'الحالة الحالية', currentStatusDesc:'حدد ما إذا كنت متاحاً لاستقبال المرضى الآن',
    todayAppointmentsTitle:'مواعيد اليوم', upcomingAppointments:'الحجوزات القادمة', all:'الكل', pastAppointments:'المواعيد السابقة',
    pastDays:'الأيام السابقة', manageAvailability:'إدارة المواعيد المتاحة',
    workStartTime:'وقت بداية العمل', workEndTime:'وقت نهاية العمل',     apptDuration:'مدة الموعد (بالدقائق)', apptGap:'فاصل بين المواعيد (بالدقائق)', placeholderGap:'مثال: 10',
    placeholderDuration:'مثال: 30', workDays:'أيام العمل', sunday:'الأحد', monday:'الإثنين',
    tuesday:'الثلاثاء', wednesday:'الأربعاء', thursday:'الخميس', friday:'الجمعة', saturday:'السبت',
    breakTime:'فترة استراحة (اختياري)', breakStart:'بداية', breakEnd:'نهاية',
    saveSchedule:'حفظ جدول العمل وتوليد المواعيد', mapLocation:'الموقع على الخريطة (انقر على الخريطة أو اسحب العلامة)',
    latitude:'خط العرض', longitude:'خط الطول', patients:'المرضى', selectPatientChat:'اختر مريضاً لبدء المحادثة',
    doctorChatInfo:'التواصل يبدأ منك. المريض يقرأ فقط حتى تسمح له بالرد.', doctorChatInfoTitle:'التحكم بردود المريض', clearAll:'مسح الكل',
    rating:'التقييم', enableDarkMode:'تفعيل الوضع المظلم', arabic:'العربية',
    supportHelp:'الدعم والمساعدة', adminPanel:'لوحة الإدارة', systemAdmin:'مدير النظام',
    adminContentEmail:'تواصل معنا - البريد الإلكتروني', adminContentPhone:'تواصل معنا - الهاتف',
    adminContentHours:'تواصل معنا - ساعات الدعم', adminContentFaq:'الأسئلة الشائعة (سطر واحد لكل سؤال وإجابة، مفصولة بـ |)',
    faqFormat:'سؤال|جواب', editData:'تعديل البيانات', confirmLogout:'هل أنت متأكد من تسجيل الخروج؟',
    bookAppointmentTitle:'حجز موعد', notesOptional:'ملاحظات (اختياري)', bookingConfirmed:'تم تأكيد حجز الموعد بنجاح',
    done:'تم', rescheduleAppointment:'إعادة جدولة الموعد', newDate:'التاريخ الجديد', newTime:'الوقت الجديد',
    patientName:'اسم المريض', enterPatientName:'أدخل اسم المريض', phoneExample:'05xxxxxxxx',
    date:'التاريخ', time:'الوقت', confirmAdd:'تأكيد الإضافة', rateDoctor:'تقييم الطبيب',
    confirmRating:'تأكيد التقييم', adminMailApproved:'تم الموافقة على حسابك',
    adminMailApprovedBody:'مرحباً دكتور، تم الموافقة على طلب انضمامك إلى منصة MYDOC. يمكنك الآن تسجيل الدخول.',
    twoDaysAgo:'منذ يومين', platformUpdates:'تحديثات المنصة',
    platformUpdatesBody:'تم إضافة ميزة جديدة لإدارة المواعيد المتاحة. يمكنك الآن تحديد جدول عملك اليومي.',
    weekAgo:'منذ أسبوع', activeApproved:'نشط ومعتمد', secure:'آمن',
    lastPasswordChange:'آخر تغيير لكلمة المرور', passwordManagementNote:'لإدارة كلمة المرور، يرجى استخدام لوحة الإدارة',
    thName:'الاسم', thSerial:'الرقم التسلسلي', thSpecialization:'التخصص', thCity:'المدينة',
    thPhone:'الهاتف', thDocument:'الوثيقة', thStatus:'الحالة', thDate:'التاريخ', thActions:'إجراءات',
    thEmail:'البريد', thBookings:'الحجوزات', thRegistration:'التسجيل',
    allAppointments:'جميع الحجوزات', all:'الكل',
  },
  en: {
    appName:'MYDOC', loading:'Loading...', error:'Error', success:'Success', info:'Info',
    yes:'Yes', no:'No', save:'Save', cancel:'Cancel', delete:'Delete', edit:'Edit', close:'Close',
    search:'Search', confirm:'Confirm', send:'Send', create:'Create', update:'Update', back:'Back',
    login:'Login', register:'Register', email:'Email', password:'Password',
    loginAsPatient:'Register as Patient', loginAsDoctor:'Register as Doctor',
    name:'Name', phone:'Phone', specialization:'Specialization', city:'City',
    clinic:'Clinic', workHours:'Working Hours', description:'Description',
    documents:'Documents', uploadDocs:'Upload Documents (Certificate, License...)',
    pending:'Pending', confirmed:'Confirmed', cancelled:'Cancelled', completed:'Completed', rejected:'Rejected',
    available:'Available', busy:'Busy', book:'Book Appointment', location:'Location',
    reschedule:'Reschedule', welcome:'Welcome', logout:'Logged out',
    settings:'Settings', doctors:'Doctors', appointments:'My Appointments',
    messages:'Messages', notifications:'Notifications', noNotifs:'No new notifications',
    comingSoon:'Coming soon', noDoctors:'No doctors available', noAppointments:'No appointments',
    searchPlaceholder:'Search by doctor, specialization, city...',
    contactEmail:'Mydoc-con@gmail.com', langChanged:'Language changed',
    contactTitle:'Contact Us', faqTitle:'FAQ', privacyTitle:'Privacy Policy', termsTitle:'Terms of Use',
    contactEmailLabel:'Email', contactPhoneLabel:'Phone', contactHoursLabel:'Support Hours',
    faqBookQ:'How to book an appointment?', faqBookA:'Choose a doctor, then select the date and time and click "Confirm Booking".',
    faqCancelQ:'How to cancel an appointment?', faqCancelA:'From My Appointments page, click the appointment then "Cancel".',
    faqRescheduleQ:'Can I change the appointment?', faqRescheduleA:'Yes, depending on the doctor\'s availability.',
    privacyBody:'MYDOC is committed to protecting user data and will not share medical or personal information with any third party except as required by law or with user consent.',
    termsBody:'By using MYDOC, you agree to use the application solely for booking medical appointments and you are responsible for the accuracy of the information you provide.',
    statusActive:'Active', statusDisabled:'Disabled', statusApproved:'Approved',
    statusRejected:'Rejected', statusPending:'Pending Review', statusOpen:'Open', statusClosed:'Closed',
    navDoctors:'Doctors', navAppointments:'Appointments', navMessages:'Messages',
    navNotifs:'Notifications', navSettings:'Settings', navLogout:'Logout',
    navProfile:'Profile', navAccount:'Account', navAppearance:'Appearance',
    navSupport:'Support', navLanguage:'Language', navSecurity:'Security',
    patientTab:'Patient', doctorTab:'Doctor', adminTab:'Admin',
    docHome:'Home', docAppointments:'Appointments', docBookings:'Bookings',
    docProfile:'Profile', docMessages:'Patient Messages', docAdminMail:'Admin Mail',
    docStats:'Statistics', docNotifs:'Notifications', docSettings:'Settings',
    docLang:'Language', docSecurity:'Security', docSupport:'Support',
    adminDashboard:'Dashboard', adminDoctors:'Doctors', adminPatients:'Patients',
    adminClinics:'Clinics', totalClinics:'Total Clinics', activeClinics:'active',
    thClinic:'Clinic', thLocation:'Location', thDoctorsCount:'Doctors', placeholderSearchClinic:'Search by name, email, location...',
    adminAppointments:'Appointments', adminNotifications:'Notifications',
    adminMessages:'Messages', adminComplaints:'Complaints', adminContent:'Content',
    adminActivity:'Activity', adminSystem:'System',
    adminWelcome:'Welcome to Admin Dashboard',
    totalDoctors:'Total Doctors', totalPatients:'Total Patients',
    totalAppointments:'Total Appointments', pendingAppointments:'Pending Appointments',
    todayAppointments:'Today', thisMonth:'This Month', activeDoctors:'Active',
    activePatients:'Active', topSpecs:'Top Specializations',
    recentUsers:'Recent Users', topDoctors:'Top Doctors', bookings:'Bookings',
    consultationFee:'Consultation Fee', availableSlots:'Available Slots',
    clinicAddress:'Clinic Address', bio:'About', profilePicture:'Profile Picture',
    uploadPhoto:'Upload Photo', changePhoto:'Change Photo',
    saveProfile:'Save Profile', profileUpdated:'Profile updated successfully',
    profileEdit:'Edit Profile', profileView:'View Profile',
    notSpecified:'Not specified', dr:'Dr.',
    toastRegistered:'Registered successfully', toastLoginErr:'Connection error',
    toastBooked:'Appointment booked successfully!', toastCancelled:'Appointment cancelled',
    toastRescheduled:'Appointment rescheduled', toastUpdated:'Updated successfully',
    toastSaved:'Changes saved', toastPasswordChanged:'Password changed',
    toastNotAvailable:'Not available', toastAppointmentUpdated:'Appointment updated',
    toastStatsFailed:'Failed to load statistics', toastDeleteFailed:'Delete failed',
    toastOperationFailed:'Operation failed', toastDeleteSuccess:'Deleted successfully',
    toastApproved:'Approved', toastRejected:'Rejected', toastDisabled:'Disabled',
    toastActivated:'Activated', toastSent:'Sent successfully',
    toastNotifSent:'Notification sent', toastMsgSent:'Message sent',
    toastComplaintClosed:'Complaint closed', toastContentSaved:'Content saved',
    toastSaveFailed:'Failed to save', toastBackupCreated:'Backup created',
    toastBackupFailed:'Backup failed', toastExported:'Exported',
    toastExportFailed:'Export failed', toastLoadingFailed:'Failed to load',
    placeholderSearch:'Search by doctor, specialization, city...',
    placeholderEmail:'Enter your email', placeholderPassword:'Enter your password',
    placeholderSpecialization:'e.g. Cardiology, Orthopedics...',
    placeholderCity:'e.g. Riyadh, Jeddah...',
    placeholderClinic:'Clinic address, working hours...',
    placeholderHours:'Sat - Thu 9AM - 5PM', placeholderBio:'Your experience, qualifications...',
    placeholderMsg:'Type your message...',
    placeholderSearchDoctor:'Search by name, specialization, email...',
    placeholderSearchPatient:'Search by name or email...',
    placeholderNotifTitle:'Notification title', placeholderNotifText:'Notification text',
    placeholderUserId:'User ID', placeholderMsgText:'Message text',
    placeholderDisableReason:'Reason for disabling (optional)',
    placeholderNotes:'Any notes...', placeholderFee:'e.g. 200 SAR',
    confirmCancel:'Are you sure you want to cancel this appointment?',
    selectDate:'Please select date and time',
    allCases:'All statuses', allComplaints:'All complaints', allUsers:'All users',
    targetAll:'All users', targetDoctors:'All doctors', targetPatients:'All patients',
    toEveryone:'Everyone', toDoctors:'Doctors', toPatients:'Patients',
    noData:'No data', noActivities:'No activities', noAttempts:'No attempts',
    noComplaints:'No complaints', noNotifsHistory:'No previous notifications', markAllRead:'Mark all as read',
    noMessagesHistory:'No previous messages', noPatients:'No patients',
    noAppointmentsAdmin:'No appointments',
    confirmAction:'Confirm action?',
    confirmDisable:'The doctor account will be disabled and unable to log in.',
    confirmDelete:'The account and all its data will be permanently deleted.',
    confirmDeletePatient:'The account and all related data will be deleted.',
    confirmDisablePatient:'The patient account will be disabled.',
    confirmActivatePatient:'Confirm account activation?',
    actionApprove:'Approve Doctor', actionReject:'Reject Doctor', actionDisable:'Disable Doctor',
    actionDelete:'Delete Doctor', actionDeletePatient:'Delete Patient',
    actionDisablePatient:'Disable Patient', actionActivatePatient:'Activate Patient',
    reply:'Reply:', closeComplaint:'Close Complaint',
    btnApprove:'Approve', btnReject:'Reject', btnDisable:'Disable', btnEnable:'Enable',
    btnDelete:'Delete', btnEdit:'Edit', btnSend:'Send', btnSave:'Save',
    btnBackup:'Create Backup', btnExport:'Export',
    sendNotification:'Send Notification', previousNotifs:'Previous Notifications',
    sendMessage:'Send Message', messageLog:'Message Log',
    contentManagement:'Content Management', privacyPolicy:'Privacy Policy',
    termsOfUse:'Terms of Use', activityLog:'Activity Log',
    backup:'Backup', backupDesc:'Create a full database backup.',
    exportData:'Export Data', exportDesc:'Export doctors, patients, or appointments data.',
    loginAttempts:'Login Attempts', successful:'Successful', failed:'Failed',
    from:'From', to:'To', you:'You', now:'Now',
    editProfile:'Edit Profile', fullName:'Full Name',
    changeEmail:'Change Email', saveChanges:'Save Changes',
    profileInfo:'Profile Information',
    accountInfo:'Account Information', currentPassword:'Current Password',
    newPassword:'New Password', changePassword:'Change Password',
    darkMode:'Dark Mode', lightMode:'Light Mode',
    invalidEmail:'Please enter a valid email address',
    checkEmail:'Check your email',
    verificationSent:'A verification link has been sent to your email. Please click the link to activate your account.',
    resendLink:'Resend verification link',
    backToLogin:'Back to login',
    didntReceiveLink:'Didn\'t receive the link?',
    resendSuccess:'Verification link sent to your email',
    emailConfirmed:'Email confirmed successfully',
    registerCheckEmail:'Registration successful. Please check your email.',
    today:'Today',
    manual:'Manual',
    late:'Late',
    reject:'Reject',
    attended:'Attended',
    absent:'Absent',
    agoLabel:'Ago',
    inMinutes:'in {0} min',
    inHoursMinutes:'in {0}h {1}m',
    online:'Online',
    offline:'Offline',
    availableNow:'Available now',
    notAvailable:'Not available',
    doctor:'Doctor',
    confirmAttend:'Confirm patient attendance?',
    confirmAbsent:'Confirm patient absence? (will deduct 1 attendance point)',
    attendanceConfirmed:'Patient attendance confirmed',
    absenceRecorded:'Patient absence recorded',
    statMonth:'This month\'s appointments',
    statCompleted:'Completed appointments',
    statCancelled:'Cancelled appointments',
    statRating:'Doctor rating',
    enterWorkHours:'Please enter work start and end time',
    endTimeAfterStart:'End time must be after start time',
    selectWorkDays:'Select at least one work day',
    workDate:'Work Date',
    selectWorkDate:'Please select a work date',
    breakEndAfterStart:'Break end time must be after start',
    saveError:'An error occurred while saving',
    appointmentUnit:'appointment',
    minuteUnit:'min',
    daysUnit:'days',
    confirmDeleteSlot:'Delete slot {0} from {1}?',
    totalAppointmentsCount:'Total {0} appointments',
    setScheduleHint:'Set your schedule above and save to auto-generate slots',
    moreAppointments:'and {0} more appointments...',
    noChatPatients:'No patients to message',
    canReply:'🟢 Can reply',
    noPreviousMessages:'No previous messages',
    disableReply:'🔇 Disable reply',
    replyEnabled:'✅ Reply enabled',
    enableReply:'💬 Enable reply',
    replyDisabled:'🔇 Reply disabled',
    replyAllowed:'Patient can now reply',
    replyStopped:'Reply stopped',
    startConversation:'Start conversation with patient',
    accountRejected:'Your account has been rejected',
    accountRejectedMsg:'Sorry, your application was not approved. Please contact administration for more information.',
    accountUnderReview:'Your account is under review',
    accountUnderReviewMsg:'Your account has not been approved yet. Please wait for the administration to review your application.',
    accountStatus:'Account status:',
    otpSendFailed:'Failed to send verification link',
    otpEnterCode:'Please enter the 6-digit verification code',
    otpVerifying:'Verifying...',
    otpResent:'New link sent',
    selectStars:'Select star rating',
    ratingOutOf5:'Rating: {0}/5',
    ratingSubmitted:'Doctor rated successfully',
    serialNumber:'Serial Number:',
    rate:'Rate',
    noLocation:'Doctor has not set their location yet',
    noChatDoctors:'No doctors to message - book an appointment first',
    readOnly:'Read only',
    noChatMessages:'No messages yet - communication starts from the doctor',
    noMessages:'No messages',
    enterClinicAddress:'Please enter clinic address or city first',
    locationNotFound:'Location not found',
    locationSearchFailed:'Location search failed',
    bookingBlocked:'Booking is blocked for 7 days due to non-compliance. {0} days remaining.',
    doctorSpecializedIn:'Specialized in:',
    upcoming:'Upcoming',
    pageTitle:'MYDOC - Medical Appointment Platform', subtitle:'Medical Appointment Booking Platform',
    patientRegister:'New Patient Registration', createPatientAccount:'Create a new patient account',
    phoneOptional:'Phone (optional)', haveAccountLogin:'Have an account? Login',
    doctorRegister:'Register as Doctor', joinMYDOC:'Join MYDOC Platform',
    certificateProof:'Certificate (ID or License)', certHint:'PDF, JPG, PNG - Single file (Required)',
    importantNote:'Important Note:', pendingNote:'After registration, your account will be "Pending Review" and you cannot login until the admin approves your request. You will be notified by email upon approval.',
    accountCreated:'Account created successfully', createAccount:'Create Account', underReview:'Under Review',
    notifyOnApproval:'You will be notified once your account is approved', reviewDuration:'Review usually does not take long',
    contactAdmin:'Contact the administration for more information', thanksForPatience:'Thank you for your patience', commitmentBalance:'Commitment Balance', blocked:'Blocked',
    blockedMessage:'Booking blocked due to non-compliance until', searchDoctors:'Search Doctors',
    loadingDoctors:'Loading doctors...', patientChatNote:'Communication starts from the doctor only. You can read messages until the doctor allows you to reply.', patientChatNoteTitle:'Replies not available yet',
    selectDoctorChat:'Select a doctor to start chatting', docAvailability:'Available Times',
    activeAccount:'Active Account', remainingToday:'Remaining Today', completedToday:'Completed Today',
    pendingConfirm:'Pending Confirmation', totalToday:'Total Today', quickActions:'Quick Actions',
    addManualAppt:'Add Manual Appointment', addOnlineSlots:'Add Online Appointment',
    addOnlineSlotsSub:'Schedule a new in-app consultation', addManualApptSub:'Register a direct clinic visit',
    doctorDashboardTitle:'Doctor Dashboard', currentStatus:'Current Status', currentStatusDesc:'Set whether you are available to receive patients now',
    todayAppointmentsTitle:"Today's Appointments", upcomingAppointments:'Upcoming Bookings', all:'All', pastAppointments:'Past Appointments',
    pastDays:'Past Days', manageAvailability:'Manage Available Slots',
    workStartTime:'Work Start Time', workEndTime:'Work End Time', apptDuration:'Appointment Duration (min)',
    apptGap:'Gap Between Appointments (min)', placeholderGap:'e.g. 10',
    placeholderDuration:'e.g. 30', workDays:'Work Days', sunday:'Sunday', monday:'Monday',
    tuesday:'Tuesday', wednesday:'Wednesday', thursday:'Thursday', friday:'Friday', saturday:'Saturday',
    breakTime:'Break Time (optional)', breakStart:'Start', breakEnd:'End',
    saveSchedule:'Save Schedule & Generate Slots', mapLocation:'Click on the map or drag the marker',
    latitude:'Latitude', longitude:'Longitude', patients:'Patients', selectPatientChat:'Select a patient to start chatting',
    doctorChatInfo:'Communication starts from you. The patient reads only until you allow replies.', doctorChatInfoTitle:'Patient reply control', clearAll:'Clear All',
    rating:'Rating', enableDarkMode:'Enable dark mode', arabic:'Arabic',
    supportHelp:'Support & Help', adminPanel:'Admin Panel', systemAdmin:'System Admin',
    adminContentEmail:'Contact Us - Email', adminContentPhone:'Contact Us - Phone',
    adminContentHours:'Contact Us - Support Hours', adminContentFaq:'FAQ (one Q&A per line, separated by |)',
    faqFormat:'Question|Answer', editData:'Edit Data', confirmLogout:'Are you sure you want to logout?',
    bookAppointmentTitle:'Book Appointment', notesOptional:'Notes (optional)', bookingConfirmed:'Appointment booked successfully!',
    done:'Done', rescheduleAppointment:'Reschedule Appointment', newDate:'New Date', newTime:'New Time',
    patientName:'Patient Name', enterPatientName:'Enter patient name', phoneExample:'05xxxxxxxx',
    date:'Date', time:'Time', confirmAdd:'Confirm Add', rateDoctor:'Rate Doctor',
    confirmRating:'Confirm Rating', adminMailApproved:'Account approved',
    adminMailApprovedBody:'Hello Doctor, your request to join MYDOC has been approved. You can now login.',
    twoDaysAgo:'2 days ago', platformUpdates:'Platform Updates',
    platformUpdatesBody:'New feature added for managing available times. You can now set your daily work schedule.',
    weekAgo:'A week ago', activeApproved:'Active & Approved', secure:'Secure',
    lastPasswordChange:'Last password change', passwordManagementNote:'For password management, please use the admin panel.',
    thName:'Name', thSerial:'Serial Number', thSpecialization:'Specialization', thCity:'City',
    thPhone:'Phone', thDocument:'Document', thStatus:'Status', thDate:'Date', thActions:'Actions',
    thEmail:'Email', thBookings:'Bookings', thRegistration:'Registration Date',
    allAppointments:'All Appointments',
  },
  fr: {
    appName:'MYDOC', loading:'Chargement...', error:'Erreur', success:'Succès', info:'Info',
    yes:'Oui', no:'Non', save:'Sauvegarder', cancel:'Annuler', delete:'Supprimer',
    edit:'Modifier', close:'Fermer', search:'Rechercher', confirm:'Confirmer',
    send:'Envoyer', create:'Créer', update:'Mettre à jour', back:'Retour',
    login:'Connexion', register:'S\'inscrire', email:'E-mail', password:'Mot de passe',
    loginAsPatient:'S\'inscrire comme Patient', loginAsDoctor:'S\'inscrire comme Médecin',
    name:'Nom', phone:'Téléphone', specialization:'Spécialité', city:'Ville',
    clinic:'Clinique', workHours:'Horaires', description:'Description',
    documents:'Documents', uploadDocs:'Télécharger documents (Certificat, Licence...)',
    pending:'En attente', confirmed:'Confirmé', cancelled:'Annulé', completed:'Terminé', rejected:'Rejeté',
    available:'Disponible', busy:'Occupé', book:'Prendre RDV', location:'Emplacement',
    reschedule:'Reprogrammer', welcome:'Bienvenue', logout:'Déconnexion',
    settings:'Paramètres', doctors:'Médecins', appointments:'Mes RDV',
    messages:'Messages', notifications:'Notifications', noNotifs:'Aucune notification',
    comingSoon:'Prochainement', noDoctors:'Aucun médecin disponible',
    noAppointments:'Aucun rendez-vous',
    searchPlaceholder:'Rechercher par médecin, spécialité, ville...',
    contactEmail:'Mydoc-con@gmail.com', langChanged:'Langue changée',
    contactTitle:'Contactez-nous', faqTitle:'FAQ', privacyTitle:'Politique de confidentialité', termsTitle:'Conditions d\'utilisation',
    contactEmailLabel:'E-mail', contactPhoneLabel:'Téléphone', contactHoursLabel:'Heures de support',
    faqBookQ:'Comment réserver un rendez-vous ?', faqBookA:'Choisissez un médecin, sélectionnez la date et l\'heure, puis cliquez sur "Confirmer la réservation".',
    faqCancelQ:'Comment annuler un rendez-vous ?', faqCancelA:'Depuis la page Mes rendez-vous, cliquez sur le rendez-vous puis "Annuler".',
    faqRescheduleQ:'Puis-je changer le rendez-vous ?', faqRescheduleA:'Oui, selon la disponibilité du médecin.',
    privacyBody:'MYDOC s\'engage à protéger les données des utilisateurs et ne partage aucune information médicale ou personnelle avec un tiers, sauf conformément à la loi ou avec le consentement de l\'utilisateur.',
    termsBody:'En utilisant MYDOC, vous acceptez d\'utiliser l\'application uniquement pour la réservation de rendez-vous médicaux et vous êtes responsable de l\'exactitude des informations que vous fournissez.',
    statusActive:'Actif', statusDisabled:'Désactivé', statusApproved:'Approuvé',
    statusRejected:'Rejeté', statusPending:'En révision', statusOpen:'Ouvert', statusClosed:'Fermé',
    navDoctors:'Médecins', navAppointments:'Mes RDV', navMessages:'Messages',
    navNotifs:'Notifications', navSettings:'Paramètres', navLogout:'Déconnexion',
    navProfile:'Profil', navAccount:'Compte', navAppearance:'Apparence',
    navSupport:'Support', navLanguage:'Langue', navSecurity:'Sécurité',
    patientTab:'Patient', doctorTab:'Médecin', adminTab:'Admin',
    docHome:'Accueil', docAppointments:'Rendez-vous', docBookings:'Réservations',
    docProfile:'Profil', docMessages:'Messages Patients', docAdminMail:'Messages Admin',
    docStats:'Statistiques', docNotifs:'Notifications', docSettings:'Paramètres',
    docLang:'Langue', docSecurity:'Sécurité', docSupport:'Support',
    adminDashboard:'Tableau de bord', adminDoctors:'Médecins', adminPatients:'Patients',
    adminClinics:'Cliniques', totalClinics:'Total Cliniques', activeClinics:'actives',
    thClinic:'Clinique', thLocation:'Emplacement', thDoctorsCount:'Médecins', placeholderSearchClinic:'Rechercher par nom, email, emplacement...',
    adminAppointments:'Rendez-vous', adminNotifications:'Notifications',
    adminMessages:'Messages', adminComplaints:'Réclamations', adminContent:'Contenu',
    adminActivity:'Activité', adminSystem:'Système',
    adminWelcome:'Bienvenue au tableau de bord',
    totalDoctors:'Total Médecins', totalPatients:'Total Patients',
    totalAppointments:'Total Rendez-vous', pendingAppointments:'RDV en attente',
    todayAppointments:"Aujourd'hui", thisMonth:'Ce mois', activeDoctors:'Actifs',
    activePatients:'Actifs', topSpecs:'Spécialités populaires',
    recentUsers:'Utilisateurs récents', topDoctors:'Médecins populaires', bookings:'Réservations',
    consultationFee:'Frais de consultation', availableSlots:'Créneaux disponibles',
    clinicAddress:'Adresse de la clinique', bio:'À propos',
    profilePicture:'Photo de profil', uploadPhoto:'Télécharger photo',
    changePhoto:'Changer photo', saveProfile:'Sauvegarder le profil',
    profileUpdated:'Profil mis à jour avec succès',
    profileEdit:'Modifier le profil', profileView:'Voir le profil',
    notSpecified:'Non spécifié', dr:'Dr.',
    toastRegistered:'Inscription réussie', toastLoginErr:'Erreur de connexion',
    toastBooked:'RDV réservé avec succès !', toastCancelled:'RDV annulé',
    toastRescheduled:'RDV reprogrammé', toastUpdated:'Mis à jour avec succès',
    toastSaved:'Modifications enregistrées', toastPasswordChanged:'Mot de passe changé',
    toastNotAvailable:'Non disponible', toastAppointmentUpdated:'RDV mis à jour',
    toastStatsFailed:'Échec du chargement des statistiques', toastDeleteFailed:'Échec de la suppression',
    toastOperationFailed:'Opération échouée', toastDeleteSuccess:'Supprimé avec succès',
    toastApproved:'Approuvé', toastRejected:'Rejeté', toastDisabled:'Désactivé',
    toastActivated:'Activé', toastSent:'Envoyé avec succès',
    toastNotifSent:'Notification envoyée', toastMsgSent:'Message envoyé',
    toastComplaintClosed:'Réclamation fermée', toastContentSaved:'Contenu sauvegardé',
    toastSaveFailed:'Échec de la sauvegarde', toastBackupCreated:'Sauvegarde créée',
    toastBackupFailed:'Échec de la sauvegarde', toastExported:'Exporté',
    toastExportFailed:'Échec de l\'exportation', toastLoadingFailed:'Échec du chargement',
    placeholderSearch:'Rechercher par médecin, spécialité, ville...',
    placeholderEmail:'Entrez votre e-mail', placeholderPassword:'Entrez votre mot de passe',
    placeholderSpecialization:'ex. Cardiologie, Orthopédie...',
    placeholderCity:'ex. Riyad, Djeddah...',
    placeholderClinic:'Adresse de la clinique, horaires...',
    placeholderHours:'Sam - Jeu 9h - 17h', placeholderBio:'Votre expérience, qualifications...',
    placeholderMsg:'Tapez votre message...',
    placeholderSearchDoctor:'Recherche par nom, spécialité, e-mail...',
    placeholderSearchPatient:'Recherche par nom ou e-mail...',
    placeholderNotifTitle:'Titre de la notification', placeholderNotifText:'Texte de la notification',
    placeholderUserId:'ID utilisateur', placeholderMsgText:'Texte du message',
    placeholderDisableReason:'Raison de la désactivation (optionnelle)',
    placeholderNotes:'Des notes...', placeholderFee:'ex. 200 SAR',
    confirmCancel:'Êtes-vous sûr d\'annuler ce rendez-vous ?',
    selectDate:'Veuillez sélectionner la date et l\'heure',
    allCases:'Tous les statuts', allComplaints:'Toutes les réclamations', allUsers:'Tous les utilisateurs',
    targetAll:'Tous les utilisateurs', targetDoctors:'Tous les médecins', targetPatients:'Tous les patients',
    toEveryone:'Tout le monde', toDoctors:'Médecins', toPatients:'Patients',
    noData:'Aucune donnée', noActivities:'Aucune activité', noAttempts:'Aucune tentative',
    noComplaints:'Aucune réclamation', noNotifsHistory:'Aucune notification précédente', markAllRead:'Tout marquer comme lu',
    noMessagesHistory:'Aucun message précédent', noPatients:'Aucun patient',
    noAppointmentsAdmin:'Aucun rendez-vous',
    confirmAction:'Confirmer l\'action ?',
    confirmDisable:'Le compte du médecin sera désactivé et ne pourra pas se connecter.',
    confirmDelete:'Le compte et toutes ses données seront définitivement supprimés.',
    confirmDeletePatient:'Le compte et toutes les données associées seront supprimés.',
    confirmDisablePatient:'Le compte patient sera désactivé.',
    confirmActivatePatient:'Confirmer l\'activation du compte ?',
    actionApprove:'Approuver le médecin', actionReject:'Rejeter le médecin',
    actionDisable:'Désactiver le médecin',
    actionDelete:'Supprimer le médecin', actionDeletePatient:'Supprimer le patient',
    actionDisablePatient:'Désactiver le patient', actionActivatePatient:'Activer le patient',
    reply:'Réponse :', closeComplaint:'Fermer la réclamation',
    btnApprove:'Approuver', btnReject:'Rejeter', btnDisable:'Désactiver', btnEnable:'Activer',
    btnDelete:'Supprimer', btnEdit:'Modifier', btnSend:'Envoyer', btnSave:'Sauvegarder',
    btnBackup:'Créer une sauvegarde', btnExport:'Exporter',
    sendNotification:'Envoyer une notification', previousNotifs:'Notifications précédentes',
    sendMessage:'Envoyer un message', messageLog:'Journal des messages',
    contentManagement:'Gestion du contenu', privacyPolicy:'Politique de confidentialité',
    termsOfUse:'Conditions d\'utilisation', activityLog:'Journal d\'activité',
    backup:'Sauvegarde', backupDesc:'Créer une sauvegarde complète de la base de données.',
    exportData:'Exporter les données',
    exportDesc:'Exporter les données des médecins, patients ou rendez-vous.',
    loginAttempts:'Tentatives de connexion', successful:'Réussi', failed:'Échoué',
    from:'De', to:'À', you:'Vous', now:'Maintenant',
    editProfile:'Modifier le profil', fullName:'Nom complet',
    changeEmail:'Changer l\'e-mail', saveChanges:'Enregistrer les modifications',
    profileInfo:'Informations du profil',
    accountInfo:'Informations du compte', currentPassword:'Mot de passe actuel',
    newPassword:'Nouveau mot de passe', changePassword:'Changer le mot de passe',
    darkMode:'Mode sombre', lightMode:'Mode clair',
    invalidEmail:'Veuillez entrer une adresse e-mail valide',
    checkEmail:'Vérifiez votre e-mail',
    verificationSent:'Un lien de vérification a été envoyé à votre adresse e-mail. Veuillez cliquer sur le lien pour activer votre compte.',
    resendLink:'Renvoyer le lien de vérification',
    backToLogin:'Retour à la connexion',
    didntReceiveLink:'Vous n\'avez pas reçu le lien ?',
    resendSuccess:'Lien de vérification envoyé à votre e-mail',
    emailConfirmed:'E-mail confirmé avec succès',
    registerCheckEmail:'Inscription réussie. Veuillez vérifier votre e-mail.',
    today:'Aujourd\'hui',
    manual:'Manuel',
    late:'En retard',
    reject:'Refuser',
    attended:'Présent',
    absent:'Absent',
    agoLabel:'Il y a',
    inMinutes:'dans {0} min',
    inHoursMinutes:'dans {0}h {1}m',
    online:'En ligne',
    offline:'Hors ligne',
    availableNow:'Disponible maintenant',
    notAvailable:'Non disponible',
    doctor:'Médecin',
    confirmAttend:'Confirmer la présence du patient ?',
    confirmAbsent:'Confirmer l\'absence du patient ? (1 point de déduit)',
    attendanceConfirmed:'Présence du patient confirmée',
    absenceRecorded:'Absence du patient enregistrée',
    statMonth:'Rendez-vous du mois',
    statCompleted:'Rendez-vous terminés',
    statCancelled:'Rendez-vous annulés',
    statRating:'Évaluation du médecin',
    enterWorkHours:'Veuillez entrer les heures de début et fin de travail',
    endTimeAfterStart:'L\'heure de fin doit être après l\'heure de début',
    selectWorkDays:'Sélectionnez au moins un jour de travail',
    workDate:'Date de travail',
    selectWorkDate:'Veuillez sélectionner une date de travail',
    breakEndAfterStart:'L\'heure de fin de pause doit être après le début',
    saveError:'Erreur lors de la sauvegarde',
    appointmentUnit:'rendez-vous',
    minuteUnit:'min',
    daysUnit:'jours',
    confirmDeleteSlot:'Supprimer le créneau {0} du {1} ?',
    totalAppointmentsCount:'Total {0} rendez-vous',
    setScheduleHint:'Définissez votre horaire ci-dessus et sauvegardez pour générer les créneaux',
    moreAppointments:'et {0} rendez-vous supplémentaires...',
    noChatPatients:'Aucun patient à contacter',
    canReply:'🟢 Peut répondre',
    noPreviousMessages:'Aucun message précédent',
    disableReply:'🔇 Désactiver la réponse',
    replyEnabled:'✅ Réponse activée',
    enableReply:'💬 Activer la réponse',
    replyDisabled:'🔇 Réponse désactivée',
    replyAllowed:'Le patient peut maintenant répondre',
    replyStopped:'Réponse arrêtée',
    startConversation:'Commencer la conversation avec le patient',
    accountRejected:'Votre compte a été rejeté',
    accountRejectedMsg:'Désolé, votre demande n\'a pas été approuvée. Veuillez contacter l\'administration.',
    accountUnderReview:'Votre compte est en cours de révision',
    accountUnderReviewMsg:'Votre compte n\'a pas encore été approuvé. Veuillez patienter pendant que l\'administration examine votre demande.',
    accountStatus:'Statut du compte :',
    otpSendFailed:'Échec de l\'envoi du lien de vérification',
    otpEnterCode:'Veuillez entrer le code de vérification à 6 chiffres',
    otpVerifying:'Vérification...',
    otpResent:'Nouveau lien envoyé',
    selectStars:'Sélectionnez les étoiles',
    ratingOutOf5:'Évaluation : {0}/5',
    ratingSubmitted:'Médecin évalué avec succès',
    serialNumber:'Numéro d\'enregistrement :',
    rate:'Évaluer',
    noLocation:'Le médecin n\'a pas encore défini sa localisation',
    noChatDoctors:'Aucun médecin à contacter - réservez d\'abord un rendez-vous',
    readOnly:'Lecture seule',
    noChatMessages:'Pas encore de messages - la communication commence par le médecin',
    noMessages:'Aucun message',
    enterClinicAddress:'Veuillez d\'abord entrer l\'adresse de la clinique ou la ville',
    locationNotFound:'Emplacement non trouvé',
    locationSearchFailed:'Recherche de localisation échouée',
    bookingBlocked:'La réservation est bloquée pour 7 jours. {0} jours restants.',
    doctorSpecializedIn:'Spécialisé en :',
    upcoming:'À venir',
    pageTitle:'MYDOC - Plateforme de rendez-vous médicaux', subtitle:'Plateforme de réservation de rendez-vous médicaux',
    patientRegister:'Nouveau patient', createPatientAccount:'Créer un compte patient',
    phoneOptional:'Téléphone (optionnel)', haveAccountLogin:'Vous avez un compte ? Connectez-vous',
    doctorRegister:'S\'inscrire comme médecin', joinMYDOC:'Rejoignez MYDOC',
    certificateProof:'Certificat (pièce d\'identité ou licence)', certHint:'PDF, JPG, PNG - Un seul fichier (Requis)',
    importantNote:'Note importante :', pendingNote:'Après l\'inscription, votre compte sera "En révision" et vous ne pourrez pas vous connecter jusqu\'à l\'approbation de l\'administration.',
    accountCreated:'Compte créé avec succès', createAccount:'Créer un compte', underReview:'En révision',
    notifyOnApproval:'Vous serez notifié dès l\'approbation du compte', reviewDuration:'La révision ne prend généralement pas longtemps',
    contactAdmin:'Contactez l\'administration pour plus d\'informations', thanksForPatience:'Merci pour votre patience', commitmentBalance:'Solde d\'engagement', blocked:'Bloqué',
    blockedMessage:'Réservation bloquée pour non-conformité jusqu\'au', searchDoctors:'Rechercher des médecins',
    loadingDoctors:'Chargement des médecins...', patientChatNote:'La communication commence uniquement par le médecin. Vous pouvez lire les messages jusqu\'à ce que le médecin vous autorise à répondre.', patientChatNoteTitle:'Réponses non disponibles',
    selectDoctorChat:'Sélectionnez un médecin pour discuter', docAvailability:'Horaires disponibles',
    activeAccount:'Compte actif', remainingToday:'Restant aujourd\'hui', completedToday:'Terminé aujourd\'hui',
    pendingConfirm:'En attente de confirmation', totalToday:'Total aujourd\'hui', quickActions:'Actions rapides',
    addManualAppt:'Ajouter un RDV manuel', addOnlineSlots:'Ajouter un RDV en ligne',
    addOnlineSlotsSub:'Planifier une consultation via l\'app', addManualApptSub:'Enregistrer une visite directe',
    doctorDashboardTitle:'Tableau de bord', currentStatus:'Statut actuel', currentStatusDesc:'Indiquez si vous êtes disponible pour les patients',
    todayAppointmentsTitle:'RDV d\'aujourd\'hui', upcomingAppointments:'Réservations à venir', all:'Tous', pastAppointments:'RDV passés',
    pastDays:'Jours passés', manageAvailability:'Gérer les créneaux disponibles',
    workStartTime:'Heure de début', workEndTime:'Heure de fin', apptDuration:'Durée du RDV (min)',
    apptGap:'Intervalle entre RDV (min)', placeholderGap:'ex. 10',
    placeholderDuration:'ex. 30', workDays:'Jours de travail', sunday:'Dimanche', monday:'Lundi',
    tuesday:'Mardi', wednesday:'Mercredi', thursday:'Jeudi', friday:'Vendredi', saturday:'Samedi',
    breakTime:'Pause (optionnelle)', breakStart:'Début', breakEnd:'Fin',
    saveSchedule:'Enregistrer et générer les créneaux', mapLocation:'Cliquez sur la carte ou faites glisser le marqueur',
    latitude:'Latitude', longitude:'Longitude', patients:'Patients', selectPatientChat:'Sélectionnez un patient pour discuter',
    doctorChatInfo:'La communication commence par vous. Le patient lit seulement jusqu\'à ce que vous autorisiez la réponse.', doctorChatInfoTitle:'Contrôle des réponses', clearAll:'Tout effacer',
    rating:'Évaluation', enableDarkMode:'Activer le mode sombre', arabic:'Arabe',
    supportHelp:'Support & Aide', adminPanel:'Panneau d\'administration', systemAdmin:'Administrateur système',
    adminContentEmail:'Contactez-nous - E-mail', adminContentPhone:'Contactez-nous - Téléphone',
    adminContentHours:'Contactez-nous - Heures de support', adminContentFaq:'FAQ (une Q/R par ligne, séparée par |)',
    faqFormat:'Question|Réponse', editData:'Modifier les données', confirmLogout:'Êtes-vous sûr de vouloir vous déconnecter ?',
    bookAppointmentTitle:'Prendre RDV', notesOptional:'Notes (optionnel)', bookingConfirmed:'RDV réservé avec succès !',
    done:'Terminé', rescheduleAppointment:'Reprogrammer le RDV', newDate:'Nouvelle date', newTime:'Nouvelle heure',
    patientName:'Nom du patient', enterPatientName:'Entrez le nom du patient', phoneExample:'05xxxxxxxx',
    date:'Date', time:'Heure', confirmAdd:'Confirmer l\'ajout', rateDoctor:'Évaluer le médecin',
    confirmRating:'Confirmer l\'évaluation', adminMailApproved:'Compte approuvé',
    adminMailApprovedBody:'Bonjour Docteur, votre demande d\'adhésion à MYDOC a été approuvée.',
    twoDaysAgo:'Il y a 2 jours', platformUpdates:'Mises à jour de la plateforme',
    platformUpdatesBody:'Nouvelle fonctionnalité ajoutée pour la gestion des créneaux disponibles.',
    weekAgo:'Il y a une semaine', activeApproved:'Actif et approuvé', secure:'Sécurisé',
    lastPasswordChange:'Dernier changement de mot de passe', passwordManagementNote:'Pour la gestion du mot de passe, veuillez utiliser le panneau d\'administration.',
    thName:'Nom', thSerial:'Numéro de série', thSpecialization:'Spécialité', thCity:'Ville',
    thPhone:'Téléphone', thDocument:'Document', thStatus:'Statut', thDate:'Date', thActions:'Actions',
    thEmail:'E-mail', thBookings:'Réservations', thRegistration:'Inscription',
    allAppointments:'Tous les rendez-vous',
  }
};
let currentLang = 'ar';

function t(key) { return (lang[currentLang] && lang[currentLang][key]) || lang.ar[key] || key; }
function __(key, ...args) {
  let s = (lang[currentLang] && lang[currentLang][key]) || lang.ar[key] || key;
  args.forEach((a, i) => { s = s.replace(`{${i}}`, a); });
  return s;
}

function translatePage() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = __(key);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    el.placeholder = __(key);
  });
  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    const key = el.getAttribute('data-i18n-title');
    el.title = __(key);
  });
  document.querySelectorAll('[data-i18n-value]').forEach(el => {
    const key = el.getAttribute('data-i18n-value');
    el.value = __(key);
  });
  if (currentLang === 'ar') document.documentElement.dir = 'rtl';
  else document.documentElement.dir = 'ltr';
  document.documentElement.lang = currentLang;
}

// ============ HELPERS ============
function esc(s) { const d = document.createElement('div'); d.textContent = s; return d.innerHTML; }

function showToast(message, type = 'success') {
  const e = document.querySelector('.toast');
  if (e) e.remove();
  const t = document.createElement('div');
  t.className = `toast toast-${type}`; t.innerHTML = message;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3500);
}

function hideAll() { document.querySelectorAll('.dashboard').forEach(el => el.classList.remove('active')); }
function showView(id) { hideAll(); const el = $(id); if (el) el.classList.add('active'); }

const ARABIC_MONTHS = ['جانفي', 'فيفري', 'مارس', 'أفريل', 'ماي', 'جوان', 'جويلية', 'أوت', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr + 'T00:00:00');
  if (isNaN(d.getTime())) return '';
  if (currentLang === 'ar') {
    const m = ARABIC_MONTHS[d.getMonth()];
    return `${d.getDate()} ${m} ${d.getFullYear()}`;
  }
  if (currentLang === 'fr') return d.toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' });
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

function getLocalDateStr(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

// ============ API ============
async function api(url, options = {}) {
  try {
    const headers = options.headers || {};
    const isFormData = options.body instanceof FormData;
    if (options.body && !isFormData && !headers['Content-Type']) { headers['Content-Type'] = 'application/json'; }
    if (currentUser && (currentUser.role === 'admin' || currentRole === 'admin')) { headers['x-admin-email'] = currentUser.email; }
    const res = await fetch(url, { ...options, headers });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'خطأ');
    return data;
  } catch (err) {
    showToast(err.message, 'error');
    throw err;
  }
}

async function uploadFile(file, fileName) {
  const formData = new FormData();
  formData.append('file', file, fileName || (file.name || 'file'));
  const res = await fetch('/api/chat/upload', { method: 'POST', body: formData });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'فشل رفع الملف');
  return data;
}
async function apiBlob(url) {
  const res = await fetch(url);
  if (!res.ok) { const d = await res.json(); throw new Error(d.message || 'خطأ'); }
  return res.blob();
}

// ============ VIEW SWITCHING ============
function showLoginForm() { showView('auth-page'); $('login-email').value = ''; $('login-password').value = ''; }
function showPatientRegister() { showView('patient-register-page'); }
function showDoctorRegister() { showView('doctor-register-page'); $('doctor-register-form').reset(); }
function showClinicRegister() { showView('clinic-register-page'); $('clinic-register-form').reset(); }
function closeModalById(id) { const el = $(id); if (el) el.classList.remove('active'); }
function showDoctorPendingLogin(data) {
  var page = document.getElementById('login-pending-page');
  var card = page.querySelector('.review-card');
  card.style.animation = 'none';
  void card.offsetWidth;
  card.style.animation = '';
  if (data.status === 'rejected') {
    page.querySelector('.review-icon-circle').innerHTML = '<i class="fas fa-times-circle"></i>';
    page.querySelector('.review-icon-circle').style.background = 'var(--danger)';
    page.querySelector('.review-check-label').textContent = __('accountRejected');
    page.querySelector('.review-check-label').style.color = 'var(--danger)';
    page.querySelector('.review-badge').textContent = __('statusRejected');
    page.querySelector('.review-badge').className = 'review-badge review-badge-rejected';
    page.querySelector('.review-text').textContent = __('accountRejectedMsg');
    page.querySelector('.review-progress').style.display = 'none';
    page.querySelector('.review-heading').innerHTML = esc(data.name || '');
    page.querySelector('.review-info').innerHTML = '<div class="review-info-item"><div class="review-info-icon"><i class="fas fa-info-circle"></i></div><span>' + __('accountRejectedMsg') + '</span></div>';
    page.querySelector('.review-thanks').textContent = __('contactAdmin');
    showView('login-pending-page');
    return;
  }
  page.querySelector('.review-icon-circle').innerHTML = '<i class="fas fa-check-circle"></i>';
  page.querySelector('.review-icon-circle').style.background = '';
  page.querySelector('.review-check-label').textContent = __('accountCreated');
  page.querySelector('.review-check-label').style.color = '';
  page.querySelector('.review-badge').textContent = __('statusPending');
  page.querySelector('.review-badge').className = 'review-badge';
  page.querySelector('.review-progress').style.display = 'flex';
  page.querySelector('.review-heading').innerHTML = esc(data.name || '');
  page.querySelector('.review-text').innerHTML = __('accountUnderReviewMsg');
  page.querySelector('.review-info').innerHTML =
    '<div class="review-info-item"><div class="review-info-icon"><i class="fas fa-bell"></i></div><span>سيتم إشعارك فور الموافقة على الحساب</span></div>' +
    '<div class="review-info-item"><div class="review-info-icon"><i class="fas fa-hourglass-half"></i></div><span>مدة المراجعة عادة لا تستغرق وقتاً طويلاً</span></div>';
  page.querySelector('.review-thanks').textContent = __('thanksForPatience');
  showView('login-pending-page');
}

// ============ LOGIN ============
$('login-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = $('login-email').value.trim();
  const password = $('login-password').value;
  try {
    const res = await fetch('/api/auth/login', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok) {
      if (data.role === 'doctor' && data.message) {
        showDoctorPendingLogin(data);
        return;
      }
      showToast(data.message, 'error');
      return;
    }
    currentUser = data.user;
    currentRole = data.role;
    localStorage.setItem('mydoc_session', JSON.stringify({ token: data.token, role: data.role, user: data.user }));
    showToast(t('welcome'), 'success');
    if (data.role === 'patient') loadPatientDashboard();
    else if (data.role === 'doctor') loadDoctorDashboard();
    else if (data.role === 'admin') loadAdminDashboard();
    else if (data.role === 'clinic') loadClinicDashboard();
  } catch (err) { showToast(__('toastLoginErr'), 'error'); }
});

// ============ CLINIC REGISTER ============
$('clinic-register-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    const data = await api('/api/auth/register/clinic', {
      method: 'POST',
      body: JSON.stringify({
        name: $('creg-name').value.trim(), location: $('creg-location').value.trim(),
        phone: $('creg-phone').value.trim(), email: $('creg-email').value.trim(),
        password: $('creg-password').value,
      }),
    });
    currentUser = data.user;
    currentRole = 'clinic';
    localStorage.setItem('mydoc_session', JSON.stringify({ token: data.token, role: 'clinic', user: data.user }));
    showToast(__('toastRegistered'), 'success');
    loadClinicDashboard();
  } catch (err) { showToast(err.message, 'error'); }
});

// ============ PATIENT REGISTER ============
$('patient-register-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    const data = await api('/api/auth/register/patient', {
      method: 'POST',
      body: JSON.stringify({
        name: $('preg-name').value.trim(), email: $('preg-email').value.trim(),
        password: $('preg-password').value, phone: $('preg-phone').value.trim(),
      }),
    });
    currentUser = data.user;
    currentRole = 'patient';
    localStorage.setItem('mydoc_session', JSON.stringify({ token: data.token, role: 'patient', user: data.user }));
    showToast(__('toastRegistered'), 'success');
    loadPatientDashboard();
  } catch (err) { showToast(err.message, 'error'); }
});

// ============ DOCTOR REGISTER ============
$('doctor-register-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const fd = new FormData();
  fd.append('name', $('dreg-name').value.trim());
  fd.append('email', $('dreg-email').value.trim());
  fd.append('password', $('dreg-password').value);
  fd.append('specialization', $('dreg-specialization').value.trim());
  fd.append('phone', $('dreg-phone').value.trim());
  fd.append('city', $('dreg-city').value.trim());
  fd.append('clinicInfo', $('dreg-clinic').value.trim());
  fd.append('description', $('dreg-desc').value.trim());
  if ($('dreg-document').files[0]) fd.append('document', $('dreg-document').files[0]);
  try {
    const res = await fetch('/api/auth/register/doctor', { method: 'POST', body: fd });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message);
    data.name = data.name || $('dreg-name').value.trim();
    showDoctorPendingLogin(data);
  } catch (err) { showToast(err.message, 'error'); }
});

// ============ LOGOUT ============
async function logout() {
  try {
    const saved = localStorage.getItem('mydoc_session');
    if (saved) {
      const session = JSON.parse(saved);
      if (session.token) {
        await fetch('/api/auth/logout', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token: session.token }) });
      }
    }
  } catch (e) {}
  currentUser = null; currentRole = null;
  localStorage.removeItem('mydoc_session');
  $('header-info').style.display = 'none';
  stopNotificationPolling();
  stopPatientNotifications();
  if (patientChatPollInterval) { clearInterval(patientChatPollInterval); patientChatPollInterval = null; }
  if (docChatPollInterval) { clearInterval(docChatPollInterval); docChatPollInterval = null; }
  if (typeof clinicChatPoll !== 'undefined' && clinicChatPoll) { clearInterval(clinicChatPoll); clinicChatPoll = null; }
  showLoginForm(); showToast(t('logout'), 'info');
}

// ============ CLINIC DASHBOARD ============
async function loadClinicDashboard() {
  showView('clinic-dashboard');
  $('header-info').style.display = 'flex';
  $('header-role').textContent = __('clinicRole');
  $('header-name').textContent = currentUser.name || '';
  clinicDetailDoctorId = null;
  await loadClinicDoctors();
}

let clinicDoctorsCache = [];
let clinicDetailDoctorId = null;

async function loadClinicDoctors() {
  const wrap = $('clinic-doctors-list');
  wrap.innerHTML = '<p class="clinic-empty">' + __('loading') + '</p>';
  try {
    const data = await api(`/api/clinic/${currentUser.id}/doctors`);
    const doctors = data.doctors || [];
    clinicDoctorsCache = doctors;
    $('clinic-doctor-count').textContent = doctors.length;
    const oc = $('clinic-online-count');
    if (oc) oc.textContent = doctors.filter(d => d.isOnline).length;
    if (!doctors.length) {
      wrap.innerHTML = '<p class="clinic-empty">' + __('noDoctorsYet') + '</p>';
      return;
    }
    wrap.innerHTML = doctors.map(d => {
      const online = !!d.isOnline;
      const statusTxt = online ? __('availableNow') : __('notAvailable');
      const avatar = d.image ? `<img src="/uploads/${esc(d.image)}" alt="${esc(d.name)}">` : '<i class="fas fa-user-md"></i>';
      return `
        <div class="clinic-doc-item" onclick="openClinicDoctorDetail(${d.id})">
          <div class="clinic-doc-avatar">${avatar}</div>
          <div class="clinic-doc-text">
            <div class="clinic-doc-name">${esc(d.name)}</div>
            <div class="clinic-doc-spec">${esc(d.specialization || '')}</div>
            <div class="clinic-doc-status ${online ? 'online' : ''}"><span class="dot"></span> ${statusTxt}</div>
          </div>
          <span class="clinic-doc-info"><i class="fas fa-circle-info"></i></span>
        </div>`;
    }).join('');
  } catch (err) {
    wrap.innerHTML = '<p class="clinic-empty">' + esc(err.message) + '</p>';
  }
}

function renderClinicDoctorCardFull(d) {
  const reviewMap = {
    pending: { cls: 'avail-busy', icon: 'fa-hourglass-half', text: __('statusPending') },
    rejected: { cls: 'avail-offline', icon: 'fa-times-circle', text: __('statusRejected') },
    disabled: { cls: 'avail-offline', icon: 'fa-ban', text: __('statusDisabled') }
  };
  const online = getDoctorStatus(d);
  const review = reviewMap[d.status];
  const badge = review
    ? `<div class="doctor-availability ${review.cls}"><i class="fas ${review.icon}"></i> ${review.text}</div>`
    : `<div class="doctor-availability avail-${online.cls === 'online' ? 'available' : 'offline'}"><i class="fas ${online.icon}"></i> ${online.text}</div>`;
  const nm = esc(d.name).replace(/'/g, "\\'");
  return `
    <div class="doctor-card clinic-doctor-card">
      <div class="doctor-card-header">
        <div class="doctor-avatar">
          ${d.image ? `<img src="/uploads/${esc(d.image)}" alt="${esc(d.name)}">` : '<i class="fas fa-user-md"></i>'}
          <span class="status-dot ${online.cls}"></span>
        </div>
        <div class="doctor-info">
          <div class="doctor-name">${esc(d.name)}</div>
          <div class="doctor-specialty"><i class="fas fa-stethoscope"></i> ${esc(d.specialization || '')}</div>
          ${d.city ? `<div class="doctor-city"><i class="fas fa-map-marker-alt"></i> ${esc(d.city)}</div>` : ''}
          <div class="doctor-rating">${renderStars(d.rating || 0)}<span>(${d.ratingCount || 0})</span></div>
        </div>
        ${badge}
      </div>
      <div class="clinic-doctor-actions">
        <button class="clinic-avail-toggle ${d.isOnline ? 'online' : ''}" onclick="clinicToggleOnline(${d.id})">
          <i class="fas ${d.isOnline ? 'fa-circle-check' : 'fa-power-off'}"></i>
          <span>${d.isOnline ? __('availableNow') : __('notAvailable')}</span>
        </button>
        <button class="clinic-btn-sm c-blue" onclick="clinicViewAppointments(${d.id}, '${nm}')"><span class="cbtn-ic"><i class="fas fa-calendar-check"></i></span> ${__('viewAppointments')}</button>
        <button class="clinic-btn-sm c-teal" onclick="clinicManageSchedule(${d.id}, '${nm}')"><span class="cbtn-ic"><i class="fas fa-calendar-days"></i></span> ${__('manageSchedule')}</button>
        <button class="clinic-btn-sm c-green" onclick="clinicManualBooking(${d.id}, '${nm}')"><span class="cbtn-ic"><i class="fas fa-square-plus"></i></span> ${__('manualBooking')}</button>
        <button class="clinic-btn-sm c-indigo" onclick="clinicOpenChat(${d.id}, '${nm}')"><span class="cbtn-ic"><i class="fas fa-comment-medical"></i></span> ${__('chatLabel')}</button>
        <button class="clinic-btn-sm danger clinic-btn-full" onclick="clinicRemoveDoctor(${d.id})"><span class="cbtn-ic"><i class="fas fa-trash-can"></i></span> ${__('removeFromClinic')}</button>
      </div>
    </div>`;
}

function openClinicDoctorDetail(doctorId) {
  const d = clinicDoctorsCache.find(x => x.id === doctorId);
  if (!d) { loadClinicDoctors(); return; }
  clinicDetailDoctorId = doctorId;
  showView('clinic-doctor-detail');
  document.querySelector('#clinic-doctor-detail .clinic-wrap').scrollTop = 0;
  window.scrollTo(0, 0);
  $('cdetail-card').innerHTML = renderClinicDoctorCardFull(d);
  clinicLoadDetailAppointments(doctorId);
}

function refreshClinicDetail() {
  if (!clinicDetailDoctorId) return;
  const d = clinicDoctorsCache.find(x => x.id === clinicDetailDoctorId);
  if (d) $('cdetail-card').innerHTML = renderClinicDoctorCardFull(d);
}

async function clinicLoadDetailAppointments(doctorId) {
  const box = $('cdetail-appts');
  box.innerHTML = '<p class="clinic-empty">' + __('loading') + '</p>';
  try {
    const apps = await api(`/api/appointments/doctor/${doctorId}`);
    if (!apps.length) { box.innerHTML = '<p class="clinic-empty">' + __('noAppointments') + '</p>'; return; }
    box.innerHTML = apps.map(a => `
      <div class="clinic-appt-row">
        <div>
          <div class="ca-when"><i class="fas fa-calendar"></i> ${esc(a.date || '')} · ${esc(a.time || '')}</div>
          <div class="ca-who">${esc(a.patient_name || '—')}${a.patient_phone ? ' · ' + esc(a.patient_phone) : ''}</div>
        </div>
        <span class="clinic-appt-status ${esc(a.status)}">${getStatusText(a.status)}</span>
      </div>`).join('');
  } catch (err) { box.innerHTML = '<p class="clinic-empty">' + esc(err.message) + '</p>'; }
}

// --- Toggle a doctor's availability (online/offline) from the clinic ---
async function clinicToggleOnline(doctorId) {
  try {
    const data = await api('/api/doctor/toggle-online', {
      method: 'POST', body: JSON.stringify({ id: doctorId })
    });
    showToast(data.isOnline ? __('availableNow') : __('notAvailable'), data.isOnline ? 'success' : 'info');
    await loadClinicDoctors();
    refreshClinicDetail();
  } catch (err) {}
}

// --- Add doctor modal (create new doctor only) ---
function openClinicAddDoctor() {
  $('clinic-create-doctor-form').reset();
  $('clinic-add-doctor-modal').classList.add('active');
}
function closeClinicAddDoctor() { closeModalById('clinic-add-doctor-modal'); }

$('clinic-create-doctor-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const fd = new FormData();
  fd.append('name', $('cdoc-name').value.trim());
  fd.append('specialization', $('cdoc-specialization').value.trim());
  fd.append('phone', $('cdoc-phone').value.trim());
  fd.append('email', $('cdoc-email').value.trim());
  fd.append('password', $('cdoc-password').value);
  fd.append('city', $('cdoc-city').value.trim());
  fd.append('description', $('cdoc-desc').value.trim());
  if ($('cdoc-document').files[0]) fd.append('document', $('cdoc-document').files[0]);
  try {
    const data = await api(`/api/clinic/${currentUser.id}/doctors/create`, { method: 'POST', body: fd });
    showToast(data.message || __('doctorAddedToClinic'), 'success');
    closeClinicAddDoctor();
    loadClinicDoctors();
  } catch (err) { showToast(err.message, 'error'); }
});

async function clinicRemoveDoctor(doctorId) {
  if (!confirm(__('confirmRemoveDoctor'))) return;
  try {
    await api(`/api/clinic/${currentUser.id}/doctors/remove`, {
      method: 'POST', body: JSON.stringify({ doctor_id: doctorId })
    });
    showToast(t('done') || 'تم', 'success');
    loadClinicDashboard();
  } catch (err) { showToast(err.message, 'error'); }
}

// --- View a doctor's appointments (read-only) ---
async function clinicViewAppointments(doctorId, doctorName) {
  $('clinic-appts-doctor').textContent = doctorName || '';
  $('clinic-appts-list').innerHTML = __('loading');
  $('clinic-appts-modal').classList.add('active');
  try {
    const apps = await api(`/api/appointments/doctor/${doctorId}`);
    if (!apps.length) { $('clinic-appts-list').innerHTML = '<p class="clinic-empty">' + __('noAppointments') + '</p>'; return; }
    $('clinic-appts-list').innerHTML = apps.map(a => `
      <div class="clinic-appt-row">
        <div>
          <div class="ca-when"><i class="fas fa-calendar"></i> ${esc(a.date || '')} · ${esc(a.time || '')}</div>
          <div class="ca-who">${esc(a.patient_name || '—')}${a.patient_phone ? ' · ' + esc(a.patient_phone) : ''}</div>
        </div>
        <span class="clinic-appt-status ${esc(a.status)}">${esc(a.status)}</span>
      </div>`).join('');
  } catch (err) { $('clinic-appts-list').innerHTML = '<p class="clinic-empty">' + esc(err.message) + '</p>'; }
}

// --- Manage a doctor's schedule ---
let clinicScheduleDoctorId = null;
async function clinicManageSchedule(doctorId, doctorName) {
  clinicScheduleDoctorId = doctorId;
  $('clinic-schedule-doctor').textContent = doctorName || '';
  $('clinic-schedule-modal').classList.add('active');
  try {
    const data = await api(`/api/doctor/${doctorId}/schedule`);
    const s = data.schedule || {};
    if (s.startTime) $('csch-start').value = s.startTime;
    if (s.endTime) $('csch-end').value = s.endTime;
    if (s.duration) $('csch-duration').value = s.duration;
    if (s.targetDate) $('csch-date').value = s.targetDate;
    $('csch-break-start').value = s.breakStart || '';
    $('csch-break-end').value = s.breakEnd || '';
  } catch (err) {}
  clinicLoadCurrentSlots(doctorId);
}

async function clinicLoadCurrentSlots(doctorId) {
  const box = $('clinic-schedule-current');
  box.innerHTML = __('loading');
  try {
    const data = await api(`/api/doctor/${doctorId}/availability`);
    const slots = data.slots || [];
    if (!slots.length) { box.innerHTML = '<p class="clinic-empty">' + __('noAppointments') + '</p>'; return; }
    box.innerHTML = slots.map(s => `
      <div class="clinic-appt-row">
        <div class="ca-when"><i class="fas fa-clock"></i> ${esc(s.date)} · ${esc(s.time)}</div>
      </div>`).join('');
  } catch (err) { box.innerHTML = '<p class="clinic-empty">' + esc(err.message) + '</p>'; }
}

$('clinic-schedule-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!clinicScheduleDoctorId) return;
  try {
    const data = await api('/api/doctor/schedule', {
      method: 'POST',
      body: JSON.stringify({
        doctor_id: clinicScheduleDoctorId,
        startTime: $('csch-start').value, endTime: $('csch-end').value,
        duration: $('csch-duration').value, gap: 0,
        targetDate: $('csch-date').value,
        breakStart: $('csch-break-start').value, breakEnd: $('csch-break-end').value,
      }),
    });
    showToast(__('slotsGenerated') + (data.slotsCount != null ? ' (' + data.slotsCount + ')' : ''), 'success');
    clinicLoadCurrentSlots(clinicScheduleDoctorId);
  } catch (err) { showToast(err.message, 'error'); }
});

// --- Manual booking for a clinic doctor ---
let clinicManualDoctorId = null;
async function clinicManualBooking(doctorId, doctorName) {
  clinicManualDoctorId = doctorId;
  $('clinic-manual-doctor').textContent = doctorName || '';
  $('clinic-manual-name').value = '';
  $('clinic-manual-phone').value = '';
  $('clinic-manual-date').value = '';
  $('clinic-manual-time').value = '';
  $('clinic-manual-notes').value = '';
  $('clinic-manual-preview').style.display = 'none';
  $('clinic-manual-modal').classList.add('active');
  await clinicLoadManualSlots(doctorId);
}

async function clinicLoadManualSlots(doctorId) {
  const select = $('clinic-manual-slot');
  select.innerHTML = '<option value="">' + __('loading') + '</option>';
  try {
    const data = await api(`/api/doctor/${doctorId}/availability`);
    const now = new Date();
    const slots = (data.slots || [])
      .filter(s => new Date(s.date + 'T' + (s.time || '00:00')) >= now)
      .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));
    if (!slots.length) { select.innerHTML = '<option value="">لا توجد مواعيد متاحة</option>'; return; }
    select.innerHTML = '<option value="">اختر موعدًا متاحًا</option>' +
      slots.map(s => `<option value="${s.date}|${s.time}">${formatDate(s.date)} - ${s.time}</option>`).join('');
  } catch (err) { select.innerHTML = '<option value="">تعذر تحميل المواعيد</option>'; }
}

$('clinic-manual-slot')?.addEventListener('change', (e) => {
  const v = e.target.value || '';
  if (!v.includes('|')) {
    $('clinic-manual-date').value = '';
    $('clinic-manual-time').value = '';
    $('clinic-manual-preview').style.display = 'none';
    return;
  }
  const [date, time] = v.split('|');
  $('clinic-manual-date').value = date || '';
  $('clinic-manual-time').value = time || '';
  $('clinic-manual-preview-text').textContent = `${formatDate(date)} - ${time}`;
  $('clinic-manual-preview').style.display = 'block';
});

$('clinic-manual-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!clinicManualDoctorId) return;
  const name = $('clinic-manual-name').value.trim();
  const date = $('clinic-manual-date').value;
  const time = $('clinic-manual-time').value;
  if (!name) { showToast('يرجى إدخال اسم المريض', 'error'); return; }
  if (!date || !time) { showToast('يرجى اختيار موعد متاح من القائمة', 'error'); return; }
  try {
    await api('/api/doctor/appointment/manual', {
      method: 'POST',
      body: JSON.stringify({
        doctor_id: clinicManualDoctorId, patient_name: name,
        patient_phone: $('clinic-manual-phone').value.trim(), date, time,
        notes: $('clinic-manual-notes').value.trim()
      })
    });
    showToast('تم إضافة الموعد يدوياً بنجاح', 'success');
    closeModalById('clinic-manual-modal');
    if (clinicDetailDoctorId === clinicManualDoctorId) clinicLoadDetailAppointments(clinicManualDoctorId);
  } catch (err) {}
});

// --- Doctor <-> Patient chat, managed by the clinic ---
let clinicChatDoctorId = null;
let clinicChatPatientId = null;
let clinicChatPoll = null;

function clinicOpenChat(doctorId, doctorName) {
  clinicChatDoctorId = doctorId;
  clinicChatPatientId = null;
  $('clinic-chat-sub').textContent = doctorName || '';
  $('clinic-chat-back').style.display = 'none';
  $('clinic-chat-conv-pane').style.display = 'none';
  $('clinic-chat-list-pane').style.display = 'block';
  $('clinic-chat-modal').classList.add('active');
  clinicLoadChatPatients();
}

function clinicCloseChat() {
  closeModalById('clinic-chat-modal');
  if (clinicChatPoll) { clearInterval(clinicChatPoll); clinicChatPoll = null; }
}

function clinicChatBack() {
  clinicChatPatientId = null;
  if (clinicChatPoll) { clearInterval(clinicChatPoll); clinicChatPoll = null; }
  $('clinic-chat-back').style.display = 'none';
  $('clinic-chat-conv-pane').style.display = 'none';
  $('clinic-chat-list-pane').style.display = 'block';
  clinicLoadChatPatients();
}

async function clinicLoadChatPatients() {
  const container = $('clinic-chat-patients');
  container.innerHTML = '<div class="clinic-empty">' + __('loading') + '</div>';
  try {
    const patients = await api(`/api/doctor/${clinicChatDoctorId}/chat-patients`);
    if (!patients.length) { container.innerHTML = '<div class="clinic-empty">لا يوجد مرضى للمراسلة</div>'; return; }
    container.innerHTML = patients.map(p => `
      <div class="doc-chat-patient" onclick="clinicSelectChatPatient(${p.id}, '${esc(p.name).replace(/'/g, "\\'")}')">
        <div class="doc-chat-patient-avatar"><i class="fas fa-user"></i></div>
        <div class="doc-chat-patient-info">
          <div class="doc-chat-patient-name">${esc(p.name)} ${p.canReply ? '<span style="font-size:10px;color:var(--success);">🟢</span>' : ''}</div>
          <div class="doc-chat-patient-preview">${esc(p.lastMessage || '')}</div>
        </div>
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px;">
          ${p.unread > 0 ? `<div class="doc-chat-patient-unread">${p.unread}</div>` : ''}
          <div class="doc-chat-patient-time">${p.lastTime ? formatChatTime(p.lastTime) : ''}</div>
        </div>
      </div>`).join('');
  } catch (err) { container.innerHTML = '<div class="clinic-empty">' + esc(err.message) + '</div>'; }
}

async function clinicSelectChatPatient(patientId, patientName) {
  clinicChatPatientId = patientId;
  $('clinic-chat-sub').textContent = patientName || '';
  $('clinic-chat-back').style.display = '';
  $('clinic-chat-list-pane').style.display = 'none';
  $('clinic-chat-conv-pane').style.display = 'flex';
  await clinicLoadReplyStatus();
  await clinicLoadChatMessages();
  if (clinicChatPoll) clearInterval(clinicChatPoll);
  clinicChatPoll = setInterval(() => clinicLoadChatMessages(true), 3000);
}

async function clinicLoadReplyStatus() {
  try {
    const patients = await api(`/api/doctor/${clinicChatDoctorId}/chat-patients`);
    const p = patients.find(x => x.id === clinicChatPatientId);
    const btn = $('clinic-chat-toggle');
    const st = $('clinic-chat-reply-status');
    if (p && p.canReply) {
      btn.innerHTML = '<i class="fas fa-ban"></i> إيقاف الرد';
      st.innerHTML = '<i class="fas fa-circle-check" style="color:var(--success);"></i> الرد مفعّل';
    } else {
      btn.innerHTML = '<i class="fas fa-reply"></i> السماح بالرد';
      st.innerHTML = '<i class="fas fa-lock"></i> الرد متوقف';
    }
  } catch (err) {}
}

async function clinicToggleReply() {
  if (!clinicChatPatientId) return;
  try {
    const data = await api('/api/doctor/chat/toggle-reply', {
      method: 'POST', body: JSON.stringify({ doctor_id: clinicChatDoctorId, patient_id: clinicChatPatientId })
    });
    await clinicLoadReplyStatus();
    showToast(data.enabled ? 'تم السماح للمريض بالرد' : 'تم إيقاف الرد', data.enabled ? 'success' : 'info');
  } catch (err) {}
}

async function clinicLoadChatMessages(isPolling) {
  if (!clinicChatPatientId) return;
  try {
    const messages = await api(`/api/doctor/${clinicChatDoctorId}/chat/${clinicChatPatientId}`);
    const container = $('clinic-chat-messages');
    if (!messages.length) { container.innerHTML = '<div class="clinic-empty">ابدأ المحادثة مع المريض</div>'; return; }
    container.innerHTML = messages.map(m => renderDocChatBubble(m)).join('');
    container.scrollTop = container.scrollHeight;
  } catch (err) {}
}

async function clinicSendChat() {
  const input = $('clinic-chat-input');
  const text = input.value.trim();
  if (!text || !clinicChatPatientId) return;
  try {
    await api('/api/doctor/chat/send', {
      method: 'POST', body: JSON.stringify({ doctor_id: clinicChatDoctorId, patient_id: clinicChatPatientId, text })
    });
    input.value = '';
    clinicLoadChatMessages();
  } catch (err) {}
}

async function clinicSendChatFile(input) {
  const file = input.files[0];
  if (!file || !clinicChatPatientId) return;
  try {
    const up = await uploadFile(file);
    const isImage = file.type.startsWith('image/');
    await api('/api/doctor/chat/send', {
      method: 'POST',
      body: JSON.stringify({
        doctor_id: clinicChatDoctorId, patient_id: clinicChatPatientId,
        text: '', type: isImage ? 'image' : 'file',
        attachment: { url: up.url, name: up.name, size: up.size, mime: up.mime }
      })
    });
    clinicLoadChatMessages();
  } catch (err) {}
  input.value = '';
}

// ============ PATIENT DASHBOARD ============
function switchPatientTab(tab) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  document.querySelector(`.tab[data-tab="${tab}"]`).classList.add('active');
  $(`tab-${tab}`).classList.add('active');
  if (tab === 'notifications') loadPatientNotifications();
}

let patientNotifInterval = null;

async function loadPatientDashboard() {
  showView('patient-dashboard');
  $('header-info').style.display = 'flex';
  $('header-role').textContent = __('patientTab');
  $('header-name').textContent = currentUser.name;
  switchPatientTab('doctors');
  loadDoctors();
  loadPatientAppointments();
  updateAttendanceDisplay();
  startPatientNotifications();
}

function startPatientNotifications() {
  if (patientNotifInterval) clearInterval(patientNotifInterval);
  patientNotifInterval = setInterval(pollPatientNotifications, 30000);
  pollPatientNotifications();
}

async function pollPatientNotifications() {
  if (!currentUser || currentRole !== 'patient') return;
  try {
    const data = await api(`/api/notifications/patient/${currentUser.id}`);
    const unread = data.unread || 0;
    const badge = $('patient-notif-badge');
    if (badge) {
      badge.textContent = unread;
      badge.style.display = unread > 0 ? 'flex' : 'none';
    }
  } catch (e) {}
}

function stopPatientNotifications() {
  if (patientNotifInterval) { clearInterval(patientNotifInterval); patientNotifInterval = null; }
}

async function loadPatientNotifications() {
  if (!currentUser) return;
  try {
    const data = await api(`/api/notifications/patient/${currentUser.id}`);
    const notifs = data.notifications || [];
    const container = $('patient-notif-list');
    if (notifs.length === 0) {
      container.innerHTML = `<div class="empty-state"><div class="empty-icon"><i class="fas fa-bell"></i></div><p>${__('noNotifs')}</p></div>`;
      return;
    }
    container.innerHTML = notifs.map(n => {
      const date = new Date(n.createdAt);
      const timeStr = date.toLocaleString('ar-u-nu-latn');
      const typeMap = { booking: 'booking', cancellation: 'cancellation', confirmation: 'confirmation', account: 'account', admin: 'admin' };
      const iconMap = { booking: 'fa-calendar-check', cancellation: 'fa-times-circle', confirmation: 'fa-check-circle', account: 'fa-user-check', admin: 'fa-bullhorn' };
      const t = typeMap[n.type] || 'default';
      const ic = iconMap[n.type] || 'fa-bell';
      return `<div class="notif-card ${!n.read ? 'unread' : ''}">
        <div class="notif-icon notif-icon-${t}"><i class="fas ${ic}"></i></div>
        <div class="notif-info">
          <div class="notif-title">${esc(n.title)}</div>
          <div class="notif-desc">${esc(n.message)}</div>
          <div class="notif-time">${timeStr}</div>
        </div>
        ${!n.read ? '<span class="notif-dot"></span>' : ''}
      </div>`;
    }).join('');
    const unread = notifs.filter(n => !n.read).length;
    const badge = $('patient-notif-badge');
    if (badge) { badge.textContent = unread; badge.style.display = unread > 0 ? 'flex' : 'none'; }
  } catch (e) {}
}

function markAllPatientNotifsRead() {
  if (!currentUser) return;
  api(`/api/notifications/patient/${currentUser.id}/read-all`, { method: 'PUT' }).then(() => {
    loadPatientNotifications();
    const badge = $('patient-notif-badge');
    if (badge) { badge.textContent = '0'; badge.style.display = 'none'; }
  }).catch(() => {});
}

function updateAttendanceDisplay() {
  const bar = $('attendance-bar');
  if (!bar) return;
  const pts = currentUser.attendancePoints !== undefined ? currentUser.attendancePoints : 3;
  $('attendance-points').textContent = pts;
  const dots = $('attendance-dots');
  if (dots) {
    dots.innerHTML = [3, 2, 1].map(i => {
      const filled = i <= pts;
      return `<span class="attendance-dot ${filled ? 'filled' : 'empty'}"></span>`;
    }).join('');
  }
  if (pts <= 0 && currentUser.bookingBlockedUntil) {
    const blockedUntil = new Date(currentUser.bookingBlockedUntil);
    if (blockedUntil > new Date()) {
      bar.style.display = 'block';
      $('blocked-badge').style.display = 'inline-block';
      $('attendance-status-text').textContent = 'غير نشط';
      $('attendance-status-text').style.color = '#ef4444';
      $('blocked-msg').style.display = 'block';
      $('blocked-until-date').textContent = formatDate(blockedUntil.toISOString().slice(0, 10));
      return;
    }
  }
  bar.style.display = 'block';
  $('blocked-badge').style.display = 'none';
  $('attendance-status-text').textContent = 'نشط';
  $('attendance-status-text').style.color = 'var(--text-secondary)';
  $('blocked-msg').style.display = 'none';
}

// ============ DOCTORS SEARCH ============
function getDoctorStatus(d) {
  if (d.isOnline) return { cls: 'online', text: __('availableNow'), icon: 'fa-check-circle' };
  return { cls: 'offline', text: __('notAvailable'), icon: 'fa-circle' };
}

async function loadDoctors(search = '') {
  try {
    let url = '/api/doctors';
    if (search) url += `?search=${encodeURIComponent(search)}`;
    const doctors = await api(url);
    const container = $('doctors-list');
    if (doctors.length === 0) {
      container.innerHTML = `<div class="empty-state"><div class="empty-icon"><i class="fas fa-user-md"></i></div><p>${t('noDoctors')}</p></div>`;
      return;
    }
    container.innerHTML = doctors.map(d => {
      const st = getDoctorStatus(d);
      return `
      <div class="doctor-card" onclick="toggleDoctorExpand(this, ${d.id})" data-lat="${d.lat||''}" data-lng="${d.lng||''}">
        <div class="doctor-card-header">
          <div class="doctor-avatar">
            ${d.image ? `<img src="/uploads/${d.image}" alt="${d.name}">` : '<i class="fas fa-user-md"></i>'}
            <span class="status-dot ${st.cls}"></span>
          </div>
          <div class="doctor-info">
            <div class="doctor-name">${d.name}</div>
            <div class="doctor-specialty"><i class="fas fa-stethoscope"></i> ${__('doctorSpecializedIn')} ${d.specialization}</div>
            ${d.city ? `<div class="doctor-city"><i class="fas fa-map-marker-alt"></i> ${d.city}</div>` : ''}
            <div class="doctor-rating">
              ${renderStars(d.rating || 0)}
              <span>(${d.ratingCount || 0})</span>
            </div>
          </div>
          <div class="doctor-availability avail-${st.cls}"><i class="fas ${st.icon}"></i> ${st.text}</div>
        </div>
        <div class="doctor-expand">
          <div class="doctor-expand-inner">
            ${d.serialNumber ? `<div class="doctor-detail-row"><i class="fas fa-qrcode"></i> <span><strong>${__('serialNumber')}</strong> ${d.serialNumber}</span></div>` : ''}
            ${d.phone ? `<div class="doctor-detail-row"><i class="fas fa-phone-alt"></i> <span><strong>${t('phone')}:</strong> ${d.phone}</span></div>` : ''}
            ${d.workHours ? `<div class="doctor-detail-row"><i class="fas fa-clock"></i> <span><strong>${t('workHours')}:</strong> ${d.workHours}</span></div>` : ''}
            ${d.clinicInfo ? `<div class="doctor-detail-row"><i class="fas fa-clinic-medical"></i> <span><strong>${t('clinic')}:</strong> ${d.clinicInfo}</span></div>` : ''}
            ${d.description ? `<div class="doctor-detail-row"><i class="fas fa-info-circle"></i> <span>${d.description}</span></div>` : ''}
            ${d.consultationFee ? `<div class="doctor-detail-row"><i class="fas fa-money-bill-wave"></i> <span><strong>${t('consultationFee')}:</strong> ${d.consultationFee}</span></div>` : ''}
            ${d.lat && d.lng ? `<div id="doc-map-${d.id}" class="doctor-map-container"></div>` : ''}
            <div class="doctor-expand-actions">
              <button class="btn btn-primary btn-sm" ${d.isOnline ? '' : 'disabled title="الطبيب غير متصل حالياً" style="opacity:0.55;cursor:not-allowed;"'} onclick="event.stopPropagation(); showBookModal(${d.id}, '${d.name.replace(/'/g, "\\'")}', '${d.specialization.replace(/'/g, "\\'")}')">
                <i class="fas fa-calendar-plus"></i> ${t('book')}
              </button>
              <button class="btn btn-outline btn-sm" onclick="event.stopPropagation(); togglePatientDocMap(${d.id});">
                <i class="fas fa-map-marked-alt"></i> ${t('location')}
              </button>
              <button class="btn btn-outline btn-sm" onclick="event.stopPropagation(); openRatingModal(${d.id}, '${d.name.replace(/'/g, "\\'")}')">
                <i class="fas fa-star"></i> تقييم
              </button>
            </div>
          </div>
        </div>
      </div>
    `}).join('');
  } catch (err) {}
}

function renderStars(rating) {
  let html = '';
  for (let i = 1; i <= 5; i++) html += `<i class="fa${i <= Math.round(rating) ? 's' : 'r'} fa-star"></i>`;
  return html;
}

function toggleDoctorExpand(el, doctorId) {
  const expanded = el.classList.contains('expanded');
  document.querySelectorAll('.doctor-card.expanded').forEach(c => c.classList.remove('expanded'));
  if (!expanded) {
    el.classList.add('expanded');
    // Hide map containers initially (shown on button click)
    el.querySelectorAll('.doctor-map-container').forEach(c => c.style.display = 'none');
  }
}

const patientDocMaps = {};
function initPatientDocMap(docId, lat, lng) {
  const id = `doc-map-${docId}`;
  const container = document.getElementById(id);
  if (!container || patientDocMaps[docId]) return;
  patientDocMaps[docId] = L.map(id, { zoomControl: false, attributionControl: false }).setView([lat, lng], 15);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19 }).addTo(patientDocMaps[docId]);
  L.marker([lat, lng]).addTo(patientDocMaps[docId]);
}
function togglePatientDocMap(docId) {
  const id = `doc-map-${docId}`;
  const container = document.getElementById(id);
  const card = container ? container.closest('.doctor-card') : null;
  const lat = card ? parseFloat(card.dataset.lat) : NaN;
  const lng = card ? parseFloat(card.dataset.lng) : NaN;
  if (!lat || !lng) { showToast(__('noLocation'), 'info'); return; }
  if (!container) return;
  const isHidden = container.style.display === 'none' || !container.style.display;
  container.style.display = isHidden ? 'block' : 'none';
  if (isHidden) {
    if (!patientDocMaps[docId]) { initPatientDocMap(docId, lat, lng); }
    else { setTimeout(() => patientDocMaps[docId].invalidateSize(), 100); }
  }
}

$('doctor-search').addEventListener('input', (e) => { loadDoctors(e.target.value); });

// ============ DOCTOR RATING ============
let ratingDoctorId = null;
let selectedRating = 0;

function openRatingModal(docId, docName) {
  ratingDoctorId = docId;
  selectedRating = 0;
  $('rating-doctor-name').textContent = 'د. ' + docName;
  $('rating-submit-btn').disabled = true;
  $('rating-hint').textContent = 'اختر عدد النجوم';
  document.querySelectorAll('#rating-stars i').forEach(s => { s.className = 'far fa-star'; s.style.color = '#ddd'; });
  $('rating-modal').classList.add('active');
}

document.querySelectorAll('#rating-stars i').forEach(el => {
  el.addEventListener('mouseenter', () => {
    const val = parseInt(el.dataset.val);
    document.querySelectorAll('#rating-stars i').forEach((s, i) => {
      s.className = i < val ? 'fas fa-star' : 'far fa-star';
      s.style.color = i < val ? '#FFB300' : '#ddd';
    });
  });
  el.addEventListener('click', () => {
    selectedRating = parseInt(el.dataset.val);
    $('rating-submit-btn').disabled = false;
    $('rating-hint').textContent = 'تقييم: ' + selectedRating + ' من 5';
  });
});

document.getElementById('rating-stars').addEventListener('mouseleave', () => {
  document.querySelectorAll('#rating-stars i').forEach((s, i) => {
    s.className = i < selectedRating ? 'fas fa-star' : 'far fa-star';
    s.style.color = i < selectedRating ? '#FFB300' : '#ddd';
  });
});

function closeRatingModal() {
  $('rating-modal').classList.remove('active');
  ratingDoctorId = null;
  selectedRating = 0;
}

async function submitDoctorRating() {
  if (!ratingDoctorId || !selectedRating) return;
  try {
    const res = await fetch('/api/doctors/' + ratingDoctorId + '/rate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ rating: selectedRating })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message);
    showToast(__('ratingSubmitted'));
    closeRatingModal();
    loadDoctors($('doctor-search').value);
  } catch (err) { showToast(err.message, 'error'); }
}

// ============ PATIENT APPOINTMENTS ============
async function loadPatientAppointments() {
  try {
    const appointments = await api(`/api/appointments/patient/${currentUser.id}`);
    const container = $('patient-appointments');
    // Deduplicate client-side as safety measure
    const seen = new Set();
    const unique = appointments.filter(a => {
      const key = `${a.id}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
    // Show only upcoming (pending/confirmed) appointments that are not past
    const upcoming = unique.filter(a => (a.status === 'pending' || a.status === 'confirmed') && !isAppointmentPast(a));
    // Sort by nearest date/time first
    upcoming.sort((a, b) => (a.date||'').localeCompare(b.date||'') || (a.time||'').localeCompare(b.time||''));
    if (upcoming.length === 0) {
      container.innerHTML = `<div class="empty-state"><div class="empty-icon"><i class="fas fa-calendar-check"></i></div><p>${t('noAppointments')}</p></div>`;
      return;
    }
    let html = `<h3 style="font-size:13px;color:var(--primary);margin:0 0 10px 0;display:flex;align-items:center;gap:6px;"><i class="fas fa-clock"></i> المواعيد القادمة</h3>`;
    html += renderApptCards(upcoming);
    container.innerHTML = html;
  } catch (err) {}
}

function renderApptCards(apps) {
  return apps.map(a => `
    <div class="appointment-card status-${a.status}-card">
      <div class="appt-avatar"><i class="fas fa-user-md"></i></div>
      <div class="appt-info">
        <h4>
          ${__('dr')} ${a.doctor_name || ''}
          <span class="appt-status ${a.status}">${getStatusText(a.status)}</span>
        </h4>
        <p><i class="fas fa-stethoscope"></i> ${a.specialization || ''}</p>
        <p><i class="fas fa-calendar-alt"></i> <strong>${formatDate(a.date)}</strong> — <i class="fas fa-clock"></i> <strong>${a.time}</strong></p>
        ${a.consultationFee ? `<p><i class="fas fa-money-bill-wave"></i> ${a.consultationFee}</p>` : ''}
        ${a.notes ? `<p><i class="fas fa-comment"></i> ${a.notes}</p>` : ''}
      </div>
      <div class="appt-actions">
        ${(a.status === 'pending' || a.status === 'confirmed') && !isAppointmentPast(a) ? `
          <button class="btn-icon-circle reschedule-btn" onclick="openRescheduleModal(${a.id}, ${a.doctor_id})" title="${t('reschedule')}"><i class="fas fa-calendar-alt"></i></button>
          <button class="btn-icon-circle cancel-btn" onclick="cancelAppointment(${a.id})" title="${t('cancel')}"><i class="fas fa-times"></i></button>
        ` : ''}
      </div>
    </div>
  `).join('');
}

function getStatusText(status) {
  const map = { pending: __('pending'), confirmed: __('confirmed'), cancelled: __('cancelled'), completed: __('completed'), rejected: __('statusRejected') };
  return map[status] || status;
}

async function cancelAppointment(id) {
  if (!confirm(__('confirmCancel'))) return;
  try {
    await api(`/api/appointments/${id}/status`, { method: 'PUT', body: JSON.stringify({ status: 'cancelled' }) });
    showToast(__('toastCancelled'));
    loadPatientAppointments();
  } catch (err) {}
}

// ============ BOOK MODAL ============
let selectedSlot = null;

async function showBookModal(doctorId, doctorName, specialty) {
  if (currentUser.attendancePoints !== undefined && currentUser.attendancePoints <= 0 && currentUser.bookingBlockedUntil) {
    const blockedUntil = new Date(currentUser.bookingBlockedUntil);
    if (blockedUntil > new Date()) {
      showToast('تم حظر الحجز لمدة 7 أيام بسبب عدم الالتزام. تبقى ' + Math.ceil((blockedUntil - new Date()) / 86400000) + ' يوم', 'error');
      return;
    }
  }
  // Check if doctor is online
  try {
    const doc = await api(`/api/doctor/${doctorId}/profile`);
    if (!doc.isOnline) {
      showToast('الطبيب غير متاح حالياً لاستقبال الحجوزات', 'error');
      return;
    }
  } catch (e) {
    showToast('تعذر التحقق من حالة الطبيب', 'error');
    return;
  }
  selectedDoctorId = doctorId;
  selectedSlot = null;
  $('modal-doctor-name').textContent = `${__('dr')} ${doctorName} - ${specialty}`;
  $('appointment-notes').value = '';
  $('book-slot-info').textContent = __('selectDate');
  $('book-slot-info').className = 'book-slot-hint';
  $('book-confirm-btn').disabled = true;
  loadDoctorSlots(doctorId);
  $('book-modal').classList.add('active');
}

async function loadDoctorSlots(doctorId) {
  try {
    const res = await fetch(`/api/doctor/${doctorId}/availability`);
    const data = await res.json();
    if (!data.success) throw new Error(data.message);
    const now = new Date();
    const slots = (data.slots || []).filter(s => {
      const slotDate = new Date(s.date + 'T' + (s.time || '00:00'));
      return slotDate >= now;
    });
    const container = $('available-slots');
    if (slots.length === 0) {
      container.innerHTML = `<div class="empty-state"><div class="empty-icon"><i class="fas fa-calendar-times"></i></div><p>${__('noAppointments')}</p></div>`;
      return;
    }
    renderSlotGroups(container, slots, 'selectSlot');
  } catch (err) {
    $('available-slots').innerHTML = `<div class="empty-state"><div class="empty-icon"><i class="fas fa-exclamation-triangle"></i></div><p>${__('toastLoadingFailed')}</p></div>`;
  }
}

function renderSlotGroups(container, slots, selectHandler) {
  const grouped = {};
  slots.forEach(s => {
    if (!grouped[s.date]) grouped[s.date] = [];
    grouped[s.date].push(s);
  });
  const sortedDates = Object.keys(grouped).sort();
    container.innerHTML = sortedDates.map(date => `
    <div class="slot-date-group">
      <div class="slot-date-header">
        <span class="slot-date-badge"><i class="fas fa-calendar-day"></i></span>
        <span class="slot-date-text">${formatDate(date)}</span>
        <span class="slot-date-count">${grouped[date].length} موعد</span>
      </div>
      <div class="slot-times-grid">
        ${grouped[date].sort((a, b) => a.time.localeCompare(b.time)).map(s => `
          <button type="button" class="slot-btn" data-date="${s.date}" data-time="${s.time}" onclick="${selectHandler}(this, '${s.date}', '${s.time}')" title="${s.time}">
            <span class="slot-btn-check" aria-hidden="true"><i class="fas fa-check"></i></span>
            <span class="slot-btn-time">${s.time}</span>
          </button>
        `).join('')}
      </div>
    </div>
  `).join('');
}

function selectSlot(el, date, time) {
  document.querySelectorAll('.slot-btn.selected').forEach(b => b.classList.remove('selected'));
  el.classList.add('selected');
  selectedSlot = { date, time };
  $('book-slot-info').textContent = `${formatDate(date)} - ${time}`;
  $('book-slot-info').className = 'book-slot-selected';
  $('book-confirm-btn').disabled = false;
}

$('close-book-modal').addEventListener('click', () => { $('book-modal').classList.remove('active'); });

$('book-appointment-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!selectedSlot) { showToast(__('selectDate'), 'error'); return; }
  try {
    const data = await api('/api/appointments', {
      method: 'POST',
      body: JSON.stringify({ patient_id: currentUser.id, doctor_id: selectedDoctorId, date: selectedSlot.date, time: selectedSlot.time, notes: $('appointment-notes').value }),
    });
    $('book-modal').classList.remove('active');
    $('confirm-date').textContent = formatDate(selectedSlot.date);
    $('confirm-time').textContent = selectedSlot.time;
    $('confirm-doctor-name').textContent = $('modal-doctor-name').textContent;
    $('booking-confirm-modal').classList.add('active');
    selectedSlot = null;
    loadPatientAppointments();
    loadDoctors($('doctor-search').value);
    showToast(__('toastBooked'));
  } catch (err) {}
});

// ============ RESCHEDULE MODAL ============
let rescheduleSelectedSlot = null;

async function openRescheduleModal(id, doctorId) {
  rescheduleApptId = id;
  rescheduleDoctorId = doctorId;
  rescheduleSelectedSlot = null;
  $('reschedule-date').value = '';
  $('reschedule-time').value = '';
  $('reschedule-slot-info').textContent = __('selectDate');
  $('reschedule-slot-info').className = 'book-slot-hint';
  $('reschedule-confirm-btn').disabled = true;
  $('reschedule-slots').innerHTML = `<div style="text-align:center;padding:20px;color:var(--text-secondary);">${__('loading')}</div>`;
  $('reschedule-modal').classList.add('active');
  try {
    const res = await fetch(`/api/doctor/${doctorId}/availability`);
    const data = await res.json();
    if (!data.success) throw new Error(data.message);
    const now = new Date();
    const slots = (data.slots || []).filter(s => new Date(s.date + 'T' + (s.time || '00:00')) >= now);
    if (slots.length === 0) {
      $('reschedule-slots').innerHTML = `<div class="empty-state"><div class="empty-icon"><i class="fas fa-calendar-times"></i></div><p>${__('noAppointments')}</p></div>`;
      return;
    }
    renderSlotGroups($('reschedule-slots'), slots, 'selectRescheduleSlot');
  } catch (err) {
    $('reschedule-slots').innerHTML = `<div class="empty-state"><div class="empty-icon"><i class="fas fa-exclamation-triangle"></i></div><p>${__('toastLoadingFailed')}</p></div>`;
  }
}

function selectRescheduleSlot(el, date, time) {
  document.querySelectorAll('#reschedule-slots .slot-btn.selected').forEach(b => b.classList.remove('selected'));
  el.classList.add('selected');
  rescheduleSelectedSlot = { date, time };
  $('reschedule-date').value = date;
  $('reschedule-time').value = time;
  $('reschedule-slot-info').textContent = `${formatDate(date)} - ${time}`;
  $('reschedule-slot-info').className = 'book-slot-selected';
  $('reschedule-confirm-btn').disabled = false;
}

$('close-reschedule-modal').addEventListener('click', () => { $('reschedule-modal').classList.remove('active'); });

$('reschedule-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!rescheduleSelectedSlot) { showToast(__('selectDate'), 'error'); return; }
  try {
    await api(`/api/appointments/${rescheduleApptId}/reschedule`, {
      method: 'PUT',
      body: JSON.stringify({ date: rescheduleSelectedSlot.date, time: rescheduleSelectedSlot.time }),
    });
    showToast(__('toastRescheduled'));
    $('reschedule-modal').classList.remove('active');
    loadPatientAppointments();
  } catch (err) {}
});

// ============ PATIENT CHAT ============
let patientChatSelectedDoctor = null;
let patientChatPollInterval = null;

async function loadPatientChatDoctors() {
  try {
    const doctors = await api(`/api/patient/${currentUser.id}/chat-doctors`);
    const container = $('patient-chat-doctors');
    if (doctors.length === 0) {
      container.innerHTML = '<div style="text-align:center;padding:20px;color:var(--text-secondary);font-size:13px;">لا يوجد أطباء للمراسلة - احجز موعداً أولاً</div>';
      return;
    }
    container.innerHTML = doctors.map(d => `
      <div class="patient-chat-doctor" data-doctor-id="${d.id}" data-can-reply="${d.canReply||false}" onclick="selectPatientChatDoctor(${d.id})" style="display:flex;align-items:center;gap:12px;padding:12px 16px;border-radius:12px;border:1px solid var(--gray-200);cursor:pointer;transition:all 0.2s;background:var(--card-bg);">
        <div style="width:40px;height:40px;border-radius:50%;background:var(--primary-gradient);display:flex;align-items:center;justify-content:center;color:white;font-size:16px;flex-shrink:0;"><i class="fas fa-user-md"></i></div>
        <div style="flex:1;min-width:0;">
          <div style="font-weight:600;font-size:14px;">${d.name} ${d.unread > 0 ? '<span style="background:var(--primary);color:white;font-size:10px;padding:2px 8px;border-radius:10px;margin-right:6px;">'+d.unread+'</span>' : ''}</div>
          <div style="font-size:12px;color:var(--text-secondary);">${d.specialization || ''}</div>
        </div>
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:2px;">
          ${d.canReply ? '' : '<span style="font-size:9px;color:var(--text-secondary);background:var(--gray-100);padding:2px 8px;border-radius:10px;">قراءة فقط</span>'}
          ${d.lastTime ? `<div style="font-size:10px;color:var(--text-secondary);white-space:nowrap;">${formatChatTime(d.lastTime)}</div>` : ''}
        </div>
      </div>
    `).join('');
    if (patientChatSelectedDoctor) {
      const el = container.querySelector(`.patient-chat-doctor[data-doctor-id="${patientChatSelectedDoctor}"]`);
      if (el) el.style.borderColor = 'var(--primary)';
    }
  } catch (err) {}
}

async function selectPatientChatDoctor(doctorId) {
  patientChatSelectedDoctor = doctorId;
  document.querySelectorAll('.patient-chat-doctor').forEach(el => el.style.borderColor = 'var(--gray-200)');
  const el = document.querySelector(`.patient-chat-doctor[data-doctor-id="${doctorId}"]`);
  if (el) el.style.borderColor = 'var(--primary)';
  const d = await api(`/api/doctors/${doctorId}`);
  $('patient-chat-doctor-name').textContent = __('dr') + ' ' + (d.name || '');
  $('patient-chat-doctor-spec').textContent = d.specialization || '';
  const avatarImg = $('patient-chat-doctor-avatar');
  if (avatarImg) {
    if (d.image) { avatarImg.src = `/uploads/${d.image}`; avatarImg.style.display = 'block'; }
    else { avatarImg.src = ''; avatarImg.style.display = 'none'; }
  }
  const statusEl = $('patient-chat-doctor-status');
  const headerEl = $('patient-chat-header');
  if (statusEl && headerEl) {
    if (d.isOnline) { statusEl.textContent = 'متصل الآن'; headerEl.classList.remove('offline'); }
    else { statusEl.textContent = d.specialization || 'غير متصل'; headerEl.classList.add('offline'); }
  }
  $('patient-chat-box').style.display = 'flex';
  $('patient-chat-box').style.flexDirection = 'column';
  $('patient-chat-box').classList.add('chat-fullscreen');
  document.body.classList.add('chat-open');
  $('patient-chat-placeholder').style.display = 'none';
  // Check reply permission from the doctors list
  const doctors = Array.from(document.querySelectorAll('.patient-chat-doctor'));
  const docEl = doctors.find(el => el.dataset.doctorId == doctorId);
  const canReply = docEl ? docEl.dataset.canReply === 'true' : false;
  const inputArea = $('patient-chat-input-area');
  const replyNote = $('patient-chat-reply-note');
  if (canReply) {
    inputArea.style.display = 'flex';
    replyNote.style.display = 'none';
  } else {
    inputArea.style.display = 'none';
    replyNote.style.display = 'block';
  }
  await loadPatientChatMessages(doctorId);
  if (patientChatPollInterval) clearInterval(patientChatPollInterval);
  patientChatPollInterval = setInterval(() => loadPatientChatMessages(doctorId, true), 3000);
}

function closePatientChat() {
  if (patientChatPollInterval) { clearInterval(patientChatPollInterval); patientChatPollInterval = null; }
  patientChatSelectedDoctor = null;
  $('patient-chat-box').style.display = 'none';
  $('patient-chat-box').classList.remove('chat-fullscreen');
  document.body.classList.remove('chat-open');
  $('patient-chat-placeholder').style.display = 'block';
  document.querySelectorAll('.patient-chat-doctor').forEach(el => el.style.borderColor = 'var(--gray-200)');
}

function buildChatHtmlWithSeparators(messages, sideResolver) {
  let html = '';
  let lastDay = '';
  messages.forEach(m => {
    const day = formatChatDay(m.createdAt);
    if (day !== lastDay) {
      html += `<div class="chat-day-sep"><span>${day}</span></div>`;
      lastDay = day;
    }
    html += renderChatMessage(m, sideResolver(m));
  });
  return html;
}

async function loadPatientChatMessages(doctorId, isPolling = false) {
  try {
    const messages = await api(`/api/patient/${currentUser.id}/chat/${doctorId}`);
    const container = $('patient-chat-messages-list');
    if (messages.length === 0) {
      container.innerHTML = '<div style="text-align:center;padding:20px;color:var(--text-secondary);font-size:13px;">لا توجد رسائل بعد - التواصل يبدأ من الطبيب</div>';
      return;
    }
    container.innerHTML = buildChatHtmlWithSeparators(messages, m => m.sender === 'patient' ? 'patient' : 'doctor');
    container.scrollTop = container.scrollHeight;
    if (!isPolling) container.scrollTop = container.scrollHeight;
    loadPatientChatDoctors();
  } catch (err) {
    if (!isPolling) $('patient-chat-messages-list').innerHTML = '<div style="text-align:center;padding:20px;color:var(--text-secondary);font-size:13px;">لا توجد رسائل</div>';
  }
}

function renderChatMessage(m, side) {
  const senderLabel = m.sender === 'patient' ? __('you') : (__('dr') + ' ');
  const timeLabel = formatChatTime(m.createdAt);
  const type = m.type || 'text';
  let content = '';
  if (type === 'image' && m.attachment) {
    content = `<div class="chat-msg-image" onclick="openChatImageLightbox('${m.attachment.url}')"><img src="${m.attachment.url}" alt="${m.attachment.name || ''}" loading="lazy"></div>`;
    if (m.text) content += `<div class="chat-msg-caption">${escapeHtml(m.text)}</div>`;
  } else if (type === 'file' && m.attachment) {
    content = renderChatFileCard(m.attachment);
    if (m.text) content += `<div class="chat-msg-caption">${escapeHtml(m.text)}</div>`;
  } else if (type === 'voice' && m.attachment) {
    content = `<div class="chat-msg-voice"><audio controls preload="none"><source src="${m.attachment.url}" type="audio/webm">المتصفح لا يدعم الصوت</audio></div>`;
    if (m.text) content += `<div class="chat-msg-caption">${escapeHtml(m.text)}</div>`;
  } else {
    content = `<div class="chat-msg-text">${escapeHtml(m.text || '')}</div>`;
  }
  const bubbleClass = type === 'image' ? 'chat-bubble-image' : type === 'file' ? 'chat-bubble-file' : type === 'voice' ? 'chat-bubble-voice' : '';
  return `<div class="message-bubble ${side} ${bubbleClass}">${content}<span class="msg-time">${timeLabel}</span></div>`;
}

function escapeHtml(str) {
  if (!str) return '';
  const d = document.createElement('div');
  d.textContent = str;
  return d.innerHTML;
}

function formatFileSize(bytes) {
  if (!bytes) return '';
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / 1048576).toFixed(1) + ' MB';
}

function renderChatFileCard(att) {
  const name = att.name || 'ملف';
  const ext = (name.split('.').pop() || 'FILE').toUpperCase().slice(0, 4);
  const size = formatFileSize(att.size || 0);
  return `<div class="chat-file-card">
    <a class="chat-file-dl" href="${att.url}" target="_blank" download="${escapeHtml(name)}" title="تحميل"><i class="fas fa-download"></i></a>
    <div class="chat-file-meta">
      <span class="chat-file-name">${escapeHtml(name)}</span>
      <span class="chat-file-size">${size}</span>
    </div>
    <span class="chat-file-badge">${escapeHtml(ext)}</span>
  </div>`;
}

function openChatImageLightbox(url) {
  $('chat-lightbox-img').src = url;
  $('chat-image-lightbox').classList.add('active');
}
function closeChatImageLightbox() {
  $('chat-image-lightbox').classList.remove('active');
}

async function sendPatientChatMsg() {
  const input = $('patient-chat-input');
  const text = input.value.trim();
  if (!text || !patientChatSelectedDoctor) return;
  try {
    const data = await api('/api/patient/chat/send', {
      method: 'POST',
      body: JSON.stringify({ patient_id: currentUser.id, doctor_id: patientChatSelectedDoctor, text })
    });
    input.value = '';
    appendPatientChatBubble(data.msg);
    loadPatientChatDoctors();
  } catch (err) {}
}

function appendPatientChatBubble(msg) {
  const container = $('patient-chat-messages-list');
  const bubble = document.createElement('div');
  bubble.className = 'message-bubble patient';
  const type = msg.type || 'text';
  let bubbleClass = '';
  if (type === 'image') bubbleClass = 'chat-bubble-image';
  else if (type === 'file') bubbleClass = 'chat-bubble-file';
  else if (type === 'voice') bubbleClass = 'chat-bubble-voice';
  bubble.className += ' ' + bubbleClass;
  bubble.innerHTML = renderChatMessageContent(msg);
  container.appendChild(bubble);
  container.scrollTop = container.scrollHeight;
}

function renderChatMessageContent(m) {
  const timeLabel = formatChatTime(m.createdAt);
  const type = m.type || 'text';
  let content = '';
  if (type === 'image' && m.attachment) {
    content = `<div class="chat-msg-image" onclick="openChatImageLightbox('${m.attachment.url}')"><img src="${m.attachment.url}" alt="${m.attachment.name || ''}" loading="lazy"></div>`;
    if (m.text) content += `<div class="chat-msg-caption">${escapeHtml(m.text)}</div>`;
  } else if (type === 'file' && m.attachment) {
    content = renderChatFileCard(m.attachment);
    if (m.text) content += `<div class="chat-msg-caption">${escapeHtml(m.text)}</div>`;
  } else if (type === 'voice' && m.attachment) {
    content = `<div class="chat-msg-voice"><audio controls preload="none"><source src="${m.attachment.url}" type="audio/webm"></audio></div>`;
    if (m.text) content += `<div class="chat-msg-caption">${escapeHtml(m.text)}</div>`;
  } else {
    content = `<div class="chat-msg-text">${escapeHtml(m.text || '')}</div>`;
  }
  return `<span class="msg-sender">${__('you')}</span>${content}<span class="msg-time">${timeLabel}</span>`;
}

async function sendPatientChatFile(input) {
  const file = input.files[0];
  if (!file || !patientChatSelectedDoctor) return;
  try {
    const uploadRes = await uploadFile(file);
    const isImage = file.type.startsWith('image/');
    const data = await api('/api/patient/chat/send', {
      method: 'POST',
      body: JSON.stringify({
        patient_id: currentUser.id, doctor_id: patientChatSelectedDoctor,
        text: '', type: isImage ? 'image' : 'file',
        attachment: { url: uploadRes.url, name: uploadRes.name, size: uploadRes.size, mime: uploadRes.mime }
      })
    });
    appendPatientChatBubble(data.msg);
    loadPatientChatDoctors();
  } catch (err) {}
  input.value = '';
}



// Override switchPatientTab to load chat on messages tab
const origSwitchPatientTab = switchPatientTab;
switchPatientTab = function(tab) {
  if (tab !== 'messages' && patientChatPollInterval) {
    clearInterval(patientChatPollInterval);
    patientChatPollInterval = null;
  }
  origSwitchPatientTab.call(this, tab);
  if (tab === 'messages') {
    loadPatientChatDoctors();
  }
};

// ============ DOCTOR DASHBOARD ============
async function loadDoctorDashboard() {
  showView('doctor-dashboard');
  $('header-info').style.display = 'flex';
  $('header-role').textContent = __('doctorTab');
  const docName = currentUser.name || 'الطبيب';
  $('header-name').textContent = docName;
  $('doctor-name-header').textContent = docName;

  // Load full profile from server
  loadDoctorProfile();

  // Set dark mode toggle
  $('doc-dark-toggle').checked = document.body.classList.contains('dark');

  // Load appointments
  await loadDoctorAllAppointments();
  loadDoctorAvailability();
  loadDoctorOnlineStatus();
  switchDoctorSection('home');
  if (Notification.permission === 'default') Notification.requestPermission();
  startNotificationPolling();
}

function updateOnlineUI(isOnline) {
  const btn = $('doc-online-toggle');
  const indicator = $('doc-online-indicator');
  const text = $('doc-online-text');
  const statusText = $('doc-online-status-text');
  if (isOnline) {
    btn.className = 'doc-online-btn online';
    indicator.className = 'doc-online-indicator online';
    text.textContent = __('online');
    statusText.innerHTML = `<span class="doc-online-available"><i class="fas fa-check-circle"></i> ${__('availableNow')}</span>`;
  } else {
    btn.className = 'doc-online-btn';
    indicator.className = 'doc-online-indicator';
    text.textContent = __('offline');
    statusText.innerHTML = `<span class="doc-online-unavailable"><i class="fas fa-circle"></i> ${__('notAvailable')}</span>`;
  }
}

async function toggleDoctorOnline() {
  try {
    const data = await api('/api/doctor/toggle-online', {
      method: 'POST',
      body: JSON.stringify({ id: currentUser.id })
    });
    updateOnlineUI(data.isOnline);
  } catch (err) {}
}

async function loadDoctorOnlineStatus() {
  try {
    const doc = await api(`/api/doctor/${currentUser.id}/profile`);
    updateOnlineUI(doc.isOnline);
  } catch (err) {}
}

function switchDoctorSection(sectionId) {
  document.querySelectorAll('.doc-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.doc-nav-item, .doc-bnav-item').forEach(i => i.classList.remove('active'));
  const sec = document.querySelector(`.doc-section#doc-section-${sectionId}`);
  if (sec) sec.classList.add('active');
  document.querySelectorAll(`.doc-nav-item[data-doc-section="${sectionId}"], .doc-bnav-item[data-doc-section="${sectionId}"]`).forEach(i => i.classList.add('active'));
  const backBtn = $('doc-back-btn');
  if (backBtn) backBtn.style.display = sectionId === 'home' ? 'none' : 'flex';
  const sidebar = $('doc-sidebar');
  if (sidebar.classList.contains('open')) toggleDocSidebar();
  if (sectionId === 'home' || sectionId === 'appointments' || sectionId === 'bookings') loadDoctorAllAppointments();
  if (sectionId === 'availability') loadDoctorAvailability();
  if (sectionId !== 'messages' && docChatPollInterval) {
    clearInterval(docChatPollInterval);
    docChatPollInterval = null;
  }
  if (sectionId === 'messages') {
    loadDoctorChatPatients();
    loadDocChatUnreadBadge();
  }
  if (sectionId === 'admin-mail') loadDoctorAdminMail();
  if (sectionId === 'support') loadDoctorSupportContent();
  if (sectionId === 'notifications') {
    // Mark all as read then refresh
    api(`/api/notifications/doctor/${currentUser.id}/read-all`, { method: 'PUT' }).then(() => {
      fetchDoctorServerNotifications();
    }).catch(() => {});
  }
}

function toggleDocSidebar() {
  $('doc-sidebar').classList.toggle('open');
  $('doc-sidebar-overlay').classList.toggle('open');
}

function sortAppointmentsByTime(apps) {
  return apps.slice().sort((a, b) => {
    const da = new Date(a.date + 'T' + (a.time || '00:00'));
    const db = new Date(b.date + 'T' + (b.time || '00:00'));
    return da - db;
  });
}

let _todayFilter = 'all';
let _knownDoctorApptIds = null;

async function loadDoctorAllAppointments() {
  try {
    const allApps = sortAppointmentsByTime(await api(`/api/appointments/doctor/${currentUser.id}`));
    window._allApps = allApps;
    const now = new Date();
    const todayStr = getLocalDateStr(now);

    // Update date label
    const dateLabel = $('today-date-label');
    if (dateLabel) dateLabel.textContent = formatDate(todayStr);

    // Today's appointments (any status, today's date)
    const todayApps = allApps.filter(a => a.date === todayStr);
    // Upcoming (future dates, active statuses)
    const upcomingApps = allApps.filter(a =>
      a.date > todayStr && (a.status === 'confirmed' || a.status === 'pending')
    );
    // Past appointments
    const pastApps = allApps.filter(a => a.date < todayStr);

    // Update today stats
    const todayRemaining = todayApps.filter(a => a.status !== 'completed' && a.status !== 'cancelled' && a.status !== 'rejected').length;
    const todayCompleted = todayApps.filter(a => a.status === 'completed').length;
    const todayPending = todayApps.filter(a => a.status === 'pending').length;
    const todayCancelled = todayApps.filter(a => a.status === 'cancelled').length;
    const todayTotal = todayApps.length;

    $('today-remaining').textContent = todayRemaining;
    $('today-completed').textContent = todayCompleted;
    $('today-pending-count').textContent = todayPending;
    $('today-cancelled').textContent = todayCancelled;
    $('today-total').textContent = todayTotal;
    $('doc-appt-badge').textContent = todayApps.filter(a => a.status === 'pending' || a.status === 'confirmed').length + upcomingApps.length;

    const upcomingLabel = $('upcoming-count-label');
    if (upcomingLabel) {
      upcomingLabel.textContent = upcomingApps.length
        ? `${upcomingApps.length} ${__('bookings')}`
        : __('noAppointments');
    }

    // Render today's appointments with current filter
    window._todayApps = todayApps;
    renderDoctorAppointments('doctor-today-appointments', todayApps, true);
    renderDoctorAppointments('doctor-upcoming-appointments', upcomingApps, false);
    // Render past appointments (latest first)
    renderDoctorAppointments('doctor-past-appointments', pastApps.reverse(), false);
    // Render all appointments
    renderDoctorAppointments('doctor-all-appointments', allApps, false);
    // Render completed bookings
    renderDoctorAppointments('doctor-bookings', allApps.filter(a => a.status === 'completed'), false);

    _knownDoctorApptIds = new Set(allApps.map(a => a.id));

    return allApps;
  } catch (err) { return []; }
}

function filterTodayAppointments(status) {
  _todayFilter = status;
  document.querySelectorAll('.today-filter-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.filter === status);
  });
  if (window._todayApps) {
    renderDoctorAppointments('doctor-today-appointments', window._todayApps, true);
  }
}

function isAppointmentPast(app) {
  if (!app.date) return false;
  const apptDate = new Date(app.date + 'T' + (app.time || '23:59'));
  return apptDate < new Date();
}

function isAppointmentTimeReached(app) {
  if (!app.date) return false;
  const apptDate = new Date(app.date + 'T' + (app.time || '00:00'));
  return !isNaN(apptDate.getTime()) && apptDate <= new Date();
}

function canMarkAttendance(app) {
  if (!app || app.attendanceMarkedAt) return false;
  if (app.status === 'cancelled' || app.status === 'rejected') return false;
  if (app.status !== 'confirmed' && app.status !== 'completed') return false;
  return isAppointmentTimeReached(app);
}

function renderAttendanceActions(app) {
  if (app.attendanceMarkedAt) {
    const present = app.attended !== false;
    return `<span class="attendance-result ${present ? 'present' : 'absent'}">
      <i class="fas ${present ? 'fa-user-check' : 'fa-user-times'}"></i>
      ${present ? __('attendanceConfirmed') : __('absenceRecorded')}
    </span>`;
  }
  if (!canMarkAttendance(app)) return '';
  return `
    <div class="attendance-actions">
      <button type="button" class="attendance-btn present" onclick="markAttendance(${app.id},true)" title="${__('attended')}">
        <i class="fas fa-user-check"></i>
        <span>${__('attended')}</span>
      </button>
      <button type="button" class="attendance-btn absent" onclick="markAttendance(${app.id},false)" title="${__('absent')}">
        <i class="fas fa-user-times"></i>
        <span>${__('absent')}</span>
      </button>
    </div>`;
}

function filterPastAppointments(apps) {
  return apps.filter(a => {
    if (a.status === 'pending' || a.status === 'confirmed') {
      return !isAppointmentPast(a);
    }
    return true;
  });
}

function isAppointmentApproaching(app) {
  if (!app.date || !app.time) return false;
  if (app.status !== 'confirmed' && app.status !== 'pending') return false;
  const now = new Date();
  const apptDate = new Date(app.date + 'T' + app.time);
  const diffMs = apptDate - now;
  const diffMin = Math.round(diffMs / 60000);
  return diffMin >= -5 && diffMin <= 30;
}

// ============ NOTIFICATION SYSTEM ============
let notifiedAppointments = new Set();
let notifInterval = null;

function startNotificationPolling() {
  if (notifInterval) clearInterval(notifInterval);
  notifInterval = setInterval(checkAppointmentNotifications, 15000);
  checkAppointmentNotifications();
}

function stopNotificationPolling() {
  if (notifInterval) { clearInterval(notifInterval); notifInterval = null; }
  _knownDoctorApptIds = null;
}

async function checkAppointmentNotifications() {
  if (!currentUser || currentRole !== 'doctor') return;
  try {
    const apps = await api(`/api/appointments/doctor/${currentUser.id}`);
    const known = _knownDoctorApptIds;
    if (known && known.size > 0) {
      const fresh = apps.filter(a => !known.has(a.id) && (a.status === 'confirmed' || a.status === 'pending'));
      fresh.forEach(a => {
        const name = a.patient_name || 'مريض';
        showToast(`حجز جديد: ${name} — ${formatDate(a.date)} ${a.time}`, 'success');
        if (Notification.permission === 'granted') {
          new Notification('حجز موعد جديد', {
            body: `${name} — ${a.date} ${a.time}`,
            icon: 'images/logo.png'
          });
        }
      });
      if (fresh.length > 0) loadDoctorAllAppointments();
    }
    const now = new Date();
    apps.forEach(a => {
      if (a.status !== 'confirmed' || !a.date || !a.time) return;
      if (notifiedAppointments.has(a.id)) return;
      const apptDate = new Date(a.date + 'T' + a.time);
      const diffMs = apptDate - now;
      const diffMin = Math.round(diffMs / 60000);
      if (diffMin >= 12 && diffMin <= 18) {
        notifiedAppointments.add(a.id);
        const name = a.patient_name || 'مريض';
        if (Notification.permission === 'granted') {
          new Notification(`تذكير بموعد بعد 15 دقيقة`, {
            body: `لديك موعد مع ${name} الساعة ${a.time}`,
            icon: 'images/logo.png'
          });
        }
        showToast(`
          <div style="display:flex;align-items:center;gap:10px;cursor:pointer;" onclick="switchDoctorSection('appointments')">
            <div style="font-size:24px;">🔔</div>
            <div>
              <div style="font-weight:700;font-size:14px;">تذكير بموعد</div>
              <div style="font-size:12px;opacity:0.9;">موعد مع ${name} بعد 15 دقيقة (${a.time})</div>
            </div>
          </div>
        `, 'info');
      }
    });
    await fetchDoctorServerNotifications();
    renderDoctorNotifications();
  } catch (e) {}
}

async function fetchDoctorServerNotifications() {
  if (!currentUser || currentRole !== 'doctor') return;
  try {
    const data = await api(`/api/notifications/doctor/${currentUser.id}`);
    const unread = data.unread || 0;
    const total = unread + notifiedAppointments.size;
    const badge = $('doc-notif-badge');
    if (badge) { badge.textContent = total; }
    const hdBadge = $('doc-hd-notif-badge');
    if (hdBadge) {
      hdBadge.textContent = total > 99 ? '99+' : total;
      hdBadge.style.display = total > 0 ? 'flex' : 'none';
    }
    const bnavBadge = $('doc-bnav-notif-badge');
    if (bnavBadge) {
      bnavBadge.textContent = total > 99 ? '99+' : total;
      bnavBadge.style.display = total > 0 ? 'flex' : 'none';
    }
    window._serverNotifs = data.notifications || [];
    renderDoctorNotifications();
  } catch (e) {}
}

function renderDoctorNotifications() {
  const container = $('doc-notif-list');
  if (!container) return;
  const serverNotifs = window._serverNotifs || [];
  const totalItems = notifiedAppointments.size + serverNotifs.length;
  if (totalItems === 0) {
    container.innerHTML = '<div style="text-align:center;padding:24px;color:var(--text-secondary);font-size:13px;">لا توجد إشعارات جديدة</div>';
    $('doc-notif-badge').textContent = '0';
    return;
  }
  $('doc-notif-badge').textContent = totalItems;
  let html = '';
  // Render server notifications first
  serverNotifs.forEach(n => {
    const date = new Date(n.createdAt);
    const timeStr = date.toLocaleString('ar-u-nu-latn');
    const typeMap = { booking: 'booking', cancellation: 'cancellation', confirmation: 'confirmation', account: 'account', admin: 'admin' };
    const iconMap = { booking: 'fa-calendar-check', cancellation: 'fa-times-circle', confirmation: 'fa-check-circle', account: 'fa-user-check', admin: 'fa-bullhorn' };
    const t = typeMap[n.type] || 'default';
    const ic = iconMap[n.type] || 'fa-bell';
    html += `<div class="notif-card ${!n.read ? 'unread' : ''}">
      <div class="notif-icon notif-icon-${t}"><i class="fas ${ic}"></i></div>
      <div class="notif-info">
        <div class="notif-title">${esc(n.title)}</div>
        <div class="notif-desc">${esc(n.message)}</div>
        <div class="notif-time">${timeStr}</div>
      </div>
      ${!n.read ? '<span class="notif-dot"></span>' : ''}
    </div>`;
  });
  // Render appointment reminders
  Array.from(notifiedAppointments).reverse().forEach(id => {
    const a = window._allApps ? window._allApps.find(x => x.id == id) : null;
    const name = a ? (a.patient_name || 'مريض') : 'مريض';
    const time = a ? a.time : '';
    html += `<div class="notif-card unread" onclick="switchDoctorSection('appointments')">
      <div class="notif-icon notif-icon-default"><i class="fas fa-bell"></i></div>
      <div class="notif-info">
        <div class="notif-title">تذكير بموعد</div>
        <div class="notif-desc">موعد مع ${name} الساعة ${time}</div>
      </div>
      <span class="notif-dot"></span>
    </div>`;
  });
  container.innerHTML = html;
}

async function loadDoctorAdminMail() {
  try {
    const container = $('doc-admin-mail-list');
    if (!container) return;
    container.innerHTML = '<div class="loading" style="padding:20px;text-align:center;">جاري التحميل...</div>';
    const msgs = await api(`/api/messages/doctor/${currentUser.id}`);
    if (!msgs || msgs.length === 0) {
      container.innerHTML = '<div style="padding:30px;text-align:center;color:var(--gray-400);"><i class="fas fa-inbox" style="font-size:40px;display:block;margin-bottom:10px;"></i>لا توجد رسائل من الإدارة</div>';
      return;
    }
    let html = '';
    msgs.forEach(m => {
      const d = new Date(m.createdAt);
      const timeStr = d.toLocaleDateString('ar-SA', { year:'numeric', month:'short', day:'numeric', hour:'2-digit', minute:'2-digit' });
      html += `<div class="doc-mail-item ${!m.read ? 'unread' : ''}">
        <div class="doc-mail-icon"><i class="fas ${!m.read ? 'fa-envelope-open-text' : 'fa-envelope'}"></i></div>
        <div class="doc-mail-content">
          <h4>${esc(m.text)}</h4>
          <p style="font-size:11px;color:var(--gray-400);margin:0;">${esc(m.adminName || 'الإدارة')}</p>
          <span class="doc-mail-date">${timeStr}</span>
        </div>
      </div>`;
    });
    container.innerHTML = html;
  } catch (e) {
    const container = $('doc-admin-mail-list');
    if (container) container.innerHTML = '<div style="padding:30px;text-align:center;color:var(--gray-400);">فشل تحميل الرسائل</div>';
  }
}

function renderDoctorAppointments(containerId, apps, isTodayView) {
  const container = $(containerId);
  if (!container) return;
  // Apply filter for today view
  let displayApps = apps;
  if (isTodayView && _todayFilter !== 'all') {
    displayApps = apps.filter(a => a.status === _todayFilter);
  }
  if (displayApps.length === 0) {
    container.innerHTML = `<div class="empty-state"><i class="fas fa-calendar-times"></i>${__('noAppointments')}</div>`;
    return;
  }
  container.innerHTML = displayApps.map((a, idx) => {
    const approaching = isTodayView && isAppointmentApproaching(a) && (a.status === 'confirmed' || a.status === 'pending');
    const isPast = isAppointmentPast(a);
    const timeAgo = getTimeUntilAppointment(a);
    const safeName = (a.patient_name || __('patientTab')).replace(/'/g, "\\'");
    const orderNum = String(idx + 1).padStart(2, '0');
    const timeStr = a.time ? a.time.split(':').slice(0, 2).join(':') : '--:--';
    const dateLabel = isTodayView ? 'اليوم' : formatDate(a.date);
    return `
    <div class="today-appt-card status-${a.status}${approaching ? ' approaching' : ''}">
      <div class="appt-body">
        <header class="appt-header">
          <div class="appt-header-main">
            <h4 class="appt-patient-name">
              <span class="appt-no">${idx + 1}</span>
              ${a.patient_name || __('patientTab')}
            </h4>
            <div class="appt-chips">
              <span class="appt-type-chip ${a.isManual ? 'manual' : 'online'}">${a.isManual ? 'يدوي' : 'إلكتروني'}</span>
              <span class="appt-status-tag ${a.status}">
                ${a.status === 'confirmed' ? '<i class="fas fa-check-circle"></i>' : ''}
                ${a.status === 'pending' ? '<span class="status-dot"></span>' : ''}
                ${getStatusText(a.status)}
              </span>
              ${approaching ? '<span class="time-remaining-badge"><i class="fas fa-hourglass-half"></i> ' + timeAgo + '</span>' : ''}
              ${isPast && isTodayView && a.status !== 'completed' && a.status !== 'cancelled' ? '<span class="time-remaining-badge urgent"><i class="fas fa-exclamation"></i> متأخر</span>' : ''}
            </div>
          </div>
          <div class="appt-time-block">
            <span class="appt-time-icon"><i class="fas fa-clock"></i></span>
            <div class="appt-time-text">
              <span class="appt-time-value">${timeStr}</span>
              <span class="appt-time-date">${dateLabel}</span>
            </div>
          </div>
        </header>
        <div class="appt-info-rows">
          ${a.patient_phone ? `<span class="appt-info-row"><i class="fas fa-phone"></i> ${a.patient_phone}</span>` : ''}
          ${a.notes ? `<span class="appt-info-row"><i class="fas fa-comment"></i> ${a.notes}</span>` : ''}
          ${a.specialization ? `<span class="appt-info-row"><i class="fas fa-stethoscope"></i> ${a.specialization}</span>` : ''}
        </div>
        <div class="appt-actions-bar">
          ${a.status === 'pending' ? `
            <button class="btn btn-success btn-sm" onclick="updateAppointment(${a.id},'confirmed')"><i class="fas fa-check"></i> تأكيد</button>
            <button class="btn btn-danger btn-sm" onclick="updateAppointment(${a.id},'rejected')"><i class="fas fa-times"></i> رفض</button>
          ` : ''}
          ${renderAttendanceActions(a)}
          ${a.patient_id && a.patient_id > 0 ? `
            <button class="btn btn-outline btn-sm" onclick="openChatWithPatient(${a.patient_id},'${safeName}')" style="border-color:var(--primary);color:var(--primary);"><i class="fas fa-comment-dots"></i></button>
          ` : ''}
          ${(a.status === 'confirmed' || a.status === 'pending') && !a.attendanceMarkedAt ? `
            <button class="btn btn-outline btn-sm" style="border-color:var(--danger);color:var(--danger);" onclick="updateAppointment(${a.id},'cancelled')"><i class="fas fa-ban"></i> إلغاء</button>
          ` : ''}
        </div>
      </div>
    </div>`;
  }).join('');
}

function getTimeUntilAppointment(a) {
  if (!a.date || !a.time) return '';
  const now = new Date();
  const apptDate = new Date(a.date + 'T' + a.time);
  if (isNaN(apptDate.getTime())) return '';
  const diffMs = apptDate - now;
  const diffMin = Math.round(diffMs / 60000);
  if (diffMin < 0) return __('agoLabel');
  if (diffMin < 60) return __('inMinutes', diffMin);
  const diffHrs = Math.floor(diffMin / 60);
  return __('inHoursMinutes', diffHrs, diffMin % 60);
}

async function cancelAppointment(id) {
  if (!confirm('هل تريد إلغاء هذا الموعد؟')) return;
  try {
    await updateAppointment(id, 'cancelled');
  } catch (err) { showToast(__('toastOperationFailed'), 'error'); }
}

function showDocStatDetail(type) {
  const labels = { month: 'مواعيد هذا الشهر', completed: 'المواعيد المكتملة', cancelled: 'المواعيد الملغية', rating: 'تقييم الطبيب' };
  const idMap = { month: 'today-total', completed: 'today-completed', cancelled: 'today-cancelled', rating: 'today-remaining' };
  const el = $(idMap[type] || 'today-remaining');
  const value = el ? el.textContent : '0';
  showToast(`${labels[type]}: ${value}`, 'info');
}

async function updateAppointment(id, status) {
  try {
    await api(`/api/appointments/${id}/status`, { method: 'PUT', body: JSON.stringify({ status }) });
    const msgs = { confirmed: __('toastApproved'), rejected: __('toastRejected'), completed: __('toastUpdated'), cancelled: __('toastCancelled') };
    showToast(msgs[status] || __('toastAppointmentUpdated'));
    await loadDoctorAllAppointments();
  } catch (err) { showToast(__('toastOperationFailed'), 'error'); }
}

async function markAttendance(id, attended) {
  if (!confirm(attended ? __('confirmAttend') : __('confirmAbsent'))) return;
  try {
    await api(`/api/appointments/${id}/attendance`, { method: 'PUT', body: JSON.stringify({ attended }) });
    showToast(attended ? __('attendanceConfirmed') : __('absenceRecorded'));
    await loadDoctorAllAppointments();
  } catch (err) {}
}

// ============ DOCTOR CHAT ============
let docChatSelectedPatient = null;
let docChatPollInterval = null;

function openChatWithPatient(patientId, patientName) {
  docChatSelectedPatient = patientId;
  switchDoctorSection('messages');
  setTimeout(async () => {
    await loadDoctorChatPatients();
    selectDocChatPatient(patientId, patientName);
  }, 200);
}

async function loadDoctorChatPatients() {
  try {
    const patients = await api(`/api/doctor/${currentUser.id}/chat-patients`);
    const container = $('doc-chat-patients');
    if (patients.length === 0) {
      container.innerHTML = '<div style="text-align:center;padding:32px;color:var(--text-secondary);font-size:13px;">لا يوجد مرضى للمراسلة</div>';
      return;
    }
    container.innerHTML = patients.map(p => `
      <div class="doc-chat-patient" data-patient-id="${p.id}" onclick="selectDocChatPatient(${p.id})">
        <div class="doc-chat-patient-avatar"><i class="fas fa-user"></i></div>
        <div class="doc-chat-patient-info">
          <div class="doc-chat-patient-name">${p.name} ${p.canReply ? '<span style="font-size:10px;color:var(--success);font-weight:600;">🟢 رد</span>' : ''}</div>
          <div class="doc-chat-patient-preview">${p.lastMessage || __('noPreviousMessages')}</div>
        </div>
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px;">
          ${p.unread > 0 ? `<div class="doc-chat-patient-unread">${p.unread}</div>` : ''}
          <div class="doc-chat-patient-time">${p.lastTime ? formatChatTime(p.lastTime) : ''}</div>
        </div>
      </div>
    `).join('');
    // Re-select current patient if exists
    if (docChatSelectedPatient) {
      const el = container.querySelector(`.doc-chat-patient[data-patient-id="${docChatSelectedPatient}"]`);
      if (el) el.classList.add('active');
    }
  } catch (err) {}
}

function formatChatTime(dateStr) {
  const d = new Date(dateStr);
  const locale = currentLang === 'ar' ? 'ar-u-nu-latn' : currentLang === 'fr' ? 'fr-FR' : 'en-US';
  return d.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit', hour12: true });
}

function formatChatDay(dateStr) {
  const d = new Date(dateStr);
  const today = new Date();
  const yesterday = new Date(); yesterday.setDate(today.getDate() - 1);
  const sameDay = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  if (sameDay(d, today)) return currentLang === 'ar' ? 'اليوم' : currentLang === 'fr' ? "Aujourd'hui" : 'Today';
  if (sameDay(d, yesterday)) return currentLang === 'ar' ? 'أمس' : currentLang === 'fr' ? 'Hier' : 'Yesterday';
  const locale = currentLang === 'ar' ? 'ar-u-nu-latn' : currentLang === 'fr' ? 'fr-FR' : 'en-US';
  return d.toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'long' });
}

async function selectDocChatPatient(patientId, patientName) {
  docChatSelectedPatient = patientId;
  document.querySelectorAll('.doc-chat-patient').forEach(el => el.classList.remove('active'));
  const el = document.querySelector(`.doc-chat-patient[data-patient-id="${patientId}"]`);
  if (el) el.classList.add('active');
  const name = (el ? el.querySelector('.doc-chat-patient-name').textContent : patientName) || 'مريض';
  $('doc-chat-main-header').innerHTML = `<div style="display:flex;align-items:center;gap:12px;padding:4px 0;"><div class="doc-chat-patient-avatar" style="width:36px;height:36px;font-size:14px;"><i class="fas fa-user"></i></div><span style="font-weight:700;font-size:15px;">${name}</span></div>`;
  $('doc-chat-messages').style.display = 'flex';
  // Load current reply status
  await loadDocChatReplyStatus(patientId);
  await loadDocChatMessages(patientId);
  if (docChatPollInterval) clearInterval(docChatPollInterval);
  docChatPollInterval = setInterval(() => loadDocChatMessages(patientId, true), 3000);
}

async function loadDocChatReplyStatus(patientId) {
  try {
    const patients = await api(`/api/doctor/${currentUser.id}/chat-patients`);
    const p = patients.find(x => x.id === patientId);
    const toggleBtn = $('doc-chat-toggle-reply');
    const statusEl = $('doc-chat-reply-status');
    if (p && p.canReply) {
      toggleBtn.innerHTML = '<i class="fas fa-ban"></i> إيقاف الرد';
      toggleBtn.className = 'doc-reply-toggle is-off';
      statusEl.innerHTML = '<i class="fas fa-circle-check"></i> الرد مفعّل';
      statusEl.className = 'doc-reply-status on';
    } else {
      toggleBtn.innerHTML = '<i class="fas fa-reply"></i> السماح بالرد';
      toggleBtn.className = 'doc-reply-toggle';
      statusEl.innerHTML = '<i class="fas fa-lock"></i> الرد متوقف';
      statusEl.className = 'doc-reply-status';
    }
  } catch (err) {}
}

async function togglePatientReply() {
  if (!docChatSelectedPatient) return;
  try {
    const data = await api('/api/doctor/chat/toggle-reply', {
      method: 'POST',
      body: JSON.stringify({ doctor_id: currentUser.id, patient_id: docChatSelectedPatient })
    });
    await loadDocChatReplyStatus(docChatSelectedPatient);
    showToast(data.enabled ? 'تم السماح للمريض بالرد' : 'تم إيقاف الرد', data.enabled ? 'success' : 'info');
  } catch (err) {}
}

async function loadDocChatMessages(patientId, isPolling = false) {
  try {
    const messages = await api(`/api/doctor/${currentUser.id}/chat/${patientId}`);
    const container = $('doc-chat-messages-list');
    if (messages.length === 0) {
      container.innerHTML = '<div style="text-align:center;padding:20px;color:var(--text-secondary);font-size:13px;">ابدأ المحادثة مع المريض</div>';
      return;
    }
    container.innerHTML = messages.map(m => renderDocChatBubble(m)).join('');
    container.scrollTop = container.scrollHeight;
    if (!isPolling) container.scrollTop = container.scrollHeight;
    loadDoctorChatPatients();
    loadDocChatUnreadBadge();
  } catch (err) {}
}

function renderDocChatBubble(m) {
  const timeLabel = formatChatTime(m.createdAt);
  const type = m.type || 'text';
  let content = '';
  if (type === 'image' && m.attachment) {
    content = `<div class="chat-msg-image" onclick="openChatImageLightbox('${m.attachment.url}')"><img src="${m.attachment.url}" alt="${m.attachment.name || ''}" loading="lazy"></div>`;
    if (m.text) content += `<div class="chat-msg-caption">${escapeHtml(m.text)}</div>`;
  } else if (type === 'file' && m.attachment) {
    content = renderChatFileCard(m.attachment);
    if (m.text) content += `<div class="chat-msg-caption">${escapeHtml(m.text)}</div>`;
  } else if (type === 'voice' && m.attachment) {
    content = `<div class="chat-msg-voice"><audio controls preload="none"><source src="${m.attachment.url}" type="audio/webm"></audio></div>`;
    if (m.text) content += `<div class="chat-msg-caption">${escapeHtml(m.text)}</div>`;
  } else {
    content = `<div class="chat-msg-text">${escapeHtml(m.text || '')}</div>`;
  }
  const extraClass = type === 'image' ? 'doc-chat-bubble-image' : type === 'file' ? 'doc-chat-bubble-file' : type === 'voice' ? 'doc-chat-bubble-voice' : '';
  return `<div class="doc-chat-bubble ${m.sender} ${extraClass}">${content}<span class="chat-msg-time">${timeLabel}</span></div>`;
}

async function sendDocChatMsg() {
  const input = $('doc-chat-input');
  const text = input.value.trim();
  if (!text || !docChatSelectedPatient) return;
  try {
    const data = await api('/api/doctor/chat/send', {
      method: 'POST',
      body: JSON.stringify({ doctor_id: currentUser.id, patient_id: docChatSelectedPatient, text })
    });
    input.value = '';
    appendDocChatBubble(data.msg);
    loadDoctorChatPatients();
  } catch (err) {}
}

function appendDocChatBubble(msg) {
  const container = $('doc-chat-messages-list');
  const div = document.createElement('div');
  div.className = 'doc-chat-bubble doctor';
  const type = msg.type || 'text';
  let extraClass = '';
  if (type === 'image') extraClass = 'doc-chat-bubble-image';
  else if (type === 'file') extraClass = 'doc-chat-bubble-file';
  else if (type === 'voice') extraClass = 'doc-chat-bubble-voice';
  div.className += ' ' + extraClass;
  div.innerHTML = renderDocChatContent(msg);
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function renderDocChatContent(m) {
  const timeLabel = formatChatTime(m.createdAt);
  const type = m.type || 'text';
  let content = '';
  if (type === 'image' && m.attachment) {
    content = `<div class="chat-msg-image" onclick="openChatImageLightbox('${m.attachment.url}')"><img src="${m.attachment.url}" alt="${m.attachment.name || ''}" loading="lazy"></div>`;
    if (m.text) content += `<div class="chat-msg-caption">${escapeHtml(m.text)}</div>`;
  } else if (type === 'file' && m.attachment) {
    content = renderChatFileCard(m.attachment);
    if (m.text) content += `<div class="chat-msg-caption">${escapeHtml(m.text)}</div>`;
  } else if (type === 'voice' && m.attachment) {
    content = `<div class="chat-msg-voice"><audio controls preload="none"><source src="${m.attachment.url}" type="audio/webm"></audio></div>`;
    if (m.text) content += `<div class="chat-msg-caption">${escapeHtml(m.text)}</div>`;
  } else {
    content = `<div class="chat-msg-text">${escapeHtml(m.text || '')}</div>`;
  }
  return `${content}<span class="chat-msg-time">${timeLabel}</span>`;
}

async function sendDocChatFile(input) {
  const file = input.files[0];
  if (!file || !docChatSelectedPatient) return;
  try {
    const uploadRes = await uploadFile(file);
    const isImage = file.type.startsWith('image/');
    const data = await api('/api/doctor/chat/send', {
      method: 'POST',
      body: JSON.stringify({
        doctor_id: currentUser.id, patient_id: docChatSelectedPatient,
        text: '', type: isImage ? 'image' : 'file',
        attachment: { url: uploadRes.url, name: uploadRes.name, size: uploadRes.size, mime: uploadRes.mime }
      })
    });
    appendDocChatBubble(data.msg);
    loadDoctorChatPatients();
  } catch (err) {}
  input.value = '';
}



async function loadDocChatUnreadBadge() {
  try {
    const data = await api(`/api/doctor/${currentUser.id}/chat/unread`);
    const badge = $('doc-appt-badge');
    if (data.count > 0) {
      badge.textContent = data.count;
      badge.style.display = 'flex';
    } else {
      badge.style.display = 'none';
    }
  } catch (err) {}
}

// Clear chat polling when switching sections
// (polling cleanup is handled inside switchDoctorSection)

// ============ DOCTOR PROFILE EDIT ============
const DEFAULT_LOC = { lat: 36.7538, lng: 3.0588 }; // الجزائر
let docProfileMap = null;
let docEditMap = null;
let docEditMarker = null;

function initDocProfileViewMap(lat, lng) {
  const container = $('doc-profile-map');
  container.style.display = 'block';
  if (docProfileMap) { docProfileMap.setView([lat, lng], 15); return; }
  docProfileMap = L.map('doc-profile-map', { zoomControl: false, attributionControl: false }).setView([lat, lng], 15);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19 }).addTo(docProfileMap);
  L.marker([lat, lng]).addTo(docProfileMap);
}

function initDocEditMap(lat, lng) {
  if (docEditMap) { docEditMap.setView([lat, lng], 15); docEditMarker.setLatLng([lat, lng]); return; }
  docEditMap = L.map('doc-edit-map', { attributionControl: false }).setView([lat, lng], 15);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19 }).addTo(docEditMap);
  docEditMarker = L.marker([lat, lng], { draggable: true }).addTo(docEditMap);
  docEditMarker.on('dragend', () => {
    const pos = docEditMarker.getLatLng();
    $('doc-edit-lat').value = pos.lat.toFixed(6);
    $('doc-edit-lng').value = pos.lng.toFixed(6);
  });
  docEditMap.on('click', (e) => {
    docEditMarker.setLatLng(e.latlng);
    $('doc-edit-lat').value = e.latlng.lat.toFixed(6);
    $('doc-edit-lng').value = e.latlng.lng.toFixed(6);
  });
}

function updateDocEditMarkerFromInputs() {
  const lat = parseFloat($('doc-edit-lat').value);
  const lng = parseFloat($('doc-edit-lng').value);
  if (!isNaN(lat) && !isNaN(lng) && docEditMarker) {
    docEditMarker.setLatLng([lat, lng]);
    if (docEditMap) docEditMap.setView([lat, lng], 15);
  }
}

function searchDocMapLocation() {
  const q = $('doc-edit-clinic').value.trim() + ' ' + $('doc-edit-city').value.trim();
  if (!q) { showToast(__('enterClinicAddress'), 'error'); return; }
  fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(q)}&limit=1`)
    .then(r => r.json()).then(data => {
      if (data.length) {
        const lat = parseFloat(data[0].lat), lng = parseFloat(data[0].lon);
        $('doc-edit-lat').value = lat.toFixed(6);
        $('doc-edit-lng').value = lng.toFixed(6);
        if (docEditMarker) { docEditMarker.setLatLng([lat, lng]); docEditMap.setView([lat, lng], 15); }
      } else showToast(__('locationNotFound'), 'error');
    }).catch(() => showToast(__('locationSearchFailed'), 'error'));
}

async function loadDoctorProfile() {
  try {
    const doc = await api(`/api/doctor/${currentUser.id}/profile`);
    // Populate view mode
    const img = $('doc-profile-avatar-img');
    const icon = $('doc-profile-avatar-icon');
    if (doc.image) { img.src = '/uploads/' + doc.image; img.style.display = 'block'; icon.style.display = 'none'; }
    else { img.style.display = 'none'; icon.style.display = 'block'; }
    // Mirror avatar into header
    const hdImg = $('doc-hd-avatar-img');
    const hdAvatarBtn = hdImg ? hdImg.closest('.doc-hd-avatar') : null;
    if (hdImg && hdAvatarBtn) {
      if (doc.image) { hdImg.src = '/uploads/' + doc.image; hdImg.style.display = 'block'; hdAvatarBtn.classList.add('has-img'); }
      else { hdImg.style.display = 'none'; hdAvatarBtn.classList.remove('has-img'); }
    }
    $('doc-profile-name').textContent = __('dr') + ' ' + (doc.name || __('doctor'));
    $('doc-profile-serial').innerHTML = doc.serialNumber ? `<i class="fas fa-barcode" style="color:var(--primary);"></i> ${__('serialNumber')} ${doc.serialNumber}` : '';
    $('doc-profile-email').innerHTML = `<i class="fas fa-envelope" style="color:var(--primary);"></i> ${doc.email}`;
    $('doc-profile-specialty').innerHTML = `<i class="fas fa-stethoscope" style="color:var(--primary);"></i> ${doc.specialization || __('notSpecified')}`;
    $('doc-profile-phone').innerHTML = `<i class="fas fa-phone" style="color:var(--primary);"></i> ${doc.phone || __('notSpecified')}`;
    $('doc-profile-city').innerHTML = `<i class="fas fa-map-marker-alt" style="color:var(--primary);"></i> ${doc.city || __('notSpecified')}`;
    const clinicEl = $('doc-profile-clinic');
    if (doc.clinicInfo) { clinicEl.innerHTML = `<i class="fas fa-clinic-medical" style="color:var(--primary);"></i> ${doc.clinicInfo}`; clinicEl.style.display = 'flex'; clinicEl.style.alignItems = 'center'; clinicEl.style.gap = '6px'; }
    const hoursEl = $('doc-profile-hours');
    if (doc.workHours) { hoursEl.innerHTML = `<i class="fas fa-clock" style="color:var(--primary);"></i> ${doc.workHours}`; hoursEl.style.display = 'flex'; hoursEl.style.alignItems = 'center'; hoursEl.style.gap = '6px'; }
    const descEl = $('doc-profile-desc');
    if (doc.description) { descEl.innerHTML = `<i class="fas fa-info-circle" style="color:var(--primary);"></i> ${doc.description}`; descEl.style.display = 'flex'; descEl.style.alignItems = 'center'; descEl.style.gap = '6px'; }
    const feeEl = $('doc-profile-fee');
    if (doc.consultationFee) { feeEl.innerHTML = `<i class="fas fa-money-bill-wave" style="color:var(--primary);"></i> ${__('consultationFee')}: ${doc.consultationFee}`; feeEl.style.display = 'flex'; feeEl.style.alignItems = 'center'; feeEl.style.gap = '6px'; }
    // Map
    const lat = doc.lat ? parseFloat(doc.lat) : DEFAULT_LOC.lat;
    const lng = doc.lng ? parseFloat(doc.lng) : DEFAULT_LOC.lng;
    if (doc.lat && doc.lng) initDocProfileViewMap(lat, lng);
    // Populate edit mode
    $('doc-edit-name').value = doc.name || '';
    $('doc-edit-specialization').value = doc.specialization || '';
    $('doc-edit-phone').value = doc.phone || '';
    $('doc-edit-email').value = doc.email || '';
    $('doc-edit-city').value = doc.city || '';
    $('doc-edit-clinic').value = doc.clinicInfo || '';
    $('doc-edit-hours').value = doc.workHours || '';
    $('doc-edit-desc').value = doc.description || '';
    $('doc-edit-fee').value = doc.consultationFee || '';
    if (doc.image) {
      $('doc-edit-photo-preview').src = '/uploads/' + doc.image;
      $('doc-edit-photo-preview').style.display = 'block';
      $('doc-edit-photo-icon').style.display = 'none';
    }
    // Init edit map with location
    $('doc-edit-lat').value = lat.toFixed(6);
    $('doc-edit-lng').value = lng.toFixed(6);
    initDocEditMap(lat, lng);
  } catch (err) { showToast(__('toastLoadingFailed'), 'error'); }
}

function openDocProfileEdit() {
  $('doc-profile-view').style.display = 'none';
  $('doc-profile-edit').style.display = 'block';
  if (docEditMap) { setTimeout(() => docEditMap.invalidateSize(), 200); updateDocEditMarkerFromInputs(); }
}

function closeDocProfileEdit() {
  $('doc-profile-view').style.display = 'block';
  $('doc-profile-edit').style.display = 'none';
}

function previewDocPhoto(input) {
  if (input.files && input.files[0]) {
    const reader = new FileReader();
    reader.onload = (e) => {
      $('doc-edit-photo-preview').src = e.target.result;
      $('doc-edit-photo-preview').style.display = 'block';
      $('doc-edit-photo-icon').style.display = 'none';
    };
    reader.readAsDataURL(input.files[0]);
  }
}

$('doc-profile-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const fd = new FormData();
  fd.append('id', currentUser.id);
  fd.append('name', $('doc-edit-name').value.trim());
  fd.append('specialization', $('doc-edit-specialization').value.trim());
  fd.append('phone', $('doc-edit-phone').value.trim());
  fd.append('email', $('doc-edit-email').value.trim());
  fd.append('city', $('doc-edit-city').value.trim());
  fd.append('clinicInfo', $('doc-edit-clinic').value.trim());
  fd.append('workHours', $('doc-edit-hours').value.trim());
  fd.append('description', $('doc-edit-desc').value.trim());
  fd.append('consultationFee', $('doc-edit-fee').value.trim());
  fd.append('lat', $('doc-edit-lat').value.trim());
  fd.append('lng', $('doc-edit-lng').value.trim());
  const photoFile = $('doc-edit-photo').files[0];
  if (photoFile) fd.append('photo', photoFile);
  try {
    const res = await fetch('/api/doctor/profile', { method: 'PUT', body: fd });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message);
    showToast(__('profileUpdated'));
    // Update currentUser
    currentUser = data.doctor;
    const n = data.doctor.name || 'الطبيب';
    $('header-name').textContent = n;
    $('doctor-name-header').textContent = n;
    closeDocProfileEdit();
    loadDoctorProfile();

  } catch (err) { showToast(err.message, 'error'); }
});

// ============ DOCTOR AVAILABILITY (SMART) ============
async function loadDoctorAvailability() {
  try {
    const data = await api(`/api/doctor/${currentUser.id}/availability`);
    const slots = data.slots || [];
    const schedule = data.schedule || {};
    const container = $('doc-availability-list');
    const totalEl = $('avail-total-count');
    if (totalEl) totalEl.textContent = `إجمالي ${slots.length} موعد`;

    // Load schedule into form if exists
    loadScheduleIntoForm(schedule);

    if (slots.length === 0) {
      container.innerHTML = '<div class="empty-state" style="padding:30px;"><i class="fas fa-calendar-plus"></i> اضبط جدول العمل أعلاه ثم احفظ لتوليد المواعيد تلقائياً</div>';
      return;
    }
    const grouped = {};
    slots.forEach(s => {
      if (!grouped[s.date]) grouped[s.date] = [];
      grouped[s.date].push(s);
    });
    const sortedDates = Object.keys(grouped).sort();
    const totalSlots = slots.length;
    let shownSlots = 0;
    const maxShow = 200;
    container.innerHTML = sortedDates.map(date => {
      if (shownSlots >= maxShow) return '';
      const daySlots = grouped[date].sort((a, b) => a.time.localeCompare(b.time));
      const take = Math.min(daySlots.length, maxShow - shownSlots);
      shownSlots += take;
      return `
      <div class="avail-date-group">
        <div class="avail-date-header">
          <span class="avail-date-title"><i class="fas fa-calendar-alt"></i> ${formatDate(date)} <span class="avail-count">${daySlots.length} موعد</span></span>
          <button type="button" class="avail-day-clear" onclick="removeDaySlots('${date}')" title="حذف كل مواعيد هذا اليوم"><i class="fas fa-trash-can"></i> حذف اليوم</button>
        </div>
        <div class="avail-times">
          ${daySlots.slice(0, take).map(s => `
            <span class="avail-time-tag" onclick="removeSlot('${s.date}', '${s.time}')">
              ${s.time} <i class="fas fa-times"></i>
            </span>
          `).join('')}
          ${daySlots.length > take ? `<span class="avail-count" style="padding:8px 14px;">+${daySlots.length - take} أخرى</span>` : ''}
        </div>
      </div>`;
    }).join('');
    if (totalSlots > maxShow) {
      container.insertAdjacentHTML('beforeend', `<div style="text-align:center;padding:12px;color:var(--text-secondary);font-size:13px;">و ${totalSlots - maxShow} موعد إضافي...</div>`);
    }
  } catch (err) {}
}

function loadScheduleIntoForm(schedule) {
  if (!schedule || !schedule.startTime) return;
  const s = $('sched-start'); if (s) s.value = schedule.startTime || '08:00';
  const e = $('sched-end'); if (e) e.value = schedule.endTime || '17:00';
  const d = $('sched-duration'); if (d) d.value = schedule.duration || 30;
  const g = $('sched-gap'); if (g) g.value = schedule.gap || 0;
  const bs = $('sched-break-start'); if (bs) bs.value = schedule.breakStart || '';
  const be = $('sched-break-end'); if (be) be.value = schedule.breakEnd || '';
  const dt = $('sched-date');
  if (dt && schedule.targetDate) dt.value = schedule.targetDate;
  if (dt && !schedule.targetDate) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    dt.value = tomorrow.toISOString().split('T')[0];
  }
}

async function saveSchedule() {
  const startTime = $('sched-start').value;
  const endTime = $('sched-end').value;
  const duration = parseInt($('sched-duration').value);
  const gap = parseInt($('sched-gap').value) || 0;
  if (!startTime || !endTime) { showToast(__('enterWorkHours'), 'error'); return; }
  if (startTime >= endTime) { showToast(__('endTimeAfterStart'), 'error'); return; }
  const targetDate = $('sched-date').value;
  if (!targetDate) { showToast(__('selectWorkDate'), 'error'); return; }
  const breakStart = $('sched-break-start').value;
  const breakEnd = $('sched-break-end').value;
  if (breakStart && breakEnd && breakStart >= breakEnd) { showToast(__('breakEndAfterStart'), 'error'); return; }
  try {
    const data = await api('/api/doctor/schedule', {
      method: 'POST',
      body: JSON.stringify({ doctor_id: currentUser.id, startTime, endTime, duration, gap, targetDate, breakStart, breakEnd })
    });
    showToast(`✅ ${data.message} (${data.slotsCount} موعد)`);
    const summary = $('schedule-summary');
    if (summary) summary.textContent = `📅 ${targetDate} · ${startTime} - ${endTime} · ${duration} دقيقة` + (gap ? ` · فاصل ${gap} د` : '');
    loadDoctorAvailability();
  } catch (err) { showToast(__('saveError'), 'error'); }
}

async function removeSlot(date, time) {
  if (!confirm(__('confirmDeleteSlot', time, formatDate(date)))) return;
  try {
    await api('/api/doctor/availability', {
      method: 'DELETE',
      body: JSON.stringify({ doctor_id: currentUser.id, slots: [{ date, time }] })
    });
    loadDoctorAvailability();
  } catch (err) {}
}

async function removeDaySlots(date) {
  if (!confirm(`هل تريد حذف كل المواعيد المتاحة ليوم ${formatDate(date)}؟`)) return;
  try {
    const data = await api(`/api/doctor/${currentUser.id}/availability`);
    const daySlots = (data.slots || []).filter(s => s.date === date);
    if (daySlots.length === 0) { showToast('لا توجد مواعيد لحذفها في هذا اليوم', 'info'); return; }
    await api('/api/doctor/availability', {
      method: 'DELETE',
      body: JSON.stringify({ doctor_id: currentUser.id, slots: daySlots.map(s => ({ date: s.date, time: s.time })) })
    });
    showToast(`✅ تم حذف ${daySlots.length} موعد ليوم ${formatDate(date)}`);
    loadDoctorAvailability();
  } catch (err) {}
}

// ============ DOCTOR MANUAL APPOINTMENT ============
async function openManualApptModal() {
  $('manual-patient-name').value = '';
  $('manual-patient-phone').value = '';
  $('manual-appt-date').value = '';
  $('manual-appt-time').value = '';
  $('manual-appt-notes').value = '';
  if ($('manual-slot-preview')) $('manual-slot-preview').style.display = 'none';
  if ($('manual-slot-preview-text')) $('manual-slot-preview-text').textContent = '';
  $('manual-appt-modal').classList.add('active');
  await loadManualElectronicSlots();
}

function closeManualApptModal() {
  $('manual-appt-modal').classList.remove('active');
}

async function loadManualElectronicSlots() {
  const select = $('manual-electronic-slot');
  const help = $('manual-slot-help');
  if (!select) return;
  select.innerHTML = '<option value="">جاري تحميل المواعيد الإلكترونية...</option>';
  try {
    const data = await api(`/api/doctor/${currentUser.id}/availability`);
    const now = new Date();
    const slots = (data.slots || [])
      .filter(s => new Date(s.date + 'T' + (s.time || '00:00')) >= now)
      .slice()
      .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));

    if (slots.length === 0) {
      select.innerHTML = '<option value="">لا توجد مواعيد إلكترونية متاحة</option>';
      if (help) help.textContent = 'لا يوجد مواعيد متاحة الآن في جدول الحجز الإلكتروني.';
      return;
    }

    select.innerHTML = '<option value="">اختر موعدًا متاحًا</option>' +
      slots.map(s => `<option value="${s.date}|${s.time}">${formatDate(s.date)} - ${s.time}</option>`).join('');
    if (help) help.textContent = `تم تحميل ${slots.length} موعد إلكتروني.`;
  } catch (err) {
    select.innerHTML = '<option value="">تعذر تحميل المواعيد الإلكترونية</option>';
    if (help) help.textContent = 'حدث خطأ أثناء تحميل المواعيد، حاول مرة أخرى.';
  }
}

$('manual-electronic-slot')?.addEventListener('change', (e) => {
  const value = e.target.value || '';
  if (!value.includes('|')) {
    if ($('manual-appt-date')) $('manual-appt-date').value = '';
    if ($('manual-appt-time')) $('manual-appt-time').value = '';
    if ($('manual-slot-preview')) $('manual-slot-preview').style.display = 'none';
    if ($('manual-slot-preview-text')) $('manual-slot-preview-text').textContent = '';
    return;
  }
  const [date, time] = value.split('|');
  if ($('manual-appt-date')) $('manual-appt-date').value = date || '';
  if ($('manual-appt-time')) $('manual-appt-time').value = time || '';
  if ($('manual-slot-preview-text')) $('manual-slot-preview-text').textContent = `${formatDate(date)} - ${time}`;
  if ($('manual-slot-preview')) $('manual-slot-preview').style.display = 'block';
});

$('manual-appt-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = $('manual-patient-name').value.trim();
  const phone = $('manual-patient-phone').value.trim();
  const date = $('manual-appt-date').value;
  const time = $('manual-appt-time').value;
  const notes = $('manual-appt-notes').value.trim();
  if (!name) { showToast('يرجى إدخال اسم المريض', 'error'); return; }
  if (!date || !time) { showToast('يرجى اختيار موعد متاح من القائمة', 'error'); return; }
  try {
    await api('/api/doctor/appointment/manual', {
      method: 'POST',
      body: JSON.stringify({ doctor_id: currentUser.id, patient_name: name, patient_phone: phone, date, time, notes })
    });
    showToast('تم إضافة الموعد يدوياً بنجاح');
    closeManualApptModal();
    if (date === getLocalDateStr()) filterTodayAppointments('all');
    loadDoctorAllAppointments();
    loadDoctorAvailability();
  } catch (err) {}
});

// ============ ADMIN DASHBOARD ============
let adminModalCallback = null;

function switchAdminSection(section) {
  document.querySelectorAll('.admin-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.admin-nav-item').forEach(i => i.classList.remove('active'));
  const sec = document.getElementById(`section-${section}`);
  if (sec) sec.classList.add('active');
  const nav = document.querySelector(`.admin-nav-item[data-section="${section}"]`);
  if (nav) nav.classList.add('active');
  const labels = { dashboard:__('adminDashboard'), doctors:__('adminDoctors'), patients:__('adminPatients'), clinics:__('adminClinics'), appointments:__('adminAppointments'), notifications:__('adminNotifications'), messages:__('adminMessages'), complaints:__('adminComplaints'), content:__('adminContent'), activity:__('adminActivity'), system:__('adminSystem') };
  $('admin-topbar-section').textContent = labels[section] || __('adminDashboard');
  if (section === 'dashboard') $('admin-topbar-title').textContent = __('adminWelcome');
  else $('admin-topbar-title').textContent = labels[section] || '';
  loadAdminSection(section);
}

function toggleAdminSidebar() {
  $('admin-sidebar').classList.toggle('open');
}

function closeAdminSidebar() {
  $('admin-sidebar').classList.remove('open');
}

function loadAdminSection(section) {
  switch (section) {
    case 'dashboard': refreshAdminStats(); break;
    case 'doctors': loadAdminDoctors(); break;
    case 'patients': loadAdminPatients(); break;
    case 'clinics': loadAdminClinics(); break;
    case 'appointments': loadAdminAppointments(); break;
    case 'messages': loadAdminMsgLog(); break;
    case 'complaints': loadAdminComplaints(); break;
    case 'content': loadAdminContent(); break;
    case 'activity': loadAdminActivity(); break;
    case 'notifications': loadAdminNotifications(); break;
    case 'system': loadAdminSystem(); break;
  }
  closeAdminSidebar();
}

async function loadAdminDashboard() {
  showView('admin-dashboard');
  $('header-info').style.display = 'flex';
  $('header-role').textContent = __('adminTab');
  $('header-name').textContent = currentUser.name;
  $('admin-sidebar-name').textContent = currentUser.name || 'مدير النظام';
  switchAdminSection('dashboard');
  // Clock
  if (window._adminClockInterval) clearInterval(window._adminClockInterval);
  function updateClock() {
    const locale = currentLang === 'ar' ? 'ar-u-nu-latn' : currentLang === 'fr' ? 'fr-FR' : 'en-US';
    $('admin-clock').textContent = new Date().toLocaleString(locale);
  }
  updateClock();
  window._adminClockInterval = setInterval(updateClock, 1000);
}

async function refreshAdminStats() {
  try {
    const stats = await api('/api/admin/stats');
    const locale = currentLang === 'ar' ? 'ar-u-nu-latn' : currentLang === 'fr' ? 'fr-FR' : 'en-US';
    $('stat-doctors').textContent = stats.doctors?.total || 0;
    $('stat-doctors-sub').textContent = `${stats.doctors?.approved || 0} ${__('activeDoctors')}`;
    $('stat-patients').textContent = stats.patients?.total || 0;
    $('stat-patients-sub').textContent = `${stats.patients?.active || 0} ${__('activePatients')}`;
    if ($('stat-clinics')) {
      $('stat-clinics').textContent = stats.clinics?.total || 0;
      $('stat-clinics-sub').textContent = `${stats.clinics?.active || 0} ${__('activeClinics')}`;
    }
    $('stat-appointments').textContent = stats.appointments?.total || 0;
    $('stat-appointments-sub').textContent = `${stats.appointments?.today || 0} ${__('todayAppointments')}`;
    $('stat-pending-appts').textContent = stats.appointments?.pending || 0;
    $('stat-monthly').textContent = `${stats.appointments?.thisMonth || 0} ${__('thisMonth')}`;
    const badge = $('admin-pending-badge');
    badge.textContent = stats.doctors?.pending || 0;
    badge.style.display = (stats.doctors?.pending || 0) > 0 ? 'flex' : 'none';
    // Top specializations
    if (stats.topSpecializations) {
      $('admin-top-specs').innerHTML = stats.topSpecializations.map((s, i) =>
        `<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--gray-200);font-size:13px;"><span>${i+1}. ${s.name}</span><span style="font-weight:600;color:var(--primary);">${s.count}</span></div>`
      ).join('');
    }
    // Recent users
    if (stats.recentUsers) {
      const typeStyle = { doctor: { bg:'#dbeafe', fg:'#2563eb', ic:'fa-user-md' }, clinic: { bg:'#ccfbf1', fg:'#0d9488', ic:'fa-hospital' }, patient: { bg:'#dcfce7', fg:'#16a34a', ic:'fa-user' } };
      $('admin-recent-users').innerHTML = stats.recentUsers.map(u => {
        const ts = typeStyle[u.type || u.role] || typeStyle.patient;
        return `<div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--gray-200);font-size:13px;">
          <div style="width:32px;height:32px;border-radius:50%;background:${ts.bg};display:flex;align-items:center;justify-content:center;color:${ts.fg};font-size:14px;"><i class="fas ${ts.ic}"></i></div>
          <div style="flex:1;"><span style="font-weight:600;">${u.name}</span><br><span style="font-size:11px;color:var(--text-secondary);">${u.email || u.name} · ${new Date(u.createdAt || u.registeredAt || '').toLocaleDateString(locale)}</span></div>
        </div>`;
      }).join('');
    }
    // Top doctors
    if (stats.topDoctors) {
      $('admin-top-doctors').innerHTML = stats.topDoctors.map((d, i) =>
        `<div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--gray-200);font-size:13px;">
          <div style="width:28px;height:28px;border-radius:50%;background:${i===0?'#fef3c7':i===1?'#e0e7ff':i===2?'#fce7f3':'var(--gray-100)'};display:flex;align-items:center;justify-content:center;color:${i===0?'#d97706':i===1?'#4f46e5':i===2?'#db2777':'var(--text-secondary)'};font-weight:700;font-size:12px;">${i+1}</div>
          <div style="flex:1;"><span style="font-weight:600;">${d.name}</span><br><span style="font-size:11px;color:var(--text-secondary);">${d.specialization || ''} · ${d.count || d.appointmentCount || 0} ${__('appointments')}</span></div>
        </div>`
      ).join('');
    }
  } catch (err) { showToast(__('toastStatsFailed'), 'error'); }
}

// ===== DOCTORS MANAGEMENT =====
async function loadAdminDoctors() {
  try {
    const q = ($('admin-doctor-search')?.value || '').trim().toLowerCase();
    const f = ($('admin-doctor-filter')?.value || 'all');
    const doctors = await api('/api/admin/doctors');
    const filtered = doctors.filter(d => {
      if (f !== 'all' && d.status !== f) return false;
      if (q && !d.name.toLowerCase().includes(q) && !d.email?.toLowerCase().includes(q) && !d.specialization?.toLowerCase().includes(q) && !d.city?.toLowerCase().includes(q)) return false;
      return true;
    });
    $('admin-doctors-tbody').innerHTML = filtered.length === 0
      ? '<tr><td colspan="11" style="text-align:center;padding:24px;color:var(--text-secondary);">'+__('noData')+'</td></tr>'
      : filtered.map(d => `
        <tr>
          <td><span style="font-weight:600;">${esc(d.name)}</span></td>
          <td style="font-size:11px;color:var(--text-secondary);font-family:monospace;">${d.serialNumber || '-'}</td>
          <td style="font-size:12px;color:var(--text-secondary);">${esc(d.email) || '-'}</td>
          <td>${esc(d.specialization) || '-'}</td>
          <td>${esc(d.city) || '-'}</td>
          <td>${d.clinicName ? `<span style="display:inline-flex;align-items:center;gap:4px;font-size:11px;font-weight:600;color:var(--primary);background:rgba(8,80,200,.1);padding:3px 8px;border-radius:6px;"><i class="fas fa-hospital"></i> ${esc(d.clinicName)}</span>` : '<span style="color:var(--text-tertiary);font-size:11px;">—</span>'}</td>
          <td style="font-size:12px;direction:ltr;text-align:center;">${esc(d.phone) || '-'}</td>
          <td>${d.certificate ? `<a href="/uploads/${d.certificate}" target="_blank" class="btn btn-sm" title="عرض الوثيقة" style="display:inline-flex;align-items:center;gap:4px;padding:4px 10px;font-size:11px;border-radius:6px;background:var(--gray-50);color:var(--primary);"><i class="fas fa-file-alt"></i> عرض</a>` : '<span style="color:var(--text-tertiary);font-size:11px;">—</span>'}</td>
          <td><span class="admin-status ${d.status}">${d.status === 'approved' ? __('statusApproved') : d.status === 'pending' ? __('statusPending') : d.status === 'rejected' ? __('statusRejected') : __('statusDisabled')}</span></td>
          <td style="font-size:12px;color:var(--text-secondary);">${d.createdAt ? new Date(d.createdAt).toLocaleDateString('ar-u-nu-latn') : '-'}</td>
          <td>
            <div style="display:flex;gap:4px;flex-wrap:wrap;">
              ${d.status === 'pending' ? `<button class="btn btn-success btn-sm" onclick="adminDocAction(${d.id},'approved')" title="${__('btnApprove')}"><i class="fas fa-check"></i></button><button class="btn btn-danger btn-sm" onclick="adminDocAction(${d.id},'rejected')" title="${__('btnReject')}"><i class="fas fa-times"></i></button>` : ''}
              ${d.status === 'approved' ? `<button class="btn btn-outline btn-sm" onclick="adminDocAction(${d.id},'disabled')" title="${__('btnDisable')}"><i class="fas fa-ban"></i></button>` : ''}
              ${d.status === 'disabled' ? `<button class="btn btn-primary btn-sm" onclick="adminDocAction(${d.id},'approved')" title="${__('btnEnable')}"><i class="fas fa-check"></i></button>` : ''}
              <button class="btn btn-danger btn-sm" onclick="adminDocDelete(${d.id})" title="${__('btnDelete')}"><i class="fas fa-trash"></i></button>
            </div>
          </td>
        </tr>
      `).join('');
  } catch (err) { showToast(__('toastLoadingFailed'), 'error'); }
}

async function adminDocAction(id, status) {
  const labels = { approved:__('actionApprove'), rejected:__('actionReject'), disabled:__('actionDisable') };
  adminModalCallback = async () => {
    try {
      await api(`/api/admin/doctors/${id}/status`, { method: 'PUT', body: JSON.stringify({ status, reason: $('admin-modal-reason')?.value?.trim() || '' }) });
      showToast(status === 'approved' ? __('toastApproved') : status === 'rejected' ? __('toastRejected') : __('toastDisabled'));
      closeAdminModal();
      await loadAdminDoctors();
      await refreshAdminStats();
    } catch (err) { showToast(__('toastOperationFailed'), 'error'); }
  };
  showAdminModal(labels[status], status === 'disabled' ? __('confirmDisable') : __('confirmAction'), status === 'disabled');
}

async function adminDocDelete(id) {
  adminModalCallback = async () => {
    try {
      await api(`/api/admin/doctors/${id}`, { method: 'DELETE' });
      showToast(__('toastDeleteSuccess'));
      closeAdminModal();
      await loadAdminDoctors();
      await refreshAdminStats();
    } catch (err) { showToast(__('toastDeleteFailed'), 'error'); }
  };
  showAdminModal(__('actionDelete'), __('confirmDelete'), false);
}

// ===== CLINICS MANAGEMENT =====
async function loadAdminClinics() {
  try {
    const q = ($('admin-clinic-search')?.value || '').trim();
    const f = ($('admin-clinic-filter')?.value || 'all');
    const params = new URLSearchParams();
    if (q) params.set('search', q);
    if (f !== 'all') params.set('status', f);
    const clinics = await api('/api/admin/clinics' + (params.toString() ? '?' + params.toString() : ''));
    $('admin-clinics-tbody').innerHTML = clinics.length === 0
      ? '<tr><td colspan="8" style="text-align:center;padding:24px;color:var(--text-secondary);">' + __('noData') + '</td></tr>'
      : clinics.map(c => {
        const disabled = (c.status === 'disabled');
        return `
        <tr>
          <td><span style="font-weight:600;">${esc(c.name)}</span></td>
          <td style="font-size:12px;color:var(--text-secondary);">${esc(c.email) || '-'}</td>
          <td style="font-size:12px;direction:ltr;text-align:center;">${esc(c.phone) || '-'}</td>
          <td>${esc(c.location) || '-'}</td>
          <td style="text-align:center;font-weight:600;color:var(--primary);">${c.doctorCount || 0}</td>
          <td><span class="admin-status ${disabled ? 'disabled' : 'approved'}">${disabled ? __('statusDisabled') : __('statusActive')}</span></td>
          <td style="font-size:12px;color:var(--text-secondary);">${c.createdAt ? new Date(c.createdAt).toLocaleDateString('ar-u-nu-latn') : '-'}</td>
          <td>
            <div style="display:flex;gap:4px;flex-wrap:wrap;">
              ${disabled
                ? `<button class="btn btn-primary btn-sm" onclick="adminClinicAction(${c.id},'active')" title="${__('btnEnable')}"><i class="fas fa-check"></i></button>`
                : `<button class="btn btn-outline btn-sm" onclick="adminClinicAction(${c.id},'disabled')" title="${__('btnDisable')}"><i class="fas fa-ban"></i></button>`}
              <button class="btn btn-danger btn-sm" onclick="adminClinicDelete(${c.id})" title="${__('btnDelete')}"><i class="fas fa-trash"></i></button>
            </div>
          </td>
        </tr>`;
      }).join('');
  } catch (err) { showToast(__('toastLoadingFailed'), 'error'); }
}

async function adminClinicAction(id, status) {
  adminModalCallback = async () => {
    try {
      await api(`/api/admin/clinics/${id}/status`, { method: 'PUT', body: JSON.stringify({ status }) });
      showToast(status === 'active' ? __('toastApproved') : __('toastDisabled'));
      closeAdminModal();
      await loadAdminClinics();
      await refreshAdminStats();
    } catch (err) { showToast(__('toastOperationFailed'), 'error'); }
  };
  showAdminModal(status === 'active' ? __('btnEnable') : __('actionDisable'), status === 'disabled' ? __('confirmDisable') : __('confirmAction'), false);
}

async function adminClinicDelete(id) {
  adminModalCallback = async () => {
    try {
      await api(`/api/admin/clinics/${id}`, { method: 'DELETE' });
      showToast(__('toastDeleteSuccess'));
      closeAdminModal();
      await loadAdminClinics();
      await refreshAdminStats();
    } catch (err) { showToast(__('toastDeleteFailed'), 'error'); }
  };
  showAdminModal(__('actionDelete'), __('confirmDelete'), false);
}

// ===== PATIENTS MANAGEMENT =====
async function loadAdminPatients() {
  try {
    const q = ($('admin-patient-search')?.value || '').trim().toLowerCase();
    const f = ($('admin-patient-filter')?.value || 'all');
    const patients = await api('/api/admin/patients');
    const filtered = patients.filter(p => {
      if (f !== 'all' && p.status !== f) return false;
      if (q && !p.name.toLowerCase().includes(q) && !p.email?.toLowerCase().includes(q)) return false;
      return true;
    });
    $('admin-patients-tbody').innerHTML = filtered.length === 0
      ? '<tr><td colspan="7" style="text-align:center;padding:24px;color:var(--text-secondary);">'+__('noPatients')+'</td></tr>'
      : filtered.map(p => `
        <tr>
          <td><span style="font-weight:600;">${p.name}</span></td>
          <td style="font-size:12px;color:var(--text-secondary);">${p.email || '-'}</td>
          <td>${p.phone || '-'}</td>
          <td><span class="admin-status ${p.status === 'disabled' ? 'disabled' : 'active'}">${p.status === 'disabled' ? __('statusDisabled') : __('statusActive')}</span></td>
          <td>${p.appointmentCount || 0}</td>
          <td style="font-size:12px;color:var(--text-secondary);">${p.createdAt ? new Date(p.createdAt).toLocaleDateString('ar-u-nu-latn') : '-'}</td>
          <td>
            <div style="display:flex;gap:4px;">
              ${p.status !== 'disabled' ? `<button class="btn btn-outline btn-sm" onclick="adminPatAction(${p.id},'disabled')" title="${__('btnDisable')}"><i class="fas fa-ban"></i></button>` : `<button class="btn btn-primary btn-sm" onclick="adminPatAction(${p.id},'active')" title="${__('btnEnable')}"><i class="fas fa-check"></i></button>`}
              <button class="btn btn-danger btn-sm" onclick="adminPatDelete(${p.id})" title="${__('btnDelete')}"><i class="fas fa-trash"></i></button>
            </div>
          </td>
        </tr>
      `).join('');
  } catch (err) { showToast(__('toastLoadingFailed'), 'error'); }
}

async function adminPatAction(id, status) {
  adminModalCallback = async () => {
    try {
      await api(`/api/admin/patients/${id}/status`, { method: 'PUT', body: JSON.stringify({ status }) });
      showToast(status === 'active' ? __('toastActivated') : __('toastDisabled'));
      closeAdminModal();
      await loadAdminPatients();
      await refreshAdminStats();
    } catch (err) { showToast(__('toastOperationFailed'), 'error'); }
  };
  showAdminModal(status === 'disabled' ? __('actionDisablePatient') : __('actionActivatePatient'), status === 'disabled' ? __('confirmDisablePatient') : __('confirmActivatePatient'), false);
}

async function adminPatDelete(id) {
  adminModalCallback = async () => {
    try {
      await api(`/api/admin/patients/${id}`, { method: 'DELETE' });
      showToast(__('toastDeleteSuccess'));
      closeAdminModal();
      await loadAdminPatients();
      await refreshAdminStats();
    } catch (err) { showToast(__('toastDeleteFailed'), 'error'); }
  };
  showAdminModal(__('actionDeletePatient'), __('confirmDeletePatient'), false);
}

// ===== APPOINTMENTS =====
async function loadAdminAppointments() {
  try {
    const all = await api('/api/appointments');
    $('admin-appointments-list').innerHTML = all.length === 0
      ? '<div style="text-align:center;padding:20px;color:var(--text-secondary);">'+__('noAppointmentsAdmin')+'</div>'
      : all.map(a => {
        const statusColors = { pending:'#f59e0b', confirmed:'#16a34a', completed:'#2563eb', cancelled:'#dc2626' };
        const statusText = { pending:__('pending'), confirmed:__('confirmed'), completed:__('completed'), cancelled:__('cancelled') };
        return `<div style="display:flex;align-items:center;gap:12px;padding:12px 14px;border-bottom:1px solid var(--gray-200);font-size:13px;">
          <div style="width:4px;height:36px;border-radius:2px;background:${statusColors[a.status] || '#ccc'};"></div>
          <i class="fas fa-user-md" style="color:var(--primary);"></i>
          <div style="flex:1;"><span style="font-weight:600;">${a.patientName || __('patientTab')}</span> ← ${a.doctorName || __('doctorTab')}<br><span style="font-size:11px;color:var(--text-secondary);">${a.date || ''} ${a.time || ''} · ${statusText[a.status] || a.status}</span></div>
        </div>`;
      }).join('');
  } catch (err) {}
}

// ===== MESSAGES =====
$('admin-msg-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    await api('/api/admin/messages', {
      method: 'POST',
      body: JSON.stringify({ userType: $('admin-msg-type').value, userId: parseInt($('admin-msg-userid').value), text: $('admin-msg-text').value })
    });
    showToast(__('toastMsgSent'));
    $('admin-msg-text').value = '';
    $('admin-msg-userid').value = '';
    loadAdminMsgLog();
  } catch (err) { showToast(__('toastOperationFailed'), 'error'); }
});

// ============ ADMIN NOTIFICATIONS ============
$('admin-notif-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    const data = await api('/api/admin/notifications', {
      method: 'POST',
      body: JSON.stringify({
        targetRole: $('admin-notif-target').value,
        title: $('admin-notif-title').value.trim(),
        message: $('admin-notif-message').value.trim()
      })
    });
    showToast(data.message || __('toastNotifSent'));
    $('admin-notif-title').value = '';
    $('admin-notif-message').value = '';
    loadAdminNotifications();
  } catch (err) { showToast(err.message, 'error'); }
});

async function loadAdminNotifications() {
  try {
    const data = await api('/api/admin/notifications');
    const notifs = data.notifications || [];
    const container = $('admin-notif-history');
    if (notifs.length === 0) {
      container.innerHTML = '<div style="text-align:center;padding:16px;color:var(--text-secondary);">لا توجد إشعارات سابقة</div>';
      return;
    }
    container.innerHTML = notifs.map(n => {
      const date = new Date(n.createdAt);
      const timeStr = date.toLocaleString('ar-u-nu-latn');
      const typeMap = { booking: 'booking', cancellation: 'cancellation', confirmation: 'confirmation', account: 'account', admin: 'admin' };
      const iconMap = { booking: 'fa-calendar-check', cancellation: 'fa-times-circle', confirmation: 'fa-check-circle', account: 'fa-user-check', admin: 'fa-bullhorn' };
      const t = typeMap[n.type] || 'default';
      const ic = iconMap[n.type] || 'fa-bell';
      return `<div class="notif-card" style="cursor:default;">
        <div class="notif-icon notif-icon-${t}"><i class="fas ${ic}"></i></div>
        <div class="notif-info">
          <div class="notif-title">${esc(n.title)}</div>
          <div class="notif-desc">${esc(n.message)}</div>
          <div class="notif-time">${timeStr}</div>
        </div>
      </div>`;
    }).join('');
  } catch (e) {
    $('admin-notif-history').innerHTML = '<div style="text-align:center;padding:16px;color:var(--text-secondary);">فشل في تحميل الإشعارات</div>';
  }
}

async function loadAdminMsgLog() {
  try {
    const msgs = await api('/api/admin/messages');
    $('admin-msg-log').innerHTML = msgs.length === 0
      ? '<div style="text-align:center;padding:16px;color:var(--text-secondary);">' + __('noMessagesHistory') + '</div>'
      : msgs.map(m => `
        <div style="padding:10px 0;border-bottom:1px solid var(--gray-200);font-size:13px;">
          <div style="font-weight:600;">${m.adminName || __('adminDashboard')} ← #${m.userId} (${m.userType})</div>
          <div style="color:var(--text-secondary);margin:2px 0;font-size:12px;">${m.text || m.message}</div>
          <div style="font-size:11px;color:var(--text-secondary);">${new Date(m.createdAt).toLocaleString('ar-u-nu-latn')}</div>
        </div>
      `).join('');
  } catch (err) {}
}

// ===== COMPLAINTS =====
async function loadAdminComplaints() {
  try {
    const filter = $('admin-complaint-filter')?.value || 'all';
    const complaints = await api(`/api/admin/complaints?status=${filter}`);
    $('admin-complaints-list').innerHTML = complaints.length === 0
      ? '<div style="text-align:center;padding:20px;color:var(--text-secondary);">' + __('noComplaints') + '</div>'
      : complaints.map(c => `
        <div class="admin-card" style="margin-bottom:8px;">
          <div style="display:flex;justify-content:space-between;align-items:start;gap:12px;">
            <div>
              <span style="font-weight:600;">${c.subject || __('patientTab')} #${c.userId}</span>
              <span class="admin-status ${c.status === 'open' ? 'pending' : 'active'}" style="margin-right:8px;">${c.status === 'open' ? __('statusOpen') : __('statusClosed')}</span>
            </div>
            <span style="font-size:11px;color:var(--text-secondary);">${new Date(c.createdAt).toLocaleDateString('ar-u-nu-latn')}</span>
          </div>
          <p style="font-size:13px;color:var(--text-secondary);margin:8px 0;">${c.message}</p>
          ${c.response ? `<div style="padding:8px 12px;background:var(--gray-50);border-radius:8px;font-size:12px;margin-top:8px;"><span style="font-weight:600;">${__('reply')}</span> ${c.response}</div>` : ''}
          ${c.status === 'open' ? `<button class="btn btn-sm btn-primary" style="margin-top:8px;" onclick="closeComplaint(${c.id})"><i class="fas fa-check-circle"></i> ${__('closeComplaint')}</button>` : ''}
        </div>
      `).join('');
  } catch (err) {}
}

async function closeComplaint(id) {
  try {
    await api(`/api/admin/complaints/${id}`, { method: 'PUT', body: JSON.stringify({ status: 'closed' }) });
    showToast(__('toastComplaintClosed'));
    loadAdminComplaints();
  } catch (err) { showToast(__('error'), 'error'); }
}

// ===== CONTENT =====
async function loadAdminContent() {
  try {
    const staticData = await api('/api/content');
    if (staticData.contact) {
      if ($('admin-content-contact-email')) $('admin-content-contact-email').value = staticData.contact.email || '';
      if ($('admin-content-contact-phone')) $('admin-content-contact-phone').value = staticData.contact.phone || '';
      if ($('admin-content-contact-hours')) $('admin-content-contact-hours').value = staticData.contact.hours || '';
    }
    if (staticData.faq && staticData.faq.length) {
      if ($('admin-content-faq')) $('admin-content-faq').value = staticData.faq.map(f => `${f.q}|${f.a}`).join('\n');
    }
    if ($('admin-content-privacy')) $('admin-content-privacy').value = staticData.privacy || '';
    if ($('admin-content-terms')) $('admin-content-terms').value = staticData.terms || '';
  } catch (err) {}
}

async function saveAdminContent() {
  try {
    // Static content
    const contact = {
      email: $('admin-content-contact-email')?.value || '',
      phone: $('admin-content-contact-phone')?.value || '',
      hours: $('admin-content-contact-hours')?.value || ''
    };
    const faqRaw = $('admin-content-faq')?.value || '';
    const faq = faqRaw.split('\n').filter(l => l.includes('|')).map(l => {
      const parts = l.split('|');
      return { q: parts[0].trim(), a: parts.slice(1).join('|').trim() };
    });

    const privacy = $('admin-content-privacy')?.value || '';
    const terms = $('admin-content-terms')?.value || '';

    // Save via dynamic content endpoint for admin
    await api('/api/admin/content', {
      method: 'PUT',
      body: JSON.stringify({ section: 'contact', value: JSON.stringify(contact) })
    });
    await api('/api/admin/content', {
      method: 'PUT',
      body: JSON.stringify({ section: 'faq', value: JSON.stringify(faq) })
    });
    await api('/api/admin/content', {
      method: 'PUT',
      body: JSON.stringify({ section: 'privacy', value: privacy })
    });
    await api('/api/admin/content', {
      method: 'PUT',
      body: JSON.stringify({ section: 'terms', value: terms })
    });

    showToast(__('toastContentSaved'));
  } catch (err) { showToast(__('toastSaveFailed'), 'error'); }
}

// ===== ACTIVITY =====
async function loadAdminActivity() {
  try {
    const log = await api('/api/admin/activity-log');
    $('admin-activity-log').innerHTML = log.length === 0
      ? '<div style="text-align:center;padding:16px;color:var(--text-secondary);">' + __('noActivities') + '</div>'
      : log.map(l => `
        <div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--gray-200);font-size:13px;">
          <div style="width:30px;height:30px;border-radius:50%;background:var(--gray-100);display:flex;align-items:center;justify-content:center;color:var(--primary);font-size:12px;"><i class="fas fa-circle-info"></i></div>
          <div style="flex:1;"><span style="font-weight:500;">${l.action}</span><br><span style="font-size:11px;color:var(--text-secondary);">${l.adminName || __('adminDashboard')} · ${new Date(l.timestamp).toLocaleString('ar-u-nu-latn')}</span></div>
        </div>
      `).join('');
  } catch (err) {}
}

// ===== SYSTEM =====
async function loadAdminSystem() {
  try {
    const attempts = await api('/api/admin/login-attempts');
    $('admin-login-attempts').innerHTML = attempts.length === 0
      ? '<div style="text-align:center;padding:16px;color:var(--text-secondary);">' + __('noAttempts') + '</div>'
      : attempts.map(a => `
        <div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--gray-200);font-size:12px;">
          <span>${a.email} · ${a.success ? '<span style="color:#16a34a;">' + __('successful') + '</span>' : '<span style="color:#dc2626;">' + __('failed') + '</span>'}</span>
          <span style="color:var(--text-secondary);">${new Date(a.timestamp).toLocaleString('ar-u-nu-latn')}</span>
        </div>
      `).join('');
  } catch (err) {}
}

async function createAdminBackup() {
  try {
    const result = await api('/api/admin/backup', { method: 'POST' });
    showToast(__('toastBackupCreated') + ': ' + result.filename);
  } catch (err) { showToast(__('toastBackupFailed'), 'error'); }
}

async function exportAdminData(type) {
  try {
    const blob = await apiBlob(`/api/admin/export/${type}`);
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `${type}.json`; a.click();
    URL.revokeObjectURL(url);
    showToast(`${__('toastExported')} ${type === 'doctors' ? __('adminDoctors') : type === 'patients' ? __('adminPatients') : __('adminAppointments')}`);
  } catch (err) { showToast(__('toastExportFailed'), 'error'); }
}

// ===== ADMIN MODAL =====
function showAdminModal(title, text, showReason) {
  $('admin-modal-title').innerHTML = `<i class="fas fa-info-circle"></i> ${title}`;
  $('admin-modal-text').textContent = text;
  const extra = $('admin-modal-extra');
  if (showReason) { extra.style.display = 'block'; $('admin-modal-reason').value = ''; }
  else extra.style.display = 'none';
  $('admin-modal').style.display = 'flex';
}

function closeAdminModal() {
  $('admin-modal').style.display = 'none';
  adminModalCallback = null;
}

async function confirmAdminAction() {
  if (adminModalCallback) await adminModalCallback();
}

// Click outside modal to close
$('admin-modal')?.addEventListener('click', (e) => {
  if (e.target === $('admin-modal')) closeAdminModal();
});

// ============ SETTINGS ============
function switchSettingsPane(paneId) {
  document.querySelectorAll('.settings-pane').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.settings-sidebar-item').forEach(i => i.classList.remove('active'));
  $(`pane-${paneId}`).classList.add('active');
  document.querySelector(`.settings-sidebar-item[data-pane="${paneId}"]`).classList.add('active');
  if (paneId === 'support') loadDoctorSupportContent();
}

function openSettings() {
  if (currentRole === 'patient') {
    showView('settings-page');
    $('sett-name').value = currentUser.name || '';
    $('sett-email').value = currentUser.email || '';
    $('sett-phone').value = currentUser.phone || '';
    $('dark-mode-toggle').checked = document.body.classList.contains('dark');
    $('lang-select').value = currentLang;
    $('profile-name').textContent = currentUser.name || '';
    $('profile-email').textContent = currentUser.email || '';
    $('profile-phone').textContent = currentUser.phone ? `📞 ${currentUser.phone}` : '';
    switchSettingsPane('profile');
  } else if (currentRole === 'doctor') {
    switchDoctorSection('settings');
  } else if (currentRole === 'admin') {
    switchAdminSection('system');
  }
}

function closeSettings() { loadPatientDashboard(); }

$('settings-account-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    const data = await api('/api/patient/update', {
      method: 'PUT',
      body: JSON.stringify({ id: currentUser.id, name: $('sett-name').value.trim(), email: $('sett-email').value.trim(), phone: $('sett-phone').value.trim() }),
    });
    showToast(__('toastSaved'));
    currentUser = data.user;
    $('header-name').textContent = currentUser.name;
    $('profile-name').textContent = currentUser.name || '';
    $('profile-email').textContent = currentUser.email || '';
    $('profile-phone').textContent = currentUser.phone ? `📞 ${currentUser.phone}` : '';
  } catch (err) {}
});

$('settings-password-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    await api('/api/patient/password', {
      method: 'PUT',
      body: JSON.stringify({ id: currentUser.id, currentPassword: $('sett-current-pw').value, newPassword: $('sett-new-pw').value }),
    });
    showToast(__('toastPasswordChanged'));
    $('sett-current-pw').value = ''; $('sett-new-pw').value = '';
  } catch (err) {}
});

function toggleDarkMode() {
  document.body.classList.toggle('dark');
  localStorage.setItem('mydoc-dark', document.body.classList.contains('dark') ? '1' : '0');
}

function changeLanguage(l) {
  currentLang = l;
  localStorage.setItem('mydoc-lang', l);
  translatePage();
  showToast(__('langChanged'), 'info');
  // Reload current view for dynamic content
  if (currentRole === 'patient') loadPatientDashboard();
  else if (currentRole === 'doctor') loadDoctorDashboard();
  else if (currentRole === 'admin') loadAdminDashboard();
  else if (currentRole === 'clinic') loadClinicDashboard();
}

// ============ SUPPORT CONTENT ============
let supportContentCache = null;

async function loadSupportContent() {
  try {
    const data = await api('/api/content');
    supportContentCache = data;
    return data;
  } catch (e) { supportContentCache = null; return null; }
}

async function loadDoctorSupportContent() {
  const data = await loadSupportContent();
  const c = data || {};

  const email = $('support-contact-email');
  const phone = $('support-contact-phone');
  const hours = $('support-contact-hours');
  if (email) email.textContent = (c.contact && c.contact.email) || 'mydoc-con@gmail.com';
  if (phone) phone.textContent = (c.contact && c.contact.phone) || '+213-5-62-14-33-20';
  if (hours) hours.textContent = (c.contact && c.contact.hours) || 'من 08:00 إلى 18:00';

  const faqBody = $('support-faq-body');
  if (faqBody && c.faq && c.faq.length) {
    faqBody.innerHTML = c.faq.map(f => `
      <div class="faq-inline-item">
        <div class="faq-inline-q"><i class="fas fa-question" style="color:var(--primary);font-size:12px;width:20px;"></i> ${f.q}</div>
        <div class="faq-inline-a">${f.a}</div>
      </div>
    `).join('');
  }

  const privacyBody = $('support-privacy-body');
  if (privacyBody) {
    privacyBody.innerHTML = `<p style="font-size:13px;line-height:1.8;color:var(--text-secondary);margin:0;">${c.privacy || 'نحن نلتزم بحماية خصوصية بياناتك الشخصية. جميع المعلومات التي تقدمها عبر المنصة تُستخدم فقط لغرض حجز المواعيد الطبية والتواصل مع الأطباء. لا يتم مشاركة بياناتك مع أطراف ثالثة دون موافقتك. لديك الحق في طلب حذف بياناتك في أي وقت.'}</p>`;
  }

  const termsBody = $('support-terms-body');
  if (termsBody) {
    termsBody.innerHTML = `<p style="font-size:13px;line-height:1.8;color:var(--text-secondary);margin:0;">${c.terms || 'باستخدامك لهذه المنصة، فإنك توافق على الالتزام بالشروط والأحكام التالية. جميع المواعيد ملزمة للطرفين. يجب إلغاء الموعد قبل 24 ساعة على الأقل. المنصة غير مسؤولة عن أي تأخير من قبل الطبيب أو المريض. يحق للإدارة تعديل هذه الشروط في أي وقت.'}</p>`;
  }
}

// ============ STATIC CONTENT (modals - for patient & other sections) ============
let staticContentCache = null;

async function loadStaticContent() {
  try {
    staticContentCache = await api('/api/content');
  } catch (e) { staticContentCache = null; }
}

async function openStaticContent(type) {
  const modal = $('static-content-modal');
  const titleEl = $('static-modal-title-text');
  const bodyEl = $('static-modal-body');
  if (!modal) return showToast(__('comingSoon'), 'info');

  if (!staticContentCache) await loadStaticContent();

  const titles = { contact: __('contactTitle'), faq: __('faqTitle'), privacy: __('privacyTitle'), terms: __('termsTitle') };
  titleEl.textContent = titles[type] || __('comingSoon');

  const c = staticContentCache || {};

  let html = '';
  if (type === 'contact') {
    const contact = c.contact || {};
    const email = contact.email || 'Mydoc-con@gmail.com';
    const phone = contact.phone || '+213-56-14-33-20';
    const hours = contact.hours || 'من 08:00 إلى 18:00';
    html = `
      <div style="display:flex;flex-direction:column;gap:12px;">
        <div class="contact-card" onclick="navigator.clipboard.writeText('${email}');showToast('تم نسخ البريد الإلكتروني','success')" style="display:flex;align-items:center;gap:12px;padding:14px 16px;background:var(--gray-50);border-radius:12px;cursor:pointer;transition:all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);">
          <div style="width:42px;height:42px;border-radius:50%;background:rgba(21,101,192,0.12);display:flex;align-items:center;justify-content:center;color:var(--primary);font-size:18px;transition:transform 0.3s;"><i class="fas fa-envelope"></i></div>
          <div style="flex:1;"><div style="font-weight:700;font-size:13px;">${__('contactEmailLabel')}</div><div style="font-size:14px;direction:ltr;text-align:left;color:var(--text-secondary);">${email}</div></div>
          <i class="fas fa-copy" style="color:var(--text-secondary);font-size:13px;"></i>
        </div>
        <div class="contact-card" onclick="window.open('tel:${phone}')" style="display:flex;align-items:center;gap:12px;padding:14px 16px;background:var(--gray-50);border-radius:12px;cursor:pointer;transition:all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);">
          <div style="width:42px;height:42px;border-radius:50%;background:rgba(46,125,50,0.12);display:flex;align-items:center;justify-content:center;color:#2E7D32;font-size:18px;transition:transform 0.3s;"><i class="fas fa-phone"></i></div>
          <div style="flex:1;"><div style="font-weight:700;font-size:13px;">${__('contactPhoneLabel')}</div><div style="font-size:14px;direction:ltr;text-align:left;color:var(--text-secondary);">${phone}</div></div>
          <i class="fas fa-external-link-alt" style="color:var(--text-secondary);font-size:13px;"></i>
        </div>
        <div class="contact-card" style="display:flex;align-items:center;gap:12px;padding:14px 16px;background:var(--gray-50);border-radius:12px;">
          <div style="width:42px;height:42px;border-radius:50%;background:rgba(139,92,246,0.12);display:flex;align-items:center;justify-content:center;color:#8b5cf6;font-size:18px;"><i class="fas fa-clock"></i></div>
          <div style="flex:1;"><div style="font-weight:700;font-size:13px;">${__('contactHoursLabel')}</div><div style="font-size:14px;color:var(--text-secondary);">${hours}</div></div>
        </div>
      </div>`;
  } else if (type === 'faq') {
    const faqList = (c.faq && c.faq.length) ? c.faq : [
      { q: __('faqBookQ'), a: __('faqBookA') },
      { q: __('faqCancelQ'), a: __('faqCancelA') },
      { q: __('faqRescheduleQ'), a: __('faqRescheduleA') }
    ];
    html = `<div style="display:flex;flex-direction:column;gap:8px;">` +
      faqList.map((f, i) =>
        `<div class="faq-item" style="border-radius:12px;overflow:hidden;background:var(--gray-50);transition:all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);">
          <div class="faq-question" onclick="this.parentElement.classList.toggle('faq-open')" style="display:flex;align-items:center;gap:12px;padding:14px 16px;cursor:pointer;user-select:none;">
            <div style="width:36px;height:36px;border-radius:50%;background:rgba(21,101,192,0.1);display:flex;align-items:center;justify-content:center;color:var(--primary);flex-shrink:0;"><i class="fas fa-question"></i></div>
            <span style="flex:1;font-weight:700;font-size:14px;">${f.q}</span>
            <i class="fas fa-chevron-down faq-arrow" style="color:var(--text-secondary);font-size:13px;transition:transform 0.35s cubic-bezier(0.175, 0.885, 0.32, 1.275);"></i>
          </div>
          <div class="faq-answer" style="max-height:0;overflow:hidden;transition:max-height 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275),padding 0.3s;">
            <div style="padding:0 16px 14px 16px;font-size:13px;color:var(--text-secondary);line-height:1.8;border-top:1px solid var(--gray-200);padding-top:12px;">${f.a}</div>
          </div>
        </div>`
      ).join('') + `</div>`;
  } else if (type === 'privacy') {
    const text = c.privacy || __('privacyBody');
    html = `<div style="padding:16px;background:var(--gray-50);border-radius:10px;font-size:14px;line-height:2;">${text}</div>`;
  } else if (type === 'terms') {
    const text = c.terms || __('termsBody');
    html = `<div style="padding:16px;background:var(--gray-50);border-radius:10px;font-size:14px;line-height:2;">${text}</div>`;
  }

  bodyEl.innerHTML = html || '<p style="color:var(--text-secondary);">' + __('comingSoon') + '</p>';
  modal.classList.add('open');
}

function closeStaticContent() {
  $('static-content-modal').classList.remove('open');
}

// Close modal on overlay click
document.addEventListener('click', (e) => {
  if (e.target === $('static-content-modal')) closeStaticContent();
  if (e.target === $('manual-appt-modal')) closeManualApptModal();
});

// ============ INIT ============
function showServerErrorBanner() {
  if (document.getElementById('server-error-banner')) return;
  const port = location.port || '3000';
  const banner = document.createElement('div');
  banner.id = 'server-error-banner';
  banner.style.cssText = 'position:fixed;inset:0;background:rgba(15,23,42,0.92);z-index:99999;display:flex;align-items:center;justify-content:center;padding:24px;direction:rtl;';
  banner.innerHTML = `
    <div style="background:#fff;border-radius:16px;padding:32px;max-width:420px;text-align:center;box-shadow:0 24px 48px rgba(0,0,0,0.3);">
      <div style="font-size:48px;margin-bottom:16px;">⚠️</div>
      <h2 style="font-size:20px;font-weight:800;margin-bottom:12px;color:#0F172A;">التطبيق غير متصل بالخادم</h2>
      <p style="font-size:14px;color:#475569;line-height:1.8;margin-bottom:20px;">
        يجب تشغيل الخادم أولاً ثم فتح الرابط الصحيح.<br>
        <strong style="color:#0891B2;">http://localhost:${port === '5500' || port === '5173' || port === '8080' ? '3000' : port}</strong>
      </p>
      <ol style="text-align:right;font-size:13px;color:#475569;line-height:2;margin-bottom:20px;padding-right:20px;">
        <li>افتح Terminal في مجلد المشروع</li>
        <li>اكتب: <code style="background:#F1F5F9;padding:2px 8px;border-radius:6px;">npm start</code></li>
        <li>افتح: <code style="background:#F1F5F9;padding:2px 8px;border-radius:6px;">http://localhost:3000</code></li>
      </ol>
      <button onclick="location.reload()" style="background:linear-gradient(135deg,#0E7490,#0891B2);color:#fff;border:none;padding:12px 28px;border-radius:999px;font-size:14px;font-weight:700;cursor:pointer;font-family:inherit;">
        إعادة المحاولة
      </button>
    </div>`;
  document.body.appendChild(banner);
}

function checkServerConnection() {
  if (location.protocol === 'file:') {
    showServerErrorBanner();
    return;
  }
  fetch('/health', { cache: 'no-store' })
    .then(r => { if (!r.ok) throw new Error('bad status'); })
    .catch(() => showServerErrorBanner());
}

if (localStorage.getItem('mydoc-dark') === '1') document.body.classList.add('dark');
if (localStorage.getItem('mydoc-lang')) currentLang = localStorage.getItem('mydoc-lang');
translatePage();
checkServerConnection();

// Auto-login from saved session with server validation
(function autoLogin() {
  const saved = localStorage.getItem('mydoc_session');
  if (!saved) { showLoginForm(); return; }
  let session;
  try { session = JSON.parse(saved); } catch (e) { localStorage.removeItem('mydoc_session'); showLoginForm(); return; }
  if (!session.token || !session.role || !session.user) { localStorage.removeItem('mydoc_session'); showLoginForm(); return; }
  // Validate silently, show login while waiting
  showLoginForm();
  fetch('/api/auth/validate', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ token: session.token })
  }).then(r => r.json()).then(data => {
    if (data.valid) {
      currentUser = data.user;
      currentRole = data.role;
      localStorage.setItem('mydoc_session', JSON.stringify({ token: session.token, role: data.role, user: data.user }));
      if (data.role === 'patient') loadPatientDashboard();
      else if (data.role === 'doctor') loadDoctorDashboard();
      else if (data.role === 'admin') loadAdminDashboard();
      else if (data.role === 'clinic') loadClinicDashboard();
    } else {
      localStorage.removeItem('mydoc_session');
    }
  }).catch(() => {});
})();




