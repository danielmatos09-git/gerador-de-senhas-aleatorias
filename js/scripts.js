document.addEventListener('DOMContentLoaded', () => {
    const slider = document.getElementById('lengthSlider');
    const lengthVal = document.getElementById('lengthVal');
    const passwordDisplay = document.getElementById('passwordDisplay');
    const strengthBadge = document.getElementById('strengthBadge');
    const keyPath = document.getElementById('keyPath');
    const keyContainer = document.getElementById('keyContainer');
    
    let typingInterval;

    const charSets = {
        upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
        lower: 'abcdefghijklmnopqrstuvwxyz',
        numbers: '0123456789',
        symbols: '!@#$%^&*()_+{}[]:;<>?,./'
    };

    const typeWriter = (text) => {
        clearInterval(typingInterval);
        passwordDisplay.textContent = "";
        let i = 0;
        typingInterval = setInterval(() => {
            if (i < text.length) {
                passwordDisplay.textContent += text.charAt(i);
                i++;
            } else {
                clearInterval(typingInterval);
            }
        }, 30);
    };

    const generate = () => {
        const length = slider.value;
        let pool = '';
        if (document.getElementById('upper').checked) pool += charSets.upper;
        if (document.getElementById('lower').checked) pool += charSets.lower;
        if (document.getElementById('numbers').checked) pool += charSets.numbers;
        if (document.getElementById('symbols').checked) pool += charSets.symbols;

        if (!pool) pool = charSets.lower;

        let password = '';
        for (let i = 0; i < length; i++) {
            password += pool.charAt(Math.floor(Math.random() * pool.length));
        }

        typeWriter(password);
        updateUI(length);
    };

    const updateUI = (val) => {
        lengthVal.textContent = val;
        
        let info = { text: 'Muito Fraca', color: '#ff4d4d', scale: 0.8 };
        
        if (val >= 4 && val <= 6) info = { text: 'Fraca', color: '#ff944d', scale: 0.9 };
        else if (val >= 7 && val <= 8) info = { text: 'Boa', color: '#ffd11a', scale: 1.0 };
        else if (val >= 9 && val <= 10) info = { text: 'Forte', color: '#7ed321', scale: 1.1 };
        else if (val >= 11) info = { text: 'Muito Forte', color: '#2ecc71', scale: 1.2 };

        strengthBadge.textContent = info.text;
        strengthBadge.style.backgroundColor = info.color + '22';
        strengthBadge.style.color = info.color;

        document.documentElement.style.setProperty('--strength-color', info.color);

        keyPath.style.fill = info.color;
        keyContainer.style.transform = `scale(${info.scale})`;
        
        const percent = (val - slider.min) / (slider.max - slider.min) * 100;
        slider.style.background = `linear-gradient(to right, ${info.color} ${percent}%, #e2e8f0 ${percent}%)`;
    };

    slider.addEventListener('input', generate);
    
    document.getElementById('plusBtn').onclick = () => { 
        if(parseInt(slider.value) < 30) { 
            slider.value = parseInt(slider.value) + 1; 
            generate(); 
        }
    };
    
    document.getElementById('minusBtn').onclick = () => { 
        if(parseInt(slider.value) > 1) { 
            slider.value = parseInt(slider.value) - 1; 
            generate(); 
        }
    };
    
    document.getElementById('btnRefresh').onclick = generate;
    
    document.getElementById('btnCopy').onclick = function() {
        navigator.clipboard.writeText(passwordDisplay.textContent);
        const originalText = this.textContent;
        this.textContent = 'Copiado!';
        this.style.background = '#2ecc71';
        setTimeout(() => {
            this.textContent = originalText;
            this.style.background = '';
        }, 1500);
    };

    document.querySelectorAll('input[type=checkbox]').forEach(el => el.onchange = generate);

    generate();
});