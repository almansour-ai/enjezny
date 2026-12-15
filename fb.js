// إعداد Firebase لإنجزني. المفاتيح دي مش سر: هي بتبان في الصفحة عادي، والحماية كلها في قواعد Firestore.
(function () {
    var cfg = {
        apiKey: "AIzaSyCO9oK66eTeDHIVMnY6oKYj07gia-d-7uw",
        authDomain: "enjezny-58107.firebaseapp.com",
        projectId: "enjezny-58107",
        storageBucket: "enjezny-58107.firebasestorage.app",
        messagingSenderId: "66721714895",
        appId: "1:66721714895:web:15fe560c2cdc10473fddba"
    };
    if (typeof firebase === 'undefined') return;
    firebase.initializeApp(cfg);
    window.ANJ = {
        auth: firebase.auth(),
        db: firebase.firestore(),
        err: function (e) {
            var m = (e && e.code) || '';
            if (m.indexOf('email-already-in-use') > -1) return 'الإيميل ده متسجل قبل كده. جرّب تدخل بيه.';
            if (m.indexOf('invalid-email') > -1) return 'الإيميل مش مظبوط.';
            if (m.indexOf('weak-password') > -1) return 'كلمة السر لازم ٦ حروف أو أرقام على الأقل.';
            if (m.indexOf('wrong-password') > -1 || m.indexOf('invalid-credential') > -1) return 'الإيميل أو كلمة السر غلط.';
            if (m.indexOf('user-not-found') > -1) return 'مفيش حساب بالإيميل ده.';
            if (m.indexOf('too-many-requests') > -1) return 'محاولات كتير. استنى شوية وجرّب تاني.';
            if (m.indexOf('network') > -1) return 'النت واقع. جرّب تاني.';
            if (m.indexOf('permission-denied') > -1) return 'مش مسموح بالعملية دي.';
            if (m.indexOf('popup-closed') > -1) return 'قفلت نافذة الدخول.';
            return 'حصلت مشكلة. جرّب تاني.';
        }
    };
})();
