document.addEventListener('DOMContentLoaded', () => {
    const API_KEY = '0cc8ea985d70bcdd42c5823d'; // Replace with your actual API key from exchangerate-api.com
    const API_URL = `https://v6.exchangerate-api.com/v6/${API_KEY}/latest/MAD`;

    // Currency names in Arabic for display
    const currencyNames = {
        "USD": "الدولار الأمريكي",
        "EUR": "اليورو",
        "GBP": "الجنيه الإسترليني",
        "JPY": "الين الياباني",
        "SAR": "الريال السعودي",
        "AED": "الدرهم الإماراتي",
        "CAD": "الدولار الكندي",
        "AUD": "الدولار الأسترالي",
        "CHF": "الفرنك السويسري",
        "CNY": "اليوان الصيني",
        "INR": "الروبية الهندية",
        "RUB": "الروبل الروسي",
        "BRL": "الريال البرازيلي",
        "ZAR": "الراند الجنوب أفريقي",
        "OMR": "الريال العماني",
        "JOD": "الدينار الأردني",
        "EGP": "الجنيه المصري",
        "IQD": "الدينار العراقي",
        "DZD": "الدينار الجزائري",
        "BHD": "الدينار البحريني",
        "KWD": "الدينار الكويتي",
        "LBP": "الليرة اللبنانية",
        "QAR": "الريال القطري",
        "SYP": "الليرة السورية",
        "SDG": "الجنيه السوداني",
        "TND": "الدينار التونسي",
        "YER": "الريال اليمني",
        "KMF": "الفرنك القمري",
        "LYD": "الدينار الليبي",
        "MAD": "الدرهم المغربي",
        "MRO": "الأوقية الموريتانية",
        "AFN": "الأفغاني الأفغاني",
        "ALL": "اللك الألباني",
        "AMD": "الدرام الأرميني",
        "ANG": "غيلدر الأنتيل الهولندي",
        "AOA": "الكوانزا الأنغولي",
        "ARS": "البيزو الأرجنتيني",
        "AWG": "فلورن أروبي",
        "AZN": "المانات الأذربيجاني",
        "BAM": "المارك البوسني",
        "BBD": "دولار باربادوسي",
        "BDT": "تاكا بنغلاديشي",
        "BGN": "ليف بلغاري",
        "BIF": "فرنك بوروندي",
        "BMD": "دولار برمودي",
        "BND": "دولار بروني",
        "BOB": "بوليفيانو بوليفي",
        "BSD": "دولار باهامي",
        "BTN": "نغولتروم بوتاني",
        "BWP": "بولا بوتسواني",
        "BYN": "روبل بيلاروسي",
        "BZD": "دولار بليزي",
        "CDF": "فرنك كونغولي",
        "CLP": "بيزو تشيلي",
        "COP": "بيزو كولومبي",
        "CRC": "كولون كوستاريكي",
        "CUP": "بيزو كوبي",
        "CVE": "إسكودو الرأس الأخضر",
        "CZK": "كرونة تشيكية",
        "DJF": "فرنك جيبوتي",
        "DKK": "كرونة دنماركية",
        "DOP": "بيزو دومينيكاني",
        "XCD": "دولار شرق الكاريبي",
        "ERN": "ناكفا إريتري",
        "ETB": "بير إثيوبي",
        "FJD": "دولار فيجي",
        "FKP": "جنيه جزر فوكلاند",
        "GEL": "لاري جورجي",
        "GHS": "سيدي غاني",
        "GIP": "جنيه جبل طارق",
        "GMD": "دالاسي غامبي",
        "GNF": "فرنك غيني",
        "GTQ": "كويزال غواتيمالي",
        "GYD": "دولار غياني",
        "HKD": "دولار هونج كونج",
        "HNL": "ليمبيرا هندوراسي",
        "HRK": "كونا كرواتية",
        "HTG": "غورد هايتي",
        "HUF": "فورنت مجري",
        "IDR": "روبية إندونيسية",
        "ILS": "شيكل إسرائيلي جديد",
        "IMP": "جنيه مانكس",
        "ISK": "كرونة أيسلندية",
        "JMD": "دولار جامايكي",
        "KES": "شلن كيني",
        "KGS": "سوم قيرغيزستاني",
        "KHR": "رييل كمبودي",
        "KMF": "فرنك قمري",
        "KRW": "وون كوري جنوبي",
        "KYD": "دولار جزر كايمان",
        "KZT": "تنغي كازاخستاني",
        "LAK": "كيب لاوسي",
        "LRD": "دولار ليبيري",
        "LSL": "لوتي ليسوتو",
        "MGA": "أرياري مدغشقري",
        "MKD": "دينار مقدوني",
        "MMK": "كيات ميانماري",
        "MNT": "توغروغ منغولي",
        "MOP": "باتاكا ماكاوية",
        "MUR": "روبية موريشيوسية",
        "MVR": "روفيا مالديفية",
        "MWK": "كواشا مالاوية",
        "MXN": "بيزو مكسيكي",
        "MYR": "رينغيت ماليزي",
        "MZN": "ميتيكال موزمبيقي",
        "NAD": "دولار ناميبي",
        "NGN": "نيرة نيجيرية",
        "NIO": "كوردوبا نيكاراغوا",
        "NOK": "كرونة نرويجية",
        "NPR": "روبية نيبالية",
        "NZD": "دولار نيوزيلندي",
        "PAB": "بالبوا بنمي",
        "PEN": "سول بيروفي",
        "PGK": "كينا بابوا غينيا الجديدة",
        "PHP": "بيزو فلبيني",
        "PKR": "روبية باكستانية",
        "PLN": "زلوتي بولندي",
        "PYG": "غواراني باراغواي",
        "RON": "ليو روماني",
        "RSD": "دينار صربي",
        "RWF": "فرنك رواندي",
        "SBD": "دولار جزر سليمان",
        "SCR": "روبية سيشيلية",
        "SEK": "كرونة سويدية",
        "SGD": "دولار سنغافوري",
        "SHP": "جنيه سانت هيلينا",
        "SLE": "ليون سيراليوني",
        "SOS": "شلن صومالي",
        "SRD": "دولار سورينامي",
        "SSP": "جنيه جنوب سوداني",
        "STN": "دوبرا ساو تومي وبرينسيبي",
        "SVC": "كولون سلفادوري",
        "SZL": "ليلانغيني سوازي",
        "THB": "باهت تايلندي",
        "TJS": "سوموني طاجيكي",
        "TMT": "مانات تركمانستاني",
        "TOP": "بانغا تونغي",
        "TRY": "ليرة تركية",
        "TTD": "دولار ترينيداد وتوباغو",
        "TWD": "دولار تايواني جديد",
        "TZS": "شلن تنزاني",
        "UGX": "شلن أوغندي",
        "UYU": "بيزو أوروغواي",
        "UZS": "سوم أوزبكستاني",
        "VES": "بوليفار فنزويلي",
        "VND": "دونج فيتنامي",
        "VUV": "فاتو فانواتي",
        "WST": "تالا ساموي",
        "XAF": "فرنك غرب أفريقي CFA",
        "XOF": "فرنك وسط أفريقي CFA",
        "XPF": "فرنك CFP",
        "YEN": "الين الياباني (مكرر - استخدم JPY)",
        "ZAR": "الراند الجنوب أفريقي",
        "ZMW": "كواشا زامبي",
        "ZWL": "دولار زيمبابوي"
    };

    const currencyToFlagMap = {
        "USD": "us", "EUR": "eu", "GBP": "gb", "JPY": "jp", "SAR": "sa",
        "AED": "ae", "CAD": "ca", "AUD": "au", "CHF": "ch", "CNY": "cn",
        "INR": "in", "RUB": "ru", "BRL": "br", "ZAR": "za", "OMR": "om",
        "JOD": "jo", "EGP": "eg", "IQD": "iq", "DZD": "dz", "BHD": "bh",
        "KWD": "kw", "LBP": "lb", "QAR": "qa", "SYP": "sy", "SDG": "sd",
        "TND": "tn", "YER": "ye", "KMF": "km", "LYD": "ly", "MAD": "ma",
        "MRO": "mr", "AFN": "af", "ALL": "al", "AMD": "am", "ANG": "an",
        "AOA": "ao", "ARS": "ar", "AWG": "aw", "AZN": "az", "BAM": "ba",
        "BBD": "bb", "BDT": "bd", "BGN": "bg", "BIF": "bi", "BMD": "bm",
        "BND": "bn", "BOB": "bo", "BSD": "bs", "BTN": "bt", "BWP": "bw",
        "BYN": "by", "BZD": "bz", "CDF": "cd", "CLP": "cl", "COP": "co",
        "CRC": "cr", "CUP": "cu", "CVE": "cv", "CZK": "cz", "DJF": "dj",
        "DKK": "dk", "DOP": "do", "XCD": "vc", "ERN": "er", "ETB": "et",
        "FJD": "fj", "FKP": "fk", "GEL": "ge", "GHS": "gh", "GIP": "gi",
        "GMD": "gm", "GNF": "gn", "GTQ": "gt", "GYD": "gy", "HKD": "hk",
        "HNL": "hn", "HRK": "hr", "HTG": "ht", "HUF": "hu", "IDR": "id",
        "ILS": "il", "IMP": "im", "ISK": "is", "JMD": "jm", "KES": "ke",
        "KGS": "kg", "KHR": "kh", "KRW": "kr", "KYD": "ky", "KZT": "kz",
        "LAK": "la", "LRD": "lr", "LSL": "ls", "MGA": "mg", "MKD": "mk",
        "MMK": "mm", "MNT": "mn", "MOP": "mo", "MUR": "mu", "MVR": "mv",
        "MWK": "mw", "MXN": "mx", "MYR": "my", "MZN": "mz", "NAD": "na",
        "NGN": "ng", "NIO": "ni", "NOK": "no", "NPR": "np", "NZD": "nz",
        "PAB": "pa", "PEN": "pe", "PGK": "pg", "PHP": "ph", "PKR": "pk",
        "PLN": "pl", "PYG": "py", "RON": "ro", "RSD": "rs", "RWF": "rw",
        "SBD": "sb", "SCR": "sc", "SEK": "se", "SAR": "sa",
        "SGD": "sg", "SHP": "sh", "SLE": "sl", "SOS": "so", "SRD": "sr",
        "SSP": "ss", "STN": "st", "SVC": "sv", "SZL": "sz", "THB": "th",
        "TJS": "tj", "TMT": "tm", "TOP": "to", "TRY": "tr", "TTD": "tt",
        "TWD": "tw", "TZS": "tz", "UGX": "ug", "UYU": "uy", "UZS": "uz",
        "VES": "ve", "VND": "vn", "VUV": "vu", "WST": "ws", "XAF": "cm",
        "XOF": "sn", "XPF": "pf", "ZMW": "zm", "ZWL": "zw"
    }; // A comprehensive map for currency to flag codes

    async function fetchExchangeRates() {
        try {
            const response = await fetch(API_URL);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            return data.conversion_rates; // This will be an object of rates relative to MAD
        } catch (error) {
            console.error('Error fetching exchange rates:', error);
            // resultsDiv.innerHTML = '<p style="color: red;">حدث خطأ أثناء جلب أسعار الصرف. الرجاء المحاولة لاحقًا.</p>'; // Removed resultsDiv
            return null;
        }
    }

    // New elements for direct conversion
    const fromCurrencySelect = document.getElementById('fromCurrency');
    const toCurrencySelect = document.getElementById('toCurrency');
    const amountToConvertInput = document.getElementById('amountToConvert');
    const convertButton = document.getElementById('convertBtn');
    const singleConversionResultDiv = document.getElementById('singleConversionResult');

    let allCurrencyCodes = []; // Store all fetched currency codes

    async function fetchAllCurrencyCodes() {
        try {
            const response = await fetch(`https://v6.exchangerate-api.com/v6/${API_KEY}/codes`);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            allCurrencyCodes = data.supported_codes.map(code => code[0]);
            return allCurrencyCodes;
        } catch (error) {
            console.error('Error fetching currency codes:', error);
            singleConversionResultDiv.innerHTML = '<p style="color: red;">حدث خطأ أثناء جلب قائمة العملات.</p>';
            return null;
        }
    }

    function formatCurrencyOption (state) {
        if (!state.id) {
            return state.text;
        }
        const flagCode = currencyToFlagMap[state.id] ? currencyToFlagMap[state.id].toLowerCase() : '';
        if (flagCode) {
            return $('<span><span class="flag-icon flag-icon-' + flagCode + ' mr-2"></span>' + state.text + '</span>');
        } else {
            return $('<span>' + state.text + '</span>');
        }
    };

    async function populateCurrencyDropdowns() {
        const currencyCodes = await fetchAllCurrencyCodes();
        if (!currencyCodes) return;

        // Clear existing options before populating
        fromCurrencySelect.innerHTML = '';
        toCurrencySelect.innerHTML = '';

        currencyCodes.forEach(code => {
            const optionText = currencyNames[code] ? `${currencyNames[code]} (${code})` : code;
            
            const option1 = new Option(optionText, code, false, false);
            fromCurrencySelect.add(option1);

            const option2 = new Option(optionText, code, false, false);
            toCurrencySelect.add(option2);
        });

        // Initialize Select2
        $(fromCurrencySelect).select2({
            templateResult: formatCurrencyOption,
            templateSelection: formatCurrencyOption,
            allowClear: true, // Enable clear button
            placeholder: "اختر عملة",
            language: {
                noResults: function () { return "لا توجد نتائج"; },
                searching: function () { return "بحث..."; }
            }
        });
        $(toCurrencySelect).select2({
            templateResult: formatCurrencyOption,
            templateSelection: formatCurrencyOption,
            allowClear: true, // Enable clear button
            placeholder: "اختر عملة",
            language: {
                noResults: function () { return "لا توجد نتائج"; },
                searching: function () { return "بحث..."; }
            }
        });

        // Set default values (e.g., MAD to USD) for Select2
        $(fromCurrencySelect).val('MAD').trigger('change');
        $(toCurrencySelect).val('USD').trigger('change');
    }

    async function performSingleConversion() {
        const fromCurrency = fromCurrencySelect.value;
        const toCurrency = toCurrencySelect.value;
        const amount = parseFloat(amountToConvertInput.value);
        singleConversionResultDiv.innerHTML = '';

        if (isNaN(amount) || amount <= 0) {
            singleConversionResultDiv.innerHTML = '<p style="color: red;">الرجاء إدخال مبلغ صحيح.</p>';
            return;
        }

        try {
            const response = await fetch(`https://v6.exchangerate-api.com/v6/${API_KEY}/pair/${fromCurrency}/${toCurrency}/${amount}`);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            const convertedAmount = data.conversion_result.toFixed(2);

            const fromCurrencyName = currencyNames[fromCurrency] || fromCurrency;
            const toCurrencyName = currencyNames[toCurrency] || toCurrency;

            const p = document.createElement('p');
            p.innerHTML = `<strong>${amount} ${fromCurrencyName} (${fromCurrency})</strong> = <strong>${convertedAmount} ${toCurrencyName} (${toCurrency})</strong>`;
            singleConversionResultDiv.appendChild(p);

        } catch (error) {
            console.error('Error performing single conversion:', error);
            singleConversionResultDiv.innerHTML = '<p style="color: red;">حدث خطأ أثناء التحويل. الرجاء المحاولة لاحقًا.</p>';
        }
    }

    // Previous functionality for MAD conversion

    // Initial setup and event listeners
    populateCurrencyDropdowns();
    convertButton.addEventListener('click', performSingleConversion);
});
