// ============================================
// CAPTURAR Y DESCARGAR CV COMO IMAGEN
// ============================================

async function downloadCVAsImage() {
    const btnHero = document.getElementById('downloadCvBtn');
    const btnFooter = document.getElementById('downloadCvFooterBtn');
    const originalTextHero = btnHero ? btnHero.innerHTML : '';
    const originalTextFooter = btnFooter ? btnFooter.innerHTML : '';
    
    if (btnHero) {
        btnHero.innerHTML = '📸 Capturando CV...';
        btnHero.style.opacity = '0.7';
        btnHero.style.pointerEvents = 'none';
    }
    if (btnFooter) {
        btnFooter.innerHTML = '📸 Capturando...';
        btnFooter.style.opacity = '0.7';
        btnFooter.style.pointerEvents = 'none';
    }
    
    try {
        showLoader();
        
        const cvContainer = document.querySelector('.cv-container');
        const cloneContainer = cvContainer.cloneNode(true);
        
        // Ajustes generales
        cloneContainer.style.transform = 'none';
        cloneContainer.style.boxShadow = 'none';
        cloneContainer.style.borderRadius = '0';
        cloneContainer.style.margin = '0';
        cloneContainer.style.padding = '20px';
        cloneContainer.style.backgroundColor = '#ffffff';
        
        // ELIMINAR TODOS LOS GRADIENTES
        const allElements = cloneContainer.querySelectorAll('*');
        allElements.forEach(el => {
            const bg = window.getComputedStyle(el).background;
            if (bg && (bg.includes('linear-gradient') || bg.includes('radial-gradient'))) {
                el.style.background = 'none';
            }
            if (el.style.backgroundClip === 'text' || el.style.webkitBackgroundClip === 'text') {
                el.style.background = 'none';
                el.style.color = '#0f172a';
                el.style.webkitBackgroundClip = 'unset';
                el.style.backgroundClip = 'unset';
            }
        });
        
        // CORREGIR NOMBRE
        const h1 = cloneContainer.querySelector('h1');
        if (h1) {
            h1.style.background = 'none';
            h1.style.color = '#0f172a';
            h1.style.webkitBackgroundClip = 'unset';
        }
        
        const highlight = cloneContainer.querySelector('.highlight');
        if (highlight) {
            highlight.style.background = 'none';
            highlight.style.color = '#2563eb';
        }
        
        // CORREGIR PORCENTAJES DE EDUCACIÓN
        const percentElements = cloneContainer.querySelectorAll('.edu-percent');
        percentElements.forEach(el => {
            el.style.background = 'none';
            el.style.color = '#2563eb';
            el.style.fontWeight = '700';
            el.style.fontSize = '0.75rem';
            el.style.padding = '2px 8px';
            el.style.borderRadius = '20px';
            el.style.backgroundColor = '#eef2ff';
            el.style.display = 'inline-block';
        });
        
        // CORREGIR BARRAS DE PROGRESO
        const progressBars = cloneContainer.querySelectorAll('.progress-bar');
        progressBars.forEach(bar => {
            bar.style.backgroundColor = '#e2e8f0';
            bar.style.height = '8px';
            bar.style.borderRadius = '10px';
            bar.style.overflow = 'hidden';
            bar.style.margin = '10px 0 8px 0';
        });
        
        const progressFills = cloneContainer.querySelectorAll('.progress-fill');
        progressFills.forEach(fill => {
            fill.style.background = 'linear-gradient(90deg, #2563eb, #7c3aed)';
            fill.style.height = '100%';
            fill.style.borderRadius = '10px';
        });
        
        // CORREGIR OTROS ELEMENTOS
        const roleText = cloneContainer.querySelector('.role-text');
        if (roleText) {
            roleText.style.background = '#eef2ff';
            roleText.style.color = '#1e40af';
        }
        
        const liveBadge = cloneContainer.querySelector('.live-badge');
        if (liveBadge) {
            liveBadge.style.background = 'rgba(34, 197, 94, 0.12)';
            liveBadge.style.color = '#15803d';
        }
        
        // Eliminar elementos decorativos
        const elementsToRemove = ['.cursor-glow', '.accent-bar', '.hero-visual'];
        elementsToRemove.forEach(selector => {
            const elements = cloneContainer.querySelectorAll(selector);
            elements.forEach(el => el.remove());
        });
        
        // Crear contenedor temporal
        const tempContainer = document.createElement('div');
        tempContainer.appendChild(cloneContainer);
        tempContainer.style.backgroundColor = '#ffffff';
        tempContainer.style.position = 'absolute';
        tempContainer.style.left = '-9999px';
        tempContainer.style.top = '0';
        document.body.appendChild(tempContainer);
        
        const canvas = await html2canvas(cloneContainer, {
            scale: 2.5,
            backgroundColor: '#ffffff',
            logging: false,
            useCORS: false,
            allowTaint: false
        });
        
        document.body.removeChild(tempContainer);
        
        const link = document.createElement('a');
        link.download = 'CV_Esneider_Cordoba.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
        
    } catch (error) {
        console.error('Error:', error);
        alert('Error al capturar: ' + error.message);
    } finally {
        hideLoader();
        if (btnHero) {
            btnHero.innerHTML = originalTextHero;
            btnHero.style.opacity = '1';
            btnHero.style.pointerEvents = 'auto';
        }
        if (btnFooter) {
            btnFooter.innerHTML = originalTextFooter;
            btnFooter.style.opacity = '1';
            btnFooter.style.pointerEvents = 'auto';
        }
    }
}

function showLoader() {
    let loader = document.getElementById('imageLoader');
    if (!loader) {
        loader = document.createElement('div');
        loader.id = 'imageLoader';
        loader.innerHTML = `
            <div style="
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0,0,0,0.7);
                z-index: 10000;
                display: flex;
                justify-content: center;
                align-items: center;
                flex-direction: column;
            ">
                <div style="
                    background: white;
                    padding: 30px 40px;
                    border-radius: 20px;
                    text-align: center;
                ">
                    <div style="
                        width: 50px;
                        height: 50px;
                        border: 4px solid #e2e8f0;
                        border-top-color: #2563eb;
                        border-radius: 50%;
                        animation: spin 1s linear infinite;
                        margin: 0 auto 20px auto;
                    "></div>
                    <p style="margin: 0; font-size: 16px; font-weight: 500;">Capturando tu CV...</p>
                </div>
            </div>
            <style>
                @keyframes spin {
                    to { transform: rotate(360deg); }
                }
            </style>
        `;
        document.body.appendChild(loader);
    } else {
        loader.style.display = 'flex';
    }
}

function hideLoader() {
    const loader = document.getElementById('imageLoader');
    if (loader) {
        loader.style.display = 'none';
    }
}

document.addEventListener('DOMContentLoaded', function() {
    const btnHero = document.getElementById('downloadCvBtn');
    const btnFooter = document.getElementById('downloadCvFooterBtn');
    
    if (btnHero) {
        btnHero.addEventListener('click', downloadCVAsImage);
    }
    if (btnFooter) {
        btnFooter.addEventListener('click', downloadCVAsImage);
    }
});